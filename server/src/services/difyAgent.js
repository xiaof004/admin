/**
 * Dify Agent Service
 *
 * 负责与Dify API通信：
 * - 发送用户问题
 * - 获取Agent回答
 * - 处理会话上下文（通过conversation_id）
 *
 * 未来接入Dify时，只需在 config/dify.js 中配置 URL 和 Key 即可自动启用。
 * 当前未配置Dify时，使用本地Mock回复作为fallback。
 */
import axios from 'axios';
import { difyConfig } from '../config/dify.js';
import { memoryStore } from '../utils/memoryStore.js';

// 存储 sessionId -> dify conversationId 的映射
const conversationMap = new Map();

/**
 * 清洗 LLM 回答，移除思考过程标签
 * 兼容 <think>...</think>、<thinking>...</thinking>、注释形式的 reasoning 块
 */
function stripThinking(text) {
  if (!text) return '';
  let cleaned = text
    .replace(/<think[\s\S]*?<\/think>/gi, '')
    .replace(/<thinking[\s\S]*?<\/thinking>/gi, '')
    .replace(/<!--\s*dify-[\s\S]*?-->/g, '')
    .replace(/^\s*\n+/, '');
  return cleaned.trim();
}

/**
 * 本地Mock回复（Dify未配置时的fallback）
 * 根据关键词匹配返回预设回答，展示知识库问答能力
 */
function getMockReply(message) {
  const msg = message.toLowerCase();

  if (msg.includes('谁') || msg.includes('介绍') || msg.includes('about')) {
    return `## 小风个人介绍

**小风** 是一名专注于AI应用开发的工程师，具备全栈开发能力。

### 核心身份
- 🤖 AI Application Developer
- 🧠 AI Agent Builder
- 💻 Full Stack Developer

### 专业领域
- 专注AI应用开发
- 企业自动化流程设计
- RAG知识库系统搭建
- 智能Agent开发

> 💡 想了解更多？可以问我关于他的项目经历或技术栈。`;
  }

  if (msg.includes('项目') || msg.includes('作品') || msg.includes('project')) {
    return `## AI项目经历

### 1. 智慧医院AI数字员工平台
**类型**: 企业AI应用
**简介**: 基于RAG架构的医院智能知识助手，帮助工作人员快速查询业务知识。
**技术栈**: \`React\` \`Node.js\` \`Python\` \`RAG\` \`LLM\`

### 2. 企业AI自动化员工平台
**简介**: 利用AI Agent和自动化工作流，帮助企业完成重复业务自动化。
**技术栈**: \`n8n\` \`Dify\` \`Python\` \`AI Agent\`

### 3. AI求职助手
**简介**: 智能分析岗位需求，辅助简历优化。

> 💡 想了解某个项目的详细实现？直接问我项目名称即可！`;
  }

  if (msg.includes('医院') || msg.includes('rag') || msg.includes('数字员工')) {
    return `## 智慧医院AI数字员工平台

### 架构设计
该平台基于 **RAG（检索增强生成）** 架构，核心流程：

1. **知识入库**: 医院业务文档 → 文本分块 → 向量化 → 存入向量数据库
2. **检索问答**: 用户提问 → 向量检索相关文档 → LLM生成精准回答
3. **权限控制**: 不同角色访问不同知识库范围

### 技术亮点
- 🔍 **RAG架构**: 结合知识检索与大模型生成，减少幻觉
- 📚 **知识库管理**: 支持文档上传、自动分块、向量索引
- 🎯 **精准问答**: 基于医院业务文档的垂直领域问答
- 🔒 **角色权限**: 区分医生/护士/行政等不同访问权限

### 技术栈
\`\`\`python
# 核心技术
langchain  # RAG编排
chromadb   # 向量数据库
fastapi    # 后端API
\`\`\`

前端使用 React 构建对话式交互界面，后端 Node.js + Python 处理AI逻辑。`;
  }

  if (msg.includes('技术') || msg.includes('技能') || msg.includes('skill') || msg.includes('tech')) {
    return `## 技术能力矩阵

### AI / LLM
\`Python\` \`LangChain\` \`RAG\` \`AI Agent\` \`LLM\` \`Dify\` \`n8n\`

### 前端开发
\`React\` \`TypeScript\` \`Tailwind CSS\` \`Three.js\` \`Framer Motion\`

### 后端开发
\`Node.js\` \`Express\` \`Python\` \`FastAPI\`

### DevOps & 工具
\`Docker\` \`Git\` \`MongoDB\` \`PostgreSQL\`

### 专项能力
- ✅ RAG知识库系统设计与开发
- ✅ AI Agent工作流编排
- ✅ 企业自动化流程设计
- ✅ LLM应用工程化落地`;
  }

  if (msg.includes('为什么') || msg.includes('适合') || msg.includes('岗位') || msg.includes('求职') || msg.includes('hire')) {
    return `## 为什么小风适合AI应用开发岗位？

### 1. 复合技术能力
不只会写代码，还具备 **AI + 全栈 + 产品** 的综合能力，能独立完成AI应用从0到1的落地。

### 2. 实战项目经验
- ✅ 企业级RAG系统（医院AI数字员工）
- ✅ AI Agent自动化平台
- ✅ AI辅助工具（求职助手）

### 3. 工程化能力
- 熟悉AI应用工程化全流程：从Prompt设计、RAG架构、到部署上线
- 掌握Dify、n8n等AI工作流工具，能快速搭建AI应用
- 具备Docker容器化部署经验

### 4. 持续学习
紧跟AI技术前沿，关注LLM、Agent、RAG等方向最新进展，能快速将新技术应用到实际业务中。

> 💡 可以问我任何关于项目细节的问题！`;
  }

  // 默认回复
  return `我了解了你的问题：「${message}」

我是小风的AI数字分身助手。我可以帮你了解：

- 📌 **小风是谁** — 个人介绍与背景
- 🚀 **AI项目经历** — 项目详情与技术实现
- 💻 **技术能力** — 技术栈与专项能力
- 🏥 **医院AI系统** — RAG架构详解
- 💼 **岗位匹配** — 为什么适合AI开发岗位

请试试问我上面的问题吧！`;
}

/**
 * 调用Dify Agent API（未来接入时启用）
 * 文档: https://docs.dify.ai/guides/application-publishing/developing-with-apis
 */
async function callDifyApi(message, sessionId) {
  const conversationId = conversationMap.get(sessionId) || null;

  const response = await axios.post(
    `${difyConfig.apiUrl}/chat-messages`,
    {
      query: message,
      inputs: {},
      response_mode: difyConfig.responseMode,
      conversation_id: conversationId || '',
      user: `visitor_${sessionId}`,
    },
    {
      headers: {
        Authorization: `Bearer ${difyConfig.apiKey}`,
        'Content-Type': 'application/json',
      },
      timeout: difyConfig.timeout,
    }
  );

  // 保存conversation_id用于上下文
  if (response.data.conversation_id) {
    conversationMap.set(sessionId, response.data.conversation_id);
  }

  // 过滤思考过程标签，只返回正式回答
  return stripThinking(response.data.answer);
}

/**
 * 获取项目数据作为知识补充（Mock模式使用）
 */
async function getProjectContext() {
  try {
    const projects = memoryStore.projects || [];
    if (projects.length === 0) return '';
    return projects.map(p => `- ${p.title}: ${p.description}`).join('\n');
  } catch {
    return '';
  }
}

/**
 * 主入口：发送消息并获取回复
 * @param {string} message - 用户消息
 * @param {string} sessionId - 会话ID
 * @returns {Promise<{reply: string, sessionId: string}>}
 */
export async function sendChatMessage(message, sessionId) {
  // 如果Dify已配置，调用Dify API
  if (difyConfig.isConfigured) {
    try {
      const reply = await callDifyApi(message, sessionId);
      return { reply, sessionId };
    } catch (error) {
      console.error('Dify API error, falling back to mock:', error.message);
      // 失败时降级到Mock
      return { reply: getMockReply(message), sessionId };
    }
  }

  // Mock模式：模拟AI思考延迟
  await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 700));

  return { reply: getMockReply(message), sessionId };
}

/**
 * 重置会话（清除上下文）
 */
export function resetSession(sessionId) {
  conversationMap.delete(sessionId);
}

export default {
  sendChatMessage,
  resetSession,
};
