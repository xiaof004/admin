/**
 * AI 聊天窗口
 * 毛玻璃风格，包含消息列表、输入框、快捷问题
 */
import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Trash2 } from 'lucide-react';
import ChatMessage, { type Message } from './ChatMessage';
import QuickQuestions from './QuickQuestions';
import TypingAnimation from './TypingAnimation';
import { useAIChat } from '../../hooks/useAIChat';

const WELCOME_MESSAGE: Message = {
  role: 'assistant',
  content: '你好，我是小风AI助手 🤖\n\n我可以帮你了解小风的技术能力、项目经历和AI开发经验。有什么想问的吗？',
  timestamp: Date.now(),
};

interface AIChatWindowProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AIChatWindow({ isOpen, onClose }: AIChatWindowProps) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { messages, isTyping, sendMessage, resetChat, hasHistory } = useAIChat();

  // 初始化欢迎消息
  useEffect(() => {
    if (messages.length === 0) {
      resetChat();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 自动滚动到底部
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  // 聚焦输入框
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    sendMessage(trimmed);
    setInput('');
  };

  const handleQuickQuestion = (question: string) => {
    if (isTyping) return;
    sendMessage(question);
  };

  const handleReset = () => {
    resetChat();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-24 right-6 z-[9997] w-[calc(100vw-3rem)] sm:w-[400px] h-[520px] max-h-[70vh] flex flex-col rounded-2xl overflow-hidden"
          style={{
            background: 'rgba(10, 10, 15, 0.85)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            boxShadow:
              '0 8px 40px rgba(0, 0, 0, 0.6), 0 0 60px rgba(0, 212, 255, 0.08), 0 0 100px rgba(168, 85, 247, 0.05)',
          }}
        >
          {/* 顶部装饰光效 */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="relative flex items-center justify-between px-4 py-3 border-b border-white/5 flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-400/30">
                <motion.div
                  className="absolute inset-0 rounded-full border border-cyan-400/30"
                  animate={{ scale: [1, 1.3], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
                  小风AI助手
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                </h3>
                <p className="text-[10px] text-white/40">Powered by Dify Agent</p>
              </div>
            </div>
            <button
              onClick={handleReset}
              className="p-1.5 rounded-lg text-white/40 hover:text-white/70 hover:bg-white/5 transition-colors"
              title="清空对话"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4 relative">
            {messages.map((msg, i) => (
              <ChatMessage key={i} message={msg} />
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-cyan-500/20 to-pink-500/20 border border-cyan-400/30">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="bg-white/[0.04] border border-white/10 rounded-2xl">
                  <TypingAnimation />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions (only when no real conversation yet) */}
          {!hasHistory && !isTyping && (
            <div className="flex-shrink-0 border-t border-white/5">
              <QuickQuestions onSelect={handleQuickQuestion} />
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="relative flex-shrink-0 p-3 border-t border-white/5"
          >
            <div className="flex items-center gap-2 bg-white/[0.04] border border-white/10 rounded-xl focus-within:border-cyan-400/30 transition-colors">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="输入你的问题..."
                disabled={isTyping}
                className="flex-1 bg-transparent px-3 py-2.5 text-sm text-white placeholder-white/30 outline-none disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="m-1 w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br from-cyan-500 to-purple-600 disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
            <p className="text-[10px] text-white/20 text-center mt-1.5">
              AI助手基于个人知识库，回答仅供参考
            </p>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
