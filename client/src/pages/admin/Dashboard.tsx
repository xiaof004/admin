import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderKanban, Eye, Code2, TrendingUp } from 'lucide-react';
import api from '../../utils/api';
import { Project, Profile } from '../../types';

const Dashboard = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, profileRes] = await Promise.all([
          api.get('/projects'),
          api.get('/profile'),
        ]);
        setProjects(projectsRes.data || []);
        setProfile(profileRes.data);
      } catch {
        // Use default stats
      }
    };
    fetchData();
  }, []);

  const stats = [
    {
      label: '项目数量',
      value: projects.length || 3,
      icon: FolderKanban,
      color: 'from-neon-blue to-neon-purple',
      glow: 'glow-blue',
    },
    {
      label: '访问量',
      value: profile?.statistics?.visits || 1234,
      icon: Eye,
      color: 'from-neon-purple to-neon-pink',
      glow: 'glow-purple',
    },
    {
      label: '技能数量',
      value: profile?.skills?.length || 9,
      icon: Code2,
      color: 'from-neon-pink to-neon-green',
      glow: 'glow-pink',
    },
    {
      label: '本月增长',
      value: '+23%',
      icon: TrendingUp,
      color: 'from-neon-green to-neon-blue',
      glow: '',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">仪表盘</h1>
        <p className="text-gray-400">欢迎回来，管理您的个人作品集</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`glass rounded-2xl p-6 ${stat.glow}`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon size={24} />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{stat.value}</div>
            <div className="text-gray-400 text-sm">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Recent Projects */}
      <div className="glass rounded-2xl p-6">
        <h2 className="text-xl font-bold mb-6">最近项目</h2>
        <div className="space-y-4">
          {(projects.length ? projects : [
            { _id: '1', title: '智慧医院AI数字员工平台', type: '企业AI应用', status: 'active' },
            { _id: '2', title: '企业AI自动化员工平台', type: '企业AI自动化', status: 'active' },
            { _id: '3', title: 'AI求职助手', type: 'AI工具', status: 'development' },
          ]).slice(0, 5).map((project: any) => (
            <div
              key={project._id}
              className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
            >
              <div>
                <h3 className="font-semibold">{project.title}</h3>
                <p className="text-sm text-gray-400">{project.type}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs ${
                project.status === 'active' ? 'bg-green-500/20 text-green-400' :
                project.status === 'development' ? 'bg-blue-500/20 text-blue-400' :
                'bg-purple-500/20 text-purple-400'
              }`}>
                {project.status === 'active' ? '运行中' : project.status === 'development' ? '开发中' : '已完成'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
