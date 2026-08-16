// 技能能力分类 - 替代原有百分比式展示
export interface SkillCategory {
  id: string;
  title: string;
  englishTitle: string;
  icon: 'brain' | 'code' | 'automation' | 'design';
  accentColor: 'blue' | 'purple' | 'pink' | 'green';
  skills: SkillItem[];
}

export interface SkillItem {
  name: string;
  description: string;
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai-engineering',
    title: 'AI Engineering',
    englishTitle: 'AI工程能力',
    icon: 'brain',
    accentColor: 'blue',
    skills: [
      { name: 'RAG', description: '检索增强生成，构建企业知识库问答' },
      { name: 'AI Agent', description: 'Agent任务规划与工具调用' },
      { name: 'LLM', description: '大模型API集成与调优' },
      { name: 'Prompt Engineering', description: '提示词工程与上下文设计' },
    ],
  },
  {
    id: 'development',
    title: 'Development',
    englishTitle: '开发能力',
    icon: 'code',
    accentColor: 'purple',
    skills: [
      { name: 'Python', description: 'AI后端与数据处理' },
      { name: 'React', description: '前端界面与交互' },
      { name: 'Node.js', description: '后端API与中间层' },
      { name: 'FastAPI', description: '高性能AI服务接口' },
    ],
  },
  {
    id: 'automation',
    title: 'Automation',
    englishTitle: '自动化能力',
    icon: 'automation',
    accentColor: 'pink',
    skills: [
      { name: 'Dify', description: 'AI应用与Agent可视化编排' },
      { name: 'n8n', description: '企业自动化工作流编排' },
      { name: 'API Integration', description: '系统集成与API对接' },
    ],
  },
  {
    id: 'product-design',
    title: 'Product & Design',
    englishTitle: '产品与设计',
    icon: 'design',
    accentColor: 'green',
    skills: [
      { name: 'UI/UX', description: '产品交互设计' },
      { name: 'Product Design', description: '从需求到产品的完整设计' },
    ],
  },
];
