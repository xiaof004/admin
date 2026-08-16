# AI Developer Portfolio · AI 开发者作品集

> 一个 AI 应用开发者的个人作品官网，集成 Dify 驱动的 AI 数字分身，能代表开发者回答项目与技术问题。

🌐 **在线访问**：http://120.26.53.79

---

## 项目亮点

- **AI 数字分身**：右下角 AI 助手由 Dify 云版 Agent 驱动，结合知识库 RAG 实现专业问答
- **3D 交互核心**：Three.js 粒子系统 + 轨道环，AI 核心动态可交互
- **玻璃拟态设计**：Glassmorphism + 霓虹渐变，深色科技风
- **完整信息架构**：个人介绍、解决问题、核心项目、技术架构、AI 实验室、岗位匹配六大模块
- **后台管理系统**：项目/文章/个人信息 CRUD，JWT 鉴权
- **响应式设计**：桌面 / 平板 / 移动端全适配

---

## 技术栈

| 层级 | 技术 |
|------|------|
| **前端** | React 18 · TypeScript · Vite · TailwindCSS · Framer Motion · Three.js |
| **后端** | Node.js · Express · JWT · Multer |
| **数据库** | MongoDB（带内存模式 fallback） |
| **AI 能力** | Dify Agent · RAG 知识库 · DeepSeek |
| **部署** | 阿里云 ECS · Nginx · PM2 · Ubuntu 22.04 |

---

## 项目结构

```
ai-portfolio/
├── client/                  # 前端 React 应用
│   ├── src/
│   │   ├── components/      # UI 组件
│   │   │   ├── AIAssistant/ # AI 数字分身聊天窗口
│   │   │   ├── common/      # 通用组件（SectionHeading/TiltCard 等）
│   │   │   └── ...          # AILab/AboutMe/CareerFit 等
│   │   ├── pages/           # 页面
│   │   │   ├── Home.tsx     # 首页
│   │   │   └── admin/       # 后台管理
│   │   ├── data/            # 静态数据
│   │   ├── hooks/           # 自定义 Hook（useAIChat）
│   │   └── utils/           # 工具函数
│   └── index.html
│
├── server/                  # 后端 Express 服务
│   ├── src/
│   │   ├── config/          # 配置（数据库、Dify）
│   │   ├── routes/          # API 路由
│   │   │   ├── agent.js     # AI Agent 接口
│   │   │   ├── projects.js  # 项目管理
│   │   │   ├── notes.js     # 文章管理
│   │   │   └── ...
│   │   ├── services/        # 服务层
│   │   │   └── difyAgent.js # Dify API 封装
│   │   ├── models/          # Mongoose 模型
│   │   ├── middleware/      # 中间件（auth）
│   │   └── utils/           # 工具（memoryStore）
│   └── .env.example         # 环境变量示例
│
├── docs/
│   └── knowledge-base/      # Dify 知识库（10 个 md 文件）
│
└── deploy/                  # 部署脚本与 Nginx 配置
```

---

## 快速开始

### 环境要求

- Node.js ≥ 18
- MongoDB ≥ 6（可选，未配置时自动降级到内存模式）
- Dify 账号（可选，未配置时 AI 助手走 Mock 模式）

### 1. 克隆仓库

```bash
git clone https://github.com/xiaof004/admin.git
cd admin
```

### 2. 启动后端

```bash
cd server
cp .env.example .env
# 按需修改 .env（Dify 凭据、MongoDB URI 等）
npm install
npm run dev
# 后端运行在 http://localhost:3001
```

### 3. 启动前端

```bash
cd client
npm install
npm run dev
# 前端运行在 http://localhost:5173
```

### 4. 配置 Dify AI Agent（可选）

在 `server/.env` 中填入 Dify 凭据即可启用真实 AI 助手：

```env
DIFY_API_URL=https://api.dify.ai/v1
DIFY_API_KEY=app-xxxxxxxxxxxxxxxxxx
```

未配置时，AI 助手会走 Mock 模式返回预设回答，不影响其他功能。

---

## 核心模块说明

### AI 数字分身

- **后端**：`server/src/services/difyAgent.js` 封装 Dify `chat-messages` API，自动管理会话上下文
- **前端**：`client/src/components/AIAssistant/` 实现浮动按钮 + 聊天窗口
- **知识库**：`docs/knowledge-base/` 下 10 个 md 文件，覆盖个人介绍、项目、技术、岗位匹配等
- **思考过滤**：后端自动剥离 DeepSeek 的 `<think>` 标签，只返回正式回答

### 后台管理

- 访问地址：`/admin`
- 默认账号：`admin` / `admin123`（生产环境请通过环境变量修改）
- 功能：项目管理、文章管理、个人信息编辑
- 鉴权：JWT Token

### 数据存储

- **MongoDB 模式**：连接 MongoDB 时，数据持久化到数据库
- **内存模式**：未连接 MongoDB 时，自动降级到内存存储（`memoryStore.js`），重启后数据重置

---

## 部署到服务器

### 一键部署

```bash
# 服务器上执行
git clone https://github.com/xiaof004/admin.git /var/www/ai-portfolio
cd /var/www/ai-portfolio

# 安装依赖
cd server && npm install && cd ..
cd client && npm install && cd ..

# 构建前端
cd client && npm run build && cd ..

# 配置环境变量
cp server/.env.example server/.env
nano server/.env  # 修改配置

# 用 PM2 启动后端
cd server
pm2 start src/index.js --name ai-portfolio
pm2 save

# 配置 Nginx 反向代理
# 参考 deploy/nginx-portfolio.conf
```

### Nginx 配置

参考 `deploy/nginx-portfolio.conf`，关键配置：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # 前端静态资源
    root /var/www/ai-portfolio/client/dist;
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 后端 API
    location /api/ {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
    }
}
```

---

## 环境变量说明

`server/.env` 完整配置：

```env
# 服务端口
PORT=3001

# MongoDB 连接（未配置时使用内存模式）
MONGODB_URI=mongodb://localhost:27017/ai-portfolio

# JWT 密钥
JWT_SECRET=your-secret-key

# 管理员账号
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123

# Dify AI Agent（可选）
DIFY_API_URL=https://api.dify.ai/v1
DIFY_API_KEY=app-xxxxxxxxxxxxxxxxxx
```

---

## 技术选型说明

| 选型 | 理由 |
|------|------|
| **Vite** | 极速 HMR，构建快 |
| **TypeScript** | 类型安全，可维护性高 |
| **TailwindCSS** | 原子化 CSS，开发效率高 |
| **Framer Motion** | 声明式动画，与 React 深度集成 |
| **Three.js** | 3D 粒子核心，差异化视觉 |
| **Express** | 轻量灵活，适合中小项目 |
| **MongoDB** | 文档型存储，与项目数据结构匹配 |
| **Dify** | 低代码 AI 应用平台，快速搭建 RAG Agent |
| **PM2** | Node 进程守护，崩溃自动重启 |

---

## 浏览器兼容性

- Chrome / Edge ≥ 100
- Firefox ≥ 100
- Safari ≥ 15
- 不支持 IE

---

## License

MIT License - 详见 [LICENSE](./LICENSE)

---

## 联系方式

- **邮箱**：1312337030@qq.com
- **GitHub**：https://github.com/xiaof004?tab=repositories
- **个人网站**：http://120.26.53.79

---

如果这个项目对你有启发，欢迎 Star ⭐ 支持！