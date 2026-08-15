/**
 * 快捷问题列表
 * 首次打开聊天时展示推荐问题，点击发送对应问题
 */
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const QUICK_QUESTIONS = [
  '小风是谁？',
  '他有哪些AI项目？',
  '医院AI数字员工如何实现？',
  '他掌握哪些技术？',
  '为什么适合AI应用开发岗位？',
];

interface QuickQuestionsProps {
  onSelect: (question: string) => void;
}

export default function QuickQuestions({ onSelect }: QuickQuestionsProps) {
  return (
    <div className="px-4 py-3 space-y-2">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="w-4 h-4 text-cyan-400" />
        <span className="text-xs text-white/50">你可以问我</span>
      </div>
      {QUICK_QUESTIONS.map((q, i) => (
        <motion.button
          key={q}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.06 }}
          onClick={() => onSelect(q)}
          className="w-full text-left px-3 py-2 rounded-xl text-sm text-white/70 bg-white/[0.03] border border-white/5 hover:border-cyan-400/30 hover:bg-cyan-400/[0.06] hover:text-white transition-all duration-200 group flex items-center gap-2"
        >
          <span className="w-1 h-1 rounded-full bg-cyan-400/50 group-hover:bg-cyan-400 transition-colors" />
          {q}
        </motion.button>
      ))}
    </div>
  );
}
