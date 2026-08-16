import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight, Github, ChevronDown, Sparkles, Code2, MessageCircle,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import HeroScene from '../components/HeroScene';
import ProjectCard from '../components/ProjectCard';
import SkillsMatrix from '../components/SkillsMatrix';
import AboutMe from '../components/AboutMe';
import WhatIBuild from '../components/WhatIBuild';
import ProjectArchitecture from '../components/ProjectArchitecture';
import DevelopmentJourney from '../components/DevelopmentJourney';
import AILab from '../components/AILab';
import CareerFit from '../components/CareerFit';
import AINotes from '../components/AINotes';
import ProjectHighlights from '../components/ProjectHighlights';
import EmailButton from '../components/common/EmailButton';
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
    imageUrl: '',
    githubUrl: 'https://github.com/xiaof004/smart-hospital-ai-platform',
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
    title: 'AI个人作品网站 / AI数字分身',
    type: 'AI应用',
    description: '你正在浏览的这个网站本身就是项目——右下角AI Agent由Dify驱动。',
    fullDescription: '一个AI开发者的个人作品官网，集成Dify驱动的AI数字分身，能代表开发者回答项目与技术问题。3D粒子核心、动态交互、完整信息架构，本身就是AI应用工程能力的展示。',
    technologies: ['React', 'TypeScript', 'Three.js', 'Dify', 'TailwindCSS'],
    status: 'active',
    featured: true,
    order: 3,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const defaultProfile: Profile = {
  _id: '1',
  name: 'XiaoFeng',
  title: 'AI Application Developer',
  titles: ['AI Application Developer', 'AI Agent Builder', 'AI Automation Engineer'],
  bio: '专注于将 AI、Agent、RAG 与自动化工作流转化为真正可以运行的产品。',
  skills: [
    { name: 'AI', level: 90, category: 'AI' },
    { name: 'Python', level: 85, category: 'Backend' },
    { name: 'React', level: 88, category: 'Frontend' },
    { name: 'RAG', level: 90, category: 'AI' },
    { name: 'Agent', level: 85, category: 'AI' },
    { name: 'Dify', level: 88, category: 'AI' },
    { name: 'n8n', level: 80, category: 'Automation' },
  ],
  statistics: {
    projects: 3,
    visits: 1234,
    skills: 9,
  },
};

const GITHUB_URL = 'https://github.com/xiaof004';

const Home = () => {
  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [profile, setProfile] = useState<Profile>(defaultProfile);
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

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
        // 使用默认数据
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
                专注于将 AI、Agent、RAG 与自动化工作流转化为真正可以运行的产品。
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap gap-3 mb-8"
              >
                <a href="#projects" className="btn-primary inline-flex items-center gap-2">
                  查看我的项目
                  <ArrowRight size={18} />
                </a>
                <a href="#what-i-build" className="btn-secondary inline-flex items-center gap-2">
                  了解我的能力
                </a>
                <a
                  href="#ai-agent"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg glass hover:bg-white/10 transition-all text-sm"
                  onClick={(e) => {
                    e.preventDefault();
                    window.dispatchEvent(new CustomEvent('open-ai-agent'));
                  }}
                >
                  <MessageCircle size={18} className="text-neon-blue" />
                  与AI Agent交流
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex gap-4"
              >
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full glass hover:bg-white/10 transition-all hover:scale-110"
                >
                  <Github size={22} />
                </a>
                <EmailButton className="p-3 rounded-full glass hover:bg-white/10 transition-all hover:scale-110" />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative h-[500px] lg:h-[600px] overflow-visible"
            >
              <HeroScene />
            </motion.div>
          </div>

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

      {/* About Me */}
      <AboutMe />

      {/* What I Build */}
      <WhatIBuild />

      {/* Project Highlights */}
      <ProjectHighlights />

      {/* Featured Projects */}
      <section id="projects" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="mb-3">
              <span className="text-xs font-mono tracking-widest text-neon-blue/70 uppercase">
                Featured Projects
              </span>
            </div>
            <h2 className="section-title">
              核心<span className="gradient-text">项目</span>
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

      {/* Project Architecture */}
      <ProjectArchitecture />

      {/* Development Journey */}
      <DevelopmentJourney />

      {/* Skills Matrix */}
      <SkillsMatrix />

      {/* AI Lab */}
      <AILab />

      {/* Career Fit */}
      <CareerFit />

      {/* AI Notes */}
      <AINotes />

      {/* Contact Section */}
      <section id="contact" className="py-20 relative">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-neon-blue/20 rounded-full blur-3xl" />
            <div className="relative z-10">
              <h2 className="section-title mb-4">
                让我们<span className="gradient-text">合作</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                无论您是需要企业AI解决方案，还是寻找优秀的技术合伙人，都欢迎与我联系
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <EmailButton variant="withText" />
                <a
                  href={GITHUB_URL}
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
            © {new Date().getFullYear()} XiaoFeng · AI Application Developer
          </p>
          <div className="flex gap-6">
            <a href="#home" className="text-gray-500 hover:text-white transition-colors text-sm">首页</a>
            <a href="#projects" className="text-gray-500 hover:text-white transition-colors text-sm">项目</a>
            <a href="#ai-lab" className="text-gray-500 hover:text-white transition-colors text-sm">实验室</a>
            <a href="#career-fit" className="text-gray-500 hover:text-white transition-colors text-sm">岗位匹配</a>
            <a href="#contact" className="text-gray-500 hover:text-white transition-colors text-sm">联系</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
