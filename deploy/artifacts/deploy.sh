#!/bin/bash
set -e

echo "==========================================="
echo "  AI Portfolio 一键部署脚本"
echo "  目标：Ubuntu 22.04 LTS x86_64"
echo "==========================================="

# -----------------------------
# 0. 变量
# -----------------------------
APP_DIR="/opt/portfolio"
FRONTEND_DIST="/var/www/portfolio/dist"
SERVER_PORT=3001
MONGODB_PORT=27017
JWT_SECRET=$(openssl rand -hex 32 2>/dev/null || echo "portfolio-jwt-secret-change-me-please-$(date +%s)")

export DEBIAN_FRONTEND=noninteractive

echo "[1/8] 系统更新与基础依赖..."
apt-get update -y
apt-get install -y curl gnupg2 ca-certificates lsb-release ubuntu-keyring \
    build-essential git unzip wget software-properties-common ufw nginx

# -----------------------------
# 1. Node.js 20.x（NodeSource）
# -----------------------------
echo "[2/8] 安装 Node.js 20.x..."
if ! command -v node >/dev/null 2>&1 || [[ "$(node -v)" != v20.* ]]; then
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
    apt-get install -y nodejs
fi
echo "Node.js: $(node -v), npm: $(npm -v)"

# -----------------------------
# 2. MongoDB 7.0（官方源）
# -----------------------------
echo "[3/8] 安装 MongoDB 7.0..."
if ! systemctl is-active --quiet mongod 2>/dev/null; then
    curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | \
        gpg --dearmor -o /usr/share/keyrings/mongodb-server-7.0.gpg
    echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] \
https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" \
        > /etc/apt/sources.list.d/mongodb-org-7.0.list
    apt-get update -y
    apt-get install -y mongodb-org
    systemctl enable mongod
    systemctl start mongod || (mongod --version && echo "mongod binary ready")
fi
# 确保 MongoDB 运行（失败也继续，后端有内存兜底）
systemctl start mongod 2>/dev/null || true

# -----------------------------
# 3. PM2
# -----------------------------
echo "[4/8] 安装 PM2..."
npm install -g pm2 --silent
pm2 install pm2-logrotate >/dev/null 2>&1 || true

# -----------------------------
# 4. 准备目录
# -----------------------------
echo "[5/8] 准备应用目录..."
mkdir -p "$APP_DIR/server" "$APP_DIR/server/uploads" "$FRONTEND_DIST"

# -----------------------------
# 5. 后端
# -----------------------------
echo "[6/8] 部署后端服务..."

cd "$APP_DIR/server"

# package.json 和 lock 文件通过外部上传替换，这里兜底检测
if [ ! -f package.json ]; then
    echo "ERROR: server/package.json 不存在。请先通过上传命令解压 server.tar.gz"
    exit 1
fi

# 生产环境依赖安装（跳过 devDeps）
npm ci --omit=dev --no-audit --no-fund 2>&1 | tail -n 5

# 生成 .env
cat > .env <<ENV
NODE_ENV=production
PORT=$SERVER_PORT
MONGODB_URI=mongodb://127.0.0.1:$MONGODB_PORT/ai-portfolio
JWT_SECRET=$JWT_SECRET
CORS_ORIGIN=true
DIFY_API_URL=
DIFY_API_KEY=
ENV

# 用 PM2 启动
pm2 delete ai-portfolio-server 2>/dev/null || true
pm2 start src/index.js --name ai-portfolio-server --env production \
    --output "$APP_DIR/server/logs/out.log" \
    --error "$APP_DIR/server/logs/err.log" 2>&1 | tail -n 5
mkdir -p "$APP_DIR/server/logs"
pm2 save
pm2 startup systemd -u root --hp /root 2>/dev/null | tail -n 1 || true

# -----------------------------
# 6. Nginx 站点配置
# -----------------------------
echo "[7/8] 配置 Nginx..."

if [ ! -f "$FRONTEND_DIST/index.html" ]; then
    echo "ERROR: 前端静态文件不存在。请先通过上传命令解压 dist.tar.gz 到 $FRONTEND_DIST"
    exit 1
fi

# 如果阿里云轻量应用服务器自带了 nginx server default，先禁掉
rm -f /etc/nginx/sites-enabled/default
rm -f /etc/nginx/sites-available/default 2>/dev/null || true

# 写入配置（脚本旁放置的 nginx-portfolio.conf 会提前上传覆盖；这里也提供内嵌备份）
if [ -f /tmp/nginx-portfolio.conf ]; then
    cp /tmp/nginx-portfolio.conf /etc/nginx/sites-available/portfolio
else
    cat > /etc/nginx/sites-available/portfolio <<'NGINX'
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name _;

    client_max_body_size 50M;

    root /var/www/portfolio/dist;
    index index.html;

    location /uploads/ {
        alias /opt/portfolio/server/uploads/;
        access_log off;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    location /api/ {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 300s;
        proxy_connect_timeout 75s;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
NGINX
fi

ln -sf /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/portfolio

# 阿里云轻量常见：默认 /etc/nginx/conf.d/server.conf 占用了 80 端口
rm -f /etc/nginx/conf.d/server.conf /etc/nginx/conf.d/default.conf 2>/dev/null || true

# 检测 nginx.conf 是否 include 了 sites-enabled；阿里云轻量镜像可能不包含
if ! grep -q "sites-enabled" /etc/nginx/nginx.conf; then
    # 在 http 块插入 include
    sed -i '/http {/a\    include /etc/nginx/sites-enabled/*;' /etc/nginx/nginx.conf
fi

nginx -t
systemctl restart nginx
systemctl enable nginx

# -----------------------------
# 7. 防火墙（开放 80，3001 仅内网）
# -----------------------------
echo "[8/8] 防火墙..."
ufw --force enable 2>/dev/null || true
ufw allow 22/tcp   comment "SSH"
ufw allow 80/tcp   comment "HTTP (Nginx)"
ufw allow 443/tcp  comment "HTTPS (未来启用)"
ufw reload 2>/dev/null || true

# -----------------------------
# 8. 完成
# -----------------------------
echo ""
echo "==========================================="
echo "  ✅ 部署完成！"
echo "==========================================="
echo ""
echo "访问地址：  http://$(hostname -I 2>/dev/null | awk '{print $1}' || echo '你的服务器公网IP')"
echo ""
echo "后端健康检查： curl http://127.0.0.1:3001/api/health"
echo "Nginx 状态：   systemctl status nginx"
echo "PM2 状态：     pm2 status"
echo "PM2 日志：     pm2 logs ai-portfolio-server"
echo "MongoDB：      systemctl status mongod"
echo ""
echo "默认后台账号： admin / admin123"
echo "  登录入口：   http://IP/admin/login"
echo ""
