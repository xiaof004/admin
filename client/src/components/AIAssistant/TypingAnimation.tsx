/**
 * AI 打字动画指示器
 * 三点跳动效果，表示AI正在思考
 */
import { motion } from 'framer-motion';

export default function TypingAnimation() {
  return (
    <div className="flex items-center gap-1.5 px-2 py-3">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500"
          animate={{
            y: [0, -6, 0],
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.15,
            ease: 'easeInOut',
          }}
        />
      ))}
      <span className="ml-2 text-xs text-white/40">AI思考中...</span>
    </div>
  );
}
