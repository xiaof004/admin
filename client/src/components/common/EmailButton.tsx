import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Check } from 'lucide-react';

const EMAIL = '1312337030@qq.com';

interface EmailButtonProps {
  /** 按钮样式：圆形图标按钮 / 矩形带文字按钮 */
  variant?: 'icon' | 'withText';
  /** 额外 className（圆形按钮用） */
  className?: '';
  /** 文字按钮的文案 */
  text?: string;
}

const EmailButton = ({
  variant = 'icon',
  className = '',
  text = '发送邮件',
}: EmailButtonProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // 兼容旧浏览器
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore
      }
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (variant === 'withText') {
    return (
      <button
        onClick={handleCopyEmail}
        className={`btn-primary relative inline-flex items-center gap-2 ${className}`}
        aria-label="复制邮箱"
      >
        {copied ? <Check size={20} /> : <Mail size={20} />}
        <span>{copied ? '邮箱已复制' : text}</span>
        <AnimatePresence>
          {copied && (
            <motion.span
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs px-2.5 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/15 text-gray-200"
            >
              邮箱已复制：{EMAIL}
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    );
  }

  return (
    <button
      onClick={handleCopyEmail}
      className={`relative ${className}`}
      aria-label="复制邮箱"
    >
      {copied ? <Check size={22} className="text-neon-blue" /> : <Mail size={22} />}
      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs px-2.5 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/15 text-gray-200"
          >
            邮箱已复制：{EMAIL}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
};

export default EmailButton;
