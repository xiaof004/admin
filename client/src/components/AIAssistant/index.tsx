/**
 * AIAssistant - AI数字分身助手入口组件
 * 管理悬浮按钮和聊天窗口的开关状态
 * 挂载在App根部，独立于页面布局
 */
import { useEffect, useState } from 'react';
import FloatingAgentButton from './FloatingAgentButton';
import AIChatWindow from './AIChatWindow';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen((prev) => !prev);
  const close = () => setIsOpen(false);

  // 监听全站「打开AI Agent」事件，让任意按钮都能触发
  useEffect(() => {
    const openHandler = () => setIsOpen(true);
    const toggleHandler = () => setIsOpen((prev) => !prev);
    window.addEventListener('open-ai-agent', openHandler);
    window.addEventListener('toggle-ai-agent', toggleHandler);
    return () => {
      window.removeEventListener('open-ai-agent', openHandler);
      window.removeEventListener('toggle-ai-agent', toggleHandler);
    };
  }, []);

  return (
    <>
      <FloatingAgentButton isOpen={isOpen} onClick={toggleOpen} />
      <AIChatWindow isOpen={isOpen} onClose={close} />
    </>
  );
}
