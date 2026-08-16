// 项目技术架构 - 智慧医院AI数字员工平台
export interface ArchNode {
  id: string;
  label: string;
  description: string;
  level: number;
  icon: string;
  color: 'blue' | 'purple' | 'pink' | 'green' | 'amber';
}

export interface ArchEdge {
  from: string;
  to: string;
}

export const architectureNodes: ArchNode[] = [
  {
    id: 'user',
    label: 'User',
    description: '医护人员通过Web界面输入业务问题，例如查询政策、流程、药品信息。',
    level: 0,
    icon: 'user',
    color: 'blue',
  },
  {
    id: 'frontend',
    label: 'React Frontend',
    description: '负责用户交互、消息展示、流式响应渲染，提供对话式界面。',
    level: 1,
    icon: 'layout',
    color: 'blue',
  },
  {
    id: 'backend',
    label: 'Backend API',
    description: 'Node.js + Express 网关，统一处理鉴权、限流、日志、会话管理。',
    level: 2,
    icon: 'server',
    color: 'purple',
  },
  {
    id: 'rag',
    label: 'RAG Retrieval',
    description: '负责从知识库中检索与用户问题最相关的信息片段，按相关度排序。',
    level: 3,
    icon: 'search',
    color: 'pink',
  },
  {
    id: 'knowledge',
    label: 'Knowledge Base',
    description: '医院制度、业务文档、政策法规向量化后的存储层，支持快速语义检索。',
    level: 4,
    icon: 'database',
    color: 'green',
  },
  {
    id: 'prompt',
    label: 'Prompt Builder',
    description: '将用户问题与检索结果组合成AI上下文，加入角色设定与约束规则。',
    level: 5,
    icon: 'code',
    color: 'amber',
  },
  {
    id: 'llm',
    label: 'LLM',
    description: '大语言模型，根据上下文生成专业、准确的医院业务回答。',
    level: 6,
    icon: 'cpu',
    color: 'purple',
  },
  {
    id: 'response',
    label: 'AI Response',
    description: '流式返回给前端，支持引用来源展示，可追溯到知识库原始文档。',
    level: 7,
    icon: 'message',
    color: 'blue',
  },
];

export const architectureEdges: ArchEdge[] = [
  { from: 'user', to: 'frontend' },
  { from: 'frontend', to: 'backend' },
  { from: 'backend', to: 'rag' },
  { from: 'rag', to: 'knowledge' },
  { from: 'rag', to: 'prompt' },
  { from: 'prompt', to: 'llm' },
  { from: 'llm', to: 'response' },
  { from: 'response', to: 'frontend' },
];
