// AI实验室 - 个人技术探索
export interface Lab {
  id: string;
  title: string;
  research: string;
  techTags: string[];
  status: 'ongoing' | 'exploring' | 'planning';
  summary: string;
  highlights: string[];
}

export const labs: Lab[] = [
  {
    id: 'rag-lab',
    title: 'RAG Retrieval Lab',
    research: '如何提高知识检索准确率',
    techTags: ['RAG', 'Embedding', 'Retrieval'],
    status: 'ongoing',
    summary: '探索不同分块策略、Embedding模型、Re-ranking方案对RAG检索质量的影响。',
    highlights: [
      '对比不同Chunk Size对检索召回率的影响',
      '测试Re-ranking模型在医疗语料上的表现',
      'Hybrid检索方案（向量+关键词）',
    ],
  },
  {
    id: 'dify-agent-lab',
    title: 'Dify Agent Lab',
    research: '如何利用Dify构建AI Agent和业务工作流',
    techTags: ['Dify', 'Agent', 'Workflow'],
    status: 'ongoing',
    summary: '基于Dify平台探索AI Agent的编排能力，构建可运行的业务工作流。',
    highlights: [
      'Dify Agent节点编排实践',
      '工作流与Agent的结合模式',
      'Dify + 外部API集成方案',
    ],
  },
  {
    id: 'n8n-automation-lab',
    title: 'n8n Automation Lab',
    research: '如何通过自动化工作流减少重复性工作',
    techTags: ['n8n', 'API', 'Automation'],
    status: 'ongoing',
    summary: '使用n8n编排企业自动化流程，连接多个业务系统与AI能力。',
    highlights: [
      '邮件自动处理工作流',
      '数据录入与同步自动化',
      'n8n + AI Agent集成',
    ],
  },
  {
    id: 'digital-twin-lab',
    title: 'AI Digital Twin',
    research: '如何让AI Agent代表个人回答项目和技术问题',
    techTags: ['LLM', 'Agent', 'Knowledge Base'],
    status: 'ongoing',
    summary: '构建个人AI数字分身，能基于个人知识库回答技术问题与项目细节。',
    highlights: [
      '个人知识库向量化',
      '数字分身人设与回答风格控制',
      '本作品网站的右下角AI Agent即为实验成果',
    ],
  },
];
