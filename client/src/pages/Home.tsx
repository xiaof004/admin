import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Github, Linkedin, ChevronDown, Sparkles, Code2, Brain, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';
import HeroScene from '../components/HeroScene';
import ProjectCard from '../components/ProjectCard';
import SkillsSphere from '../components/SkillsSphere';
import { Project, Profile } from '../types';
import api from '../utils/api';

const defaultProjects: Project[] = [
  {
    _id: '1',
    title: '智慧医院AI数字员工平台',
    type: '企业AI应用',
    description: '基于RAG架构的医院智能知识助手，帮助工作人员快速查询业务知识。',
    fullDescription: '专为医疗行业打造的AI数字员工平台，集成RAG检索增强生成技术，支持医院内部知识库的智能问答、业务流程指导、政策法规查询等功能。通过私有化部署确保数据安全，大幅提升医护人员工作效率。',
    technologies: ['React', 'Node.js', 'Python', 'RAG', 'LLM', 'PostgreSQL'],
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
    status: 'development',
    featured: true,
    order: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const defaultProfile: Profile = {
  _id: '1',
  name: '小风',
  title: 'AI Application Developer',
  titles: ['AI Application Developer', 'AI Agent Builder', 'Full Stack Developer'],
  bio: '专注AI应用开发、企业自动化流程设计、RAG知识库系统、智能Agent开发。致力于用AI技术为企业创造实际价值，将复杂的技术转化为简单易用的产品。',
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
    visits: 1234,
    skills: 9,
  },
};

const Home = () => {
  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [profile, setProfile] = useState<Profile>(defaultProfile);
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const currentTitle = profile.titles[titleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentTitle.substring(0, displayText.length + 1));
        if (displayText === currentTitle) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentTitle.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % profile.titles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex, profile.titles]);

  // Fetch data from API (fallback to defaults)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, profileRes] = await Promise.all([
          api.get('/projects'),
          api.get('/profile'),
        ]);
        if (projectsRes.data?.length) setProjects(projectsRes.data);
        if (profileRes.data) setProfile(profileRes.data);
      } catch {
        // Use defaults
      }
    };
    fetchData();
  }, []);

  return (
    <div className="relative min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="z-10"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
              >
                <Sparkles className="w-4 h-4 text-neon-blue" />
                <span className="text-sm text-gray-300">AI Application Developer</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-5xl md:text-7xl font-bold mb-4"
              >
                你好，我是<br />
                <span className="gradient-text">{profile.name}</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="h-12 mb-6"
              >
                <span className="text-2xl md:text-3xl text-gray-300 font-mono">
                  {displayText}
                  <span className="animate-pulse text-neon-blue">|</span>
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="text-gray-400 text-lg mb-8 max-w-lg leading-relaxed whitespace-pre-line"
              >
                {profile.bio}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap gap-4 mb-8"
              >
                <a href="#projects" className="btn-primary inline-flex items-center gap-2">
                  查看作品
                  <ArrowRight size={20} />
                </a>
                <a href="#contact" className="btn-secondary inline-flex items-center gap-2">
                  <Mail size={20} />
                  联系我
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex gap-4"
              >
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full glass hover:bg-white/10 transition-all hover:scale-110"
                >
                  <Github size={24} />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full glass hover:bg-white/10 transition-all hover:scale-110"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href="mailto:hello@example.com"
                  className="p-3 rounded-full glass hover:bg-white/10 transition-all hover:scale-110"
                >
                  <Mail size={24} />
                </a>
              </motion.div>
            </motion.div>

            {/* Right - 3D Scene */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative h-[500px] lg:h-[600px] overflow-visible"
            >
              <HeroScene />
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-sm text-gray-500">向下滚动</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ChevronDown className="text-neon-blue" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features / Services */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              { icon: Brain, title: 'AI应用开发', desc: '基于LLM构建智能应用，RAG知识库、AI Agent' },
              { icon: Zap, title: '自动化流程', desc: '企业工作流自动化，n8n、Dify平台集成' },
              { icon: Code2, title: '全栈开发', desc: 'React、Node.js、Python端到端产品交付' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 hover:glow-blue transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center mb-4">
                  <item.icon className="text-neon-blue" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">
              精选<span className="gradient-text">作品</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              从企业级AI应用到个人工具，每一个项目都追求技术与产品的完美结合
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project._id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="section-title">
              技术<span className="gradient-text">技能</span>
            </h2>
            <p className="text-gray-400 text-lg">
              掌握AI时代的核心技术栈
            </p>
          </motion.div>

          <SkillsSphere skills={profile.skills.map(s => s.name)} />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
          >
            {/* Background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-neon-blue/20 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h2 className="section-title mb-4">
                让我们<span className="gradient-text">合作</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                无论您是需要企业AI解决方案，还是寻找优秀的技术合伙人，都欢迎与我联系
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="mailto:hello@example.com"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <Mail size={20} />
                  发送邮件
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-2"
                >
                  <Github size={20} />
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} 小风. Built with React + AI
          </p>
          <div className="flex gap-6">
            <a href="#home" className="text-gray-500 hover:text-white transition-colors text-sm">首页</a>
            <a href="#projects" className="text-gray-500 hover:text-white transition-colors text-sm">作品</a>
            <a href="#skills" className="text-gray-500 hover:text-white transition-colors text-sm">技能</a>
            <a href="/admin" className="text-gray-500 hover:text-neon-blue transition-colors text-sm">管理后台</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
