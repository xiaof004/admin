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
        githubUrl: 'https://github.com/xiaof004/smart-hospital-ai-platform',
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
        title: 'AI个人作品网站 / AI数字分身',
        type: 'AI应用',
        description: '你正在浏览的这个网站本身就是项目——右下角AI Agent由Dify驱动。',
        fullDescription: '一个AI开发者的个人作品官网，集成Dify驱动的AI数字分身，能代表开发者回答项目与技术问题。3D粒子核心、动态交互、完整信息架构，本身就是AI应用工程能力的展示。',
        technologies: ['React', 'TypeScript', 'Three.js', 'Dify', 'TailwindCSS'],
        imageUrl: '',
        githubUrl: 'https://github.com/xiaof004',
        demoUrl: '',
        status: 'active',
        featured: true,
        order: 3,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    this.profile = {
      _id: '1',
      name: 'XiaoFeng',
      title: 'AI Application Developer',
      titles: ['AI Application Developer', 'AI Agent Builder', 'AI Automation Engineer'],
      bio: '专注于将 AI、Agent、RAG 与自动化工作流转化为真正可以运行的产品。',
      avatar: '',
      email: 'xiaof004@gmail.com',
      github: 'https://github.com/xiaof004',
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

    this.notes = [
      {
        _id: '1',
        title: 'RAG到底解决了什么问题？',
        date: '2025-11',
        readTime: '4分钟',
        tags: ['RAG', 'LLM'],
        excerpt: 'RAG并不是让模型本身变得更聪明，而是让模型能够在回答问题时访问外部知识，从而避免幻觉、提升专业领域的回答准确率。',
        content: '',
      },
      {
        _id: '2',
        title: 'AI Agent和Workflow有什么区别？',
        date: '2025-11',
        readTime: '5分钟',
        tags: ['Agent', 'Workflow', 'Architecture'],
        excerpt: 'Workflow是预定义的固定流程，Agent是模型自主决定下一步动作。两者各有适用场景，关键看任务是否可预先拆解。',
        content: '',
      },
      {
        _id: '3',
        title: 'Dify和n8n分别适合解决什么问题？',
        date: '2025-10',
        readTime: '6分钟',
        tags: ['Dify', 'n8n', 'Automation'],
        excerpt: 'Dify擅长构建AI应用与Agent，n8n擅长系统集成与流程编排。两者结合可以覆盖从AI能力到业务流程的完整链路。',
        content: '',
      },
      {
        _id: '4',
        title: '企业为什么需要AI数字员工？',
        date: '2025-10',
        readTime: '5分钟',
        tags: ['Enterprise', 'AI', 'Product'],
        excerpt: 'AI数字员工不是替代人，而是替代重复性、规则性的脑力劳动，让员工可以专注于更高价值的判断与决策。',
        content: '',
      },
      {
        _id: '5',
        title: 'AI应用工程师应该掌握哪些能力？',
        date: '2025-09',
        readTime: '7分钟',
        tags: ['Career', 'AI', 'Engineering'],
        excerpt: '不只是会用AI API，还需要理解RAG、Agent架构、Prompt工程、业务建模，以及把AI能力封装成产品的工程能力。',
        content: '',
      },
    ];
  }

  getNotes() {
    return this.notes;
  }

  getNoteById(id) {
    return this.notes.find(function(n) {
      return n._id === id;
    });
  }

  createNote(data) {
    const newNote = {
      _id: Date.now().toString(),
      ...data,
    };
    this.notes.unshift(newNote);
    return newNote;
  }

  updateNote(id, data) {
    const index = this.notes.findIndex(function(n) {
      return n._id === id;
    });
    if (index === -1) return null;
    this.notes[index] = { ...this.notes[index], ...data };
    return this.notes[index];
  }

  deleteNote(id) {
    const index = this.notes.findIndex(function(n) {
      return n._id === id;
    });
    if (index === -1) return false;
    this.notes.splice(index, 1);
    return true;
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
