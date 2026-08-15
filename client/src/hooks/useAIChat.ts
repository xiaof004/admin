/**
 * useAIChat - AI聊天Hook
 * 管理消息列表、发送状态、会话ID
 * 调用后端 /api/agent/chat 接口
 */
import { useState, useCallback, useRef } from 'react';
import api from '../utils/api';
import type { Message } from '../components/AIAssistant/ChatMessage';

const STORAGE_KEY = 'ai_chat_session_id';
const WELCOME_MESSAGE: Message = {
  role: 'assistant',
  content:
    '你好，我是小风AI助手 🤖\n\n我可以帮你了解小风的技术能力、项目经历和AI开发经验。有什么想问的吗？',
  timestamp: Date.now(),
};

export function useAIChat() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const sessionIdRef = useRef<string>(localStorage.getItem(STORAGE_KEY) || '');

  const hasHistory = messages.length > 1;

  const sendMessage = useCallback(
    async (content: string) => {
      // 添加用户消息
      const userMsg: Message = {
        role: 'user',
        content,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      try {
        const response = await api.post('/agent/chat', {
          message: content,
          sessionId: sessionIdRef.current,
        });

        const { reply, sessionId } = response.data;

        // 保存sessionId
        if (sessionId) {
          sessionIdRef.current = sessionId;
          localStorage.setItem(STORAGE_KEY, sessionId);
        }

        // 添加AI回复
        const aiMsg: Message = {
          role: 'assistant',
          content: reply,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, aiMsg]);
      } catch (error: any) {
        const errorReply =
          error?.response?.data?.reply ||
          '抱歉，我暂时无法回复你的问题。请稍后再试。';

        const aiMsg: Message = {
          role: 'assistant',
          content: errorReply,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, aiMsg]);
      } finally {
        setIsTyping(false);
      }
    },
    []
  );

  const resetChat = useCallback(() => {
    sessionIdRef.current = '';
    localStorage.removeItem(STORAGE_KEY);
    setMessages([WELCOME_MESSAGE]);
  }, []);

  return {
    messages,
    isTyping,
    sendMessage,
    resetChat,
    hasHistory,
  };
}
