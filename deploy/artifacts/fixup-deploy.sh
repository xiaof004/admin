#!/bin/bash
# 卡住的 deploy 进程，替换 apt 源为清华/阿里云镜像后重跑
set +e

echo "=== [fixup] Kill stuck deploy.sh and apt processes ==="
pkill -9 -f /tmp/deploy.sh 2>/dev/null
pkill -9 -f "apt-get install nodejs" 2>/dev/null
pkill -9 -f "apt-get install -y nodejs" 2>/dev/null
sleep 2
dpkg --configure -a 2>&1 | tail -n 5
apt-get -f install -y 2>&1 | tail -n 5
echo "KILLED"

# 1. 替换 NodeSource 源为清华镜像
echo ""
echo "=== [fixup] Reinstall Node.js 20.x via TUNA mirror ==="
curl -fsSL https://mirrors.tuna.tsinghua.edu.cn/nodesource/deb_20.x/setup -o /tmp/nodesource_setup_tuna.sh 2>&1 | tail -n 3 || true
# 如果 nodesource_setup_tuna.sh 失败，改用直接下载 Node 二进制包的方案
if [ -s /tmp/nodesource_setup_tuna.sh ]; then
  # 修改脚本里的 URL 指向清华
  sed -i 's|https://deb.nodesource.com|https://mirrors.tuna.tsinghua.edu.cn/nodesource|g' /tmp/nodesource_setup_tuna.sh
  bash /tmp/nodesource_setup_tuna.sh 2>&1 | tail -n 10
  apt-get install -y nodejs 2>&1 | tail -n 5
fi

# 还是没装 node 的话，直接下二进制 tarball（最稳）
if ! command -v node >/dev/null 2>&1; then
  echo "[fixup] Downloading Node.js 20 binary directly..."
  NODE_VER="v20.18.0"
  mkdir -p /tmp/nodeinst
  curl -fsSL "https://mirrors.tuna.tsinghua.edu.cn/nodejs-release/v20.x/${NODE_VER}/node-${NODE_VER}-linux-x64.tar.xz" \
    -o /tmp/nodeinst/node.tar.xz 2>&1 | tail -n 2 || curl -fsSL "https://nodejs.org/dist/${NODE_VER}/node-${NODE_VER}-linux-x64.tar.xz" \
    -o /tmp/nodeinst/node.tar.xz 2>&1 | tail -n 2
  if [ -s /tmp/nodeinst/node.tar.xz ]; then
    tar -xJf /tmp/nodeinst/node.tar.xz -C /usr/local --strip-components=1
    hash -r
    echo "[fixup] Node installed from binary."
  fi
fi

node -v && npm -v && echo "NODE_OK"

# 2. MongoDB 换清华源
echo ""
echo "=== [fixup] MongoDB via TUNA mirror ==="
GPG_KEY="/usr/share/keyrings/mongodb-server-7.0.gpg"
mkdir -p /usr/share/keyrings
curl -fsSL https://mirrors.tuna.tsinghua.edu.cn/mongodb/apt/ubuntu-server-7.0.asc | \
  gpg --dearmor -o "$GPG_KEY" 2>/dev/null || \
  curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | \
  gpg --dearmor -o "$GPG_KEY" 2>/dev/null || true

echo "deb [ signed-by=$GPG_KEY ] https://mirrors.tuna.tsinghua.edu.cn/mongodb/apt/ubuntu jammy/mongodb-org/7.0 multiverse" \
  > /etc/apt/sources.list.d/mongodb-org-7.0.list

apt-get update -y 2>&1 | tail -n 5

# MongoDB 可能还是装不上的话，兜底：用 apt 自带的 mongodb 包或跳过（服务端有内存存储）
apt-get install -y mongodb-org 2>&1 | tail -n 10 || {
  echo "[fixup] mongodb-org not installable, trying mongodb from universe..."
  apt-get install -y mongodb 2>&1 | tail -n 5 || true
}

if command -v mongod >/dev/null 2>&1; then
  systemctl enable mongod 2>/dev/null
  systemctl start mongod 2>/dev/null || (mongod --dbpath /var/lib/mongodb --fork --logpath /var/log/mongodb/mongod.log 2>/dev/null || true)
  echo "MONGOD_OK"
else
  echo "MONGOD_SKIPPED - 后端会使用内存存储（不影响前端展示）"
fi

# 3. PM2
echo ""
echo "=== [fixup] Install PM2 ==="
npm install -g pm2 --registry https://registry.npmmirror.com 2>&1 | tail -n 5
pm2 -v && echo "PM2_OK"

# 4. 后端 npm install 用国内镜像
echo ""
echo "=== [fixup] npm deps install via npmmirror ==="
cd /opt/portfolio/server
npm config set registry https://registry.npmmirror.com
npm ci --omit=dev --no-audit --no-fund 2>&1 | tail -n 10 && echo "BACKEND_DEPS_OK"

# 5. 生成 .env
cd /opt/portfolio/server
JWT_SECRET_LOCAL=$(openssl rand -hex 32 2>/dev/null || echo "portfolio-default-change-$(date +%s)")
cat > .env <<ENV
NODE_ENV=production
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/ai-portfolio
JWT_SECRET=$JWT_SECRET_LOCAL
CORS_ORIGIN=true
DIFY_API_URL=
DIFY_API_KEY=
ENV

echo ".env written"

# 6. 启动后端 PM2
pm2 delete ai-portfolio-server 2>/dev/null || true
mkdir -p /opt/portfolio/server/logs
pm2 start src/index.js --name ai-portfolio-server --env production \
  --output "/opt/portfolio/server/logs/out.log" \
  --error "/opt/portfolio/server/logs/err.log" 2>&1 | tail -n 5
pm2 save 2>&1 | tail -n 3
pm2 startup systemd -u root --hp /root 2>/dev/null | tail -n 1 || true
echo "PM2_START_DONE"

# 7. 配置并重启 Nginx
echo ""
echo "=== [fixup] Nginx ==="
rm -f /etc/nginx/sites-enabled/default
rm -f /etc/nginx/sites-available/default 2>/dev/null || true
rm -f /etc/nginx/conf.d/server.conf /etc/nginx/conf.d/default.conf 2>/dev/null || true

cp /tmp/nginx-portfolio.conf /etc/nginx/sites-available/portfolio
ln -sf /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/portfolio

if ! grep -q "sites-enabled" /etc/nginx/nginx.conf; then
  sed -i '/http {/a\    include /etc/nginx/sites-enabled/*;' /etc/nginx/nginx.conf
fi

# 先停掉所有占 80 端口的 nginx
systemctl stop nginx 2>/dev/null || true
pkill -9 nginx 2>/dev/null || true
sleep 1

nginx -t 2>&1 | tail -n 5
systemctl restart nginx 2>&1 | tail -n 3
systemctl enable nginx 2>&1 | tail -n 2
nginx -v 2>&1

# 8. 防火墙
ufw --force enable 2>/dev/null || true
ufw allow 22/tcp   comment "SSH"
ufw allow 80/tcp   comment "HTTP"
ufw allow 443/tcp  comment "HTTPS"
ufw reload 2>/dev/null || true
echo "UFW_DONE"

echo ""
echo "==========================================="
echo "  FIXUP DEPLOY DONE"
echo "==========================================="
