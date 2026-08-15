/**
 * Agent 路由
 * POST /api/agent/chat - AI对话接口
 * POST /api/agent/reset - 重置会话
 * GET  /api/agent/status - 查询Agent状态（是否已连接Dify）
 */
import { Router } from 'express';
import crypto from 'crypto';
import { difyConfig } from '../config/dify.js';
import difyAgentService from '../services/difyAgent.js';

const router = Router();

/**
 * POST /api/agent/chat
 * 请求体: { message: string, sessionId?: string }
 * 返回: { reply: string, sessionId: string }
 */
router.post('/chat', async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        error: 'message is required',
        reply: '请输入有效的问题。',
      });
    }

    // 生成或复用sessionId
    const sid = sessionId || crypto.randomUUID();

    // 调用Agent服务
    const result = await difyAgentService.sendChatMessage(message, sid);

    res.json({
      reply: result.reply,
      sessionId: result.sessionId,
    });
  } catch (error) {
    console.error('Agent chat error:', error);
    res.status(500).json({
      error: 'Agent service error',
      reply: '抱歉，AI助手遇到了一些问题，请稍后再试。',
      sessionId: req.body.sessionId || '',
    });
  }
});

/**
 * POST /api/agent/reset
 * 重置会话上下文
 */
router.post('/reset', (req, res) => {
  const { sessionId } = req.body;
  if (sessionId) {
    difyAgentService.resetSession(sessionId);
  }
  res.json({ success: true });
});

/**
 * GET /api/agent/status
 * 查询Agent连接状态
 */
router.get('/status', (req, res) => {
  res.json({
    connected: difyConfig.isConfigured,
    provider: difyConfig.isConfigured ? 'dify' : 'mock',
    message: difyConfig.isConfigured
      ? 'AI助手已连接Dify Agent'
      : 'AI助手运行在离线模式（Mock），配置Dify API后即可启用智能问答',
  });
});

export default router;
