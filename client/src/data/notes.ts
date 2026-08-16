// AI技术思考 - 文章数据
export interface Note {
  id: string;
  title: string;
  date: string;
  readTime: string;
  tags: string[];
  excerpt: string;
  content?: string;
}

export const notes: Note[] = [
  {
    id: 'rag-essence',
    title: 'RAG到底解决了什么问题？',
    date: '2025-11',
    readTime: '4分钟',
    tags: ['RAG', 'LLM'],
    excerpt: 'RAG并不是让模型本身变得更聪明，而是让模型能够在回答问题时访问外部知识，从而避免幻觉、提升专业领域的回答准确率。',
  },
  {
    id: 'agent-vs-workflow',
    title: 'AI Agent和Workflow有什么区别？',
    date: '2025-11',
    readTime: '5分钟',
    tags: ['Agent', 'Workflow', 'Architecture'],
    excerpt: 'Workflow是预定义的固定流程，Agent是模型自主决定下一步动作。两者各有适用场景，关键看任务是否可预先拆解。',
  },
  {
    id: 'dify-vs-n8n',
    title: 'Dify和n8n分别适合解决什么问题？',
    date: '2025-10',
    readTime: '6分钟',
    tags: ['Dify', 'n8n', 'Automation'],
    excerpt: 'Dify擅长构建AI应用与Agent，n8n擅长系统集成与流程编排。两者结合可以覆盖从AI能力到业务流程的完整链路。',
  },
  {
    id: 'enterprise-ai-employee',
    title: '企业为什么需要AI数字员工？',
    date: '2025-10',
    readTime: '5分钟',
    tags: ['Enterprise', 'AI', 'Product'],
    excerpt: 'AI数字员工不是替代人，而是替代重复性、规则性的脑力劳动，让员工可以专注于更高价值的判断与决策。',
  },
  {
    id: 'ai-engineer-skills',
    title: 'AI应用工程师应该掌握哪些能力？',
    date: '2025-09',
    readTime: '7分钟',
    tags: ['Career', 'AI', 'Engineering'],
    excerpt: '不只是会用AI API，还需要理解RAG、Agent架构、Prompt工程、业务建模，以及把AI能力封装成产品的工程能力。',
  },
];
