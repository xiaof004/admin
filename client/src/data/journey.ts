// 项目成长记录 - 智慧医院AI数字员工平台迭代历程
export interface JourneyVersion {
  version: string;
  title: string;
  date: string;
  goal: string;
  completed: string[];
  techChanges: string[];
  solvedProblem: string;
  status: 'released' | 'future';
}

export const journeyVersions: JourneyVersion[] = [
  {
    version: 'V1.0',
    title: 'AI基础聊天',
    date: '2025-Q1',
    goal: '搭建最小可用的AI对话能力',
    completed: [
      '搭建前后端基础架构',
      '接入LLM API完成基础问答',
      '实现对话历史管理',
    ],
    techChanges: ['React + Node.js + Express', 'LLM API 集成'],
    solvedProblem: '完成AI应用的技术骨架，验证LLM调用链路。',
    status: 'released',
  },
  {
    version: 'V1.4',
    title: 'RAG知识检索',
    date: '2025-Q2',
    goal: '让AI能基于医院知识库回答问题',
    completed: [
      '集成向量数据库',
      '实现文档分块与Embedding',
      '构建RAG检索链路',
      '支持来源引用展示',
    ],
    techChanges: ['Vector DB', 'Embedding', 'RAG Pipeline'],
    solvedProblem: 'AI不再凭空回答，而是基于医院真实文档给出答案。',
    status: 'released',
  },
  {
    version: 'V1.5',
    title: '检索评分与命中原因',
    date: '2025-Q3',
    goal: '提升检索质量与可解释性',
    completed: [
      '加入相似度评分机制',
      '展示检索命中原因',
      '支持低置信度问题二次检索',
      '增加检索结果调试面板',
    ],
    techChanges: ['Score Threshold', 'Re-ranking', 'Debug Panel'],
    solvedProblem: '可解释性提升，管理员能看到AI为什么这样回答。',
    status: 'released',
  },
  {
    version: 'V1.6',
    title: 'AI日志与统计',
    date: '2025-Q4',
    goal: '让AI运行可观测、可优化',
    completed: [
      '记录每次对话的检索结果与Token消耗',
      '统计热门问题与未命中问题',
      '支持答案反馈与标注',
      '后台仪表盘可视化',
    ],
    techChanges: ['Logging', 'Analytics Dashboard', 'Feedback Loop'],
    solvedProblem: 'AI系统从黑盒变成白盒，可持续优化。',
    status: 'released',
  },
  {
    version: 'Future',
    title: 'Agent能力',
    date: '规划中',
    goal: '从问答助手升级为能执行任务的AI Agent',
    completed: [
      '多轮任务规划与分解',
      '工具调用能力（查询系统、发起流程）',
      '多Agent协作',
      '主动式服务推送',
    ],
    techChanges: ['Agent Framework', 'Tool Use', 'Multi-Agent'],
    solvedProblem: 'AI不只是回答问题，而是能主动完成业务任务。',
    status: 'future',
  },
];
