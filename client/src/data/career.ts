// 我适合什么岗位 - 岗位能力匹配
export interface CareerRole {
  id: string;
  title: string;
  englishTitle: string;
  description: string;
  capabilities: string[];
  relatedProjects: string[];
  relatedTech: string[];
  accentColor: 'blue' | 'purple' | 'pink' | 'green';
}

export const careerRoles: CareerRole[] = [
  {
    id: 'ai-app-engineer',
    title: 'AI应用工程师',
    englishTitle: 'AI Application Engineer',
    description: '从0到1构建可落地的AI应用，覆盖RAG、Agent、对话产品全链路。',
    capabilities: ['RAG', 'Agent', 'LLM API', 'Python', 'React'],
    relatedProjects: ['智慧医院AI数字员工平台', 'AI个人作品网站'],
    relatedTech: ['RAG', 'Agent', 'Prompt Engineering', 'Vector DB'],
    accentColor: 'blue',
  },
  {
    id: 'ai-solutions-engineer',
    title: 'AI解决方案工程师',
    englishTitle: 'AI Solutions Engineer',
    description: '从企业业务出发，设计AI落地方案并推动落地交付。',
    capabilities: ['业务分析', 'AI方案设计', 'Agent', 'Automation', '项目管理'],
    relatedProjects: ['企业AI自动化员工平台', '智慧医院AI数字员工平台'],
    relatedTech: ['Solution Design', 'Workflow', 'n8n', 'Dify'],
    accentColor: 'purple',
  },
  {
    id: 'ai-automation-engineer',
    title: 'AI自动化工程师',
    englishTitle: 'AI Automation Engineer',
    description: '通过AI Agent与自动化工作流，替代企业重复性人工工作。',
    capabilities: ['n8n', 'Dify', 'API集成', 'Workflow', 'Python'],
    relatedProjects: ['企业AI自动化员工平台'],
    relatedTech: ['n8n', 'Dify', 'API', 'Automation'],
    accentColor: 'pink',
  },
  {
    id: 'fde',
    title: 'FDE',
    englishTitle: 'Forward Deployed Engineer',
    description: '深入客户现场，结合工程能力与业务理解，快速交付AI解决方案。',
    capabilities: ['全栈开发', '业务理解', 'AI集成', '客户沟通', '快速交付'],
    relatedProjects: ['智慧医院AI数字员工平台', '企业AI自动化员工平台', 'AI个人作品网站'],
    relatedTech: ['Full Stack', 'AI Integration', 'Python', 'Node.js'],
    accentColor: 'green',
  },
  {
    id: 'ai-agent-engineer',
    title: 'AI Agent工程师',
    englishTitle: 'AI Agent Engineer',
    description: '专注AI Agent能力构建，让AI能规划任务、调用工具、完成业务流程。',
    capabilities: ['Agent', 'LLM', '工具调用', '任务规划', 'Python'],
    relatedProjects: ['AI个人作品网站', '智慧医院AI数字员工平台'],
    relatedTech: ['Agent', 'Tool Use', 'Multi-Agent', 'LLM'],
    accentColor: 'blue',
  },
];
