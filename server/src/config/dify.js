/**
 * Dify Agent 配置
 *
 * 未来接入Dify时，只需在 .env 中填写：
 *   DIFY_API_URL=https://your-dify-instance.com/v1
 *   DIFY_API_KEY=app-xxxxxxxxxxxxxxxxxx
 *
 * 即可连接Dify Agent API
 */
import dotenv from 'dotenv';

dotenv.config();

export const difyConfig = {
  /** Dify API 基础URL，例如: https://api.dify.ai/v1 */
  apiUrl: process.env.DIFY_API_URL || '',

  /** Dify App API Key，例如: app-xxxxxxxx */
  apiKey: process.env.DIFY_API_KEY || '',

  /** 响应模式: blocking（阻塞模式，等待完整回复）或 streaming（流式） */
  responseMode: 'blocking',

  /** 请求超时时间（毫秒） */
  timeout: 60000,

  /** 是否已配置Dify */
  isConfigured: !!(process.env.DIFY_API_URL && process.env.DIFY_API_KEY),
};
