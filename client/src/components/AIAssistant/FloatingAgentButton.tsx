/**
 * 悬浮AI能量核心按钮
 * 带动态光环和漂浮动画，点击展开聊天窗口
 */
import { motion } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';

interface FloatingAgentButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

export default function FloatingAgentButton({ isOpen, onClick }: FloatingAgentButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-[9998] w-14 h-14 rounded-full flex items-center justify-center group"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      animate={{
        y: [0, -8, 0],
      }}
      transition={{
        y: {
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      }}
    >
      {/* 外层旋转光环 */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            'conic-gradient(from 0deg, #00d4ff, #a855f7, #ec4899, #00d4ff)',
          filter: 'blur(2px)',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
      />

      {/* 内层核心 */}
      <div
        className="relative w-12 h-12 rounded-full flex items-center justify-center"
        style={{
          background: 'radial-gradient(circle at 30% 30%, #0a0a0f, #1a1a2e)',
          boxShadow:
            '0 0 20px rgba(0, 212, 255, 0.4), 0 0 40px rgba(168, 85, 247, 0.2), inset 0 0 10px rgba(0, 212, 255, 0.1)',
        }}
      >
        {/* 脉冲扩散环 */}
        {!isOpen && (
          <>
            <motion.span
              className="absolute inset-0 rounded-full border border-cyan-400/40"
              animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.span
              className="absolute inset-0 rounded-full border border-purple-400/40"
              animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 1 }}
            />
          </>
        )}

        {/* 核心图标 */}
        {isOpen ? (
          <X className="w-5 h-5 text-white relative z-10" />
        ) : (
          <Sparkles className="w-5 h-5 text-cyan-400 relative z-10" />
        )}
      </div>

      {/* 悬浮提示 */}
      {!isOpen && (
        <motion.span
          className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-sm border border-white/10 text-xs text-white/70 whitespace-nowrap pointer-events-none"
          initial={{ opacity: 0, x: 10 }}
          whileHover={{ opacity: 1, x: 0 }}
          animate={{ opacity: 0 }}
        >
          问我任何问题
        </motion.span>
      )}
    </motion.button>
  );
}
