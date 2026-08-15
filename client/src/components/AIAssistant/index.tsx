/**
 * AIAssistant - AI数字分身助手入口组件
 * 管理悬浮按钮和聊天窗口的开关状态
 * 挂载在App根部，独立于页面布局
 */
import { useState } from 'react';
import FloatingAgentButton from './FloatingAgentButton';
import AIChatWindow from './AIChatWindow';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen((prev) => !prev);
  const close = () => setIsOpen(false);

  return (
    <>
      <FloatingAgentButton isOpen={isOpen} onClick={toggleOpen} />
      <AIChatWindow isOpen={isOpen} onClose={close} />
    </>
  );
}
