class MemoryStore {
  constructor() {
    this.projects = [
      {
        _id: '1',
        title: '智慧医院AI数字员工平台',
        type: '企业AI应用',
        description: '基于RAG架构的医院智能知识助手，帮助工作人员快速查询业务知识。',
        fullDescription: '专为医疗行业打造的AI数字员工平台，集成RAG检索增强生成技术，支持医院内部知识库的智能问答、业务流程指导、政策法规查询等功能。通过私有化部署确保数据安全，大幅提升医护人员工作效率。',
        technologies: ['React', 'Node.js', 'Python', 'RAG', 'LLM', 'PostgreSQL'],
        imageUrl: '',
        githubUrl: '',
        demoUrl: '',
        status: 'active',
        featured: true,
        order: 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        _id: '2',
        title: '企业AI自动化员工平台',
        type: '企业AI自动化',
        description: '利用AI Agent和自动化工作流，帮助企业完成重复业务自动化。',
        fullDescription: '一站式企业级AI自动化平台，整合n8n工作流引擎与Dify AI应用开发平台，支持可视化编排自动化流程。可处理邮件自动回复、数据录入、报表生成、客户服务等多种重复性工作，为企业节省80%以上人力成本。',
        technologies: ['n8n', 'Dify', 'Python', 'AI Agent', 'Node.js', 'Docker'],
        imageUrl: '',
        githubUrl: '',
        demoUrl: '',
        status: 'active',
        featured: true,
        order: 2,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        _id: '3',
        title: 'AI求职助手',
        type: 'AI工具',
        description: '智能分析岗位需求，辅助简历优化。',
        fullDescription: '基于大语言模型的智能求职辅助工具，能够自动解析岗位JD，提取关键技能要求，针对性优化简历内容。提供面试模拟、薪资谈判建议、职业发展规划等功能，帮助求职者提升面试成功率。',
        technologies: ['React', 'TypeScript', 'Python', 'LLM', 'TailwindCSS'],
        imageUrl: '',
        githubUrl: '',
        demoUrl: '',
        status: 'development',
        featured: true,
        order: 3,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    this.profile = {
      _id: '1',
      name: '小风',
      title: 'AI Application Developer',
      titles: ['AI Application Developer', 'AI Agent Builder', 'Full Stack Developer'],
      bio: '专注AI应用开发、企业自动化流程设计、RAG知识库系统、智能Agent开发。\n致力于用AI技术为企业创造实际价值，将复杂的技术转化为简单易用的产品。',
      avatar: '',
      email: 'hello@example.com',
      github: 'https://github.com',
      linkedin: '',
      twitter: '',
      skills: [
        { name: 'AI', level: 90, category: 'AI' },
        { name: 'Python', level: 85, category: 'Backend' },
        { name: 'React', level: 88, category: 'Frontend' },
        { name: 'Node.js', level: 82, category: 'Backend' },
        { name: 'RAG', level: 90, category: 'AI' },
        { name: 'Agent', level: 85, category: 'AI' },
        { name: 'Dify', level: 88, category: 'AI' },
        { name: 'n8n', level: 80, category: 'Automation' },
        { name: 'Docker', level: 75, category: 'DevOps' },
      ],
      statistics: {
        projects: 3,
        visits: 0,
        skills: 9,
      },
    };

    this.users = [
      {
        _id: '1',
        username: process.env.ADMIN_USERNAME || 'admin',
        password: process.env.ADMIN_PASSWORD || 'admin123',
      },
    ];
  }

  getProjects() {
    return this.projects.sort(function(a, b) {
      return a.order - b.order;
    });
  }

  getProjectById(id) {
    return this.projects.find(function(p) {
      return p._id === id;
    });
  }

  createProject(data) {
    const newProject = {
      _id: Date.now().toString(),
      ...data,
      order: this.projects.length + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.projects.push(newProject);
    this.profile.statistics.projects = this.projects.length;
    return newProject;
  }

  updateProject(id, data) {
    const index = this.projects.findIndex(function(p) {
      return p._id === id;
    });
    if (index === -1) return null;
    this.projects[index] = {
      ...this.projects[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    return this.projects[index];
  }

  deleteProject(id) {
    const index = this.projects.findIndex(function(p) {
      return p._id === id;
    });
    if (index === -1) return false;
    this.projects.splice(index, 1);
    this.profile.statistics.projects = this.projects.length;
    return true;
  }

  getProfile() {
    this.profile.statistics.skills = this.profile.skills.length;
    this.profile.statistics.projects = this.projects.length;
    return this.profile;
  }

  updateProfile(data) {
    this.profile = { ...this.profile, ...data, _id: '1' };
    this.profile.statistics.skills = this.profile.skills.length;
    return this.profile;
  }

  findByUsername(username) {
    return this.users.find(function(u) {
      return u.username === username;
    });
  }

  incrementVisits() {
    this.profile.statistics.visits += 1;
    return this.profile.statistics.visits;
  }

  getVisits() {
    return this.profile.statistics.visits;
  }
}

export const memoryStore = new MemoryStore();
