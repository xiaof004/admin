// 我能用AI解决什么问题 - 数据
export interface BuildSolution {
  id: string;
  problem: string;
  solution: string;
  description: string;
  techTags: string[];
  icon: 'search' | 'robot' | 'flow' | 'file';
  accentColor: 'blue' | 'purple' | 'pink' | 'green';
}

export const buildSolutions: BuildSolution[] = [
  {
    id: 'knowledge',
    problem: '企业知识难以查询',
    solution: 'RAG + Knowledge Base + LLM',
    description: '将企业内部文档、制度、业务资料构建成AI知识助手，员工用自然语言提问即可获得精准答案。',
    techTags: ['RAG', 'Knowledge Base', 'LLM', 'Embedding'],
    icon: 'search',
    accentColor: 'blue',
  },
  {
    id: 'repetitive',
    problem: '大量重复性人工工作',
    solution: 'AI Agent + n8n Automation',
    description: '将重复的数据处理、信息整理和业务流程自动化，让员工专注于更高价值的工作。',
    techTags: ['AI Agent', 'n8n', 'Workflow', 'API'],
    icon: 'robot',
    accentColor: 'purple',
  },
  {
    id: 'landing',
    problem: '企业不知道如何落地AI',
    solution: '业务流程分析 → AI方案 → Agent → 自动化',
    description: '从企业实际业务出发，梳理流程痛点，设计AI落地方案并构建可运行的产品。',
    techTags: ['Analysis', 'AI Solution', 'Agent', 'Automation'],
    icon: 'flow',
    accentColor: 'pink',
  },
  {
    id: 'data',
    problem: '大量PDF、Excel等数据需要人工处理',
    solution: 'Python + AI + Automation',
    description: '通过程序和AI自动完成数据处理和信息提取，替代人工录入与归类工作。',
    techTags: ['Python', 'Data Processing', 'AI', 'Automation'],
    icon: 'file',
    accentColor: 'green',
  },
];
