import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Save, User, Mail, Github, Linkedin, Upload, Loader2, Plus, X } from 'lucide-react';
import api from '../../utils/api';
import { Profile, Skill } from '../../types';

const defaultProfile: Profile = {
  _id: '1',
  name: '小风',
  title: 'AI Application Developer',
  titles: ['AI Application Developer', 'AI Agent Builder', 'Full Stack Developer'],
  bio: '专注AI应用开发、企业自动化流程设计、RAG知识库系统、智能Agent开发。',
  email: 'hello@example.com',
  github: 'https://github.com',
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

const ProfileAdmin = () => {
  const [profile, setProfile] = useState<Profile>(defaultProfile);
  const [loading, setLoading] = useState(false);
  const [newSkill, setNewSkill] = useState({ name: '', level: 80, category: 'AI' });
  const [titles, setTitles] = useState(profile.titles.join(', '));

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/profile');
      if (res.data) {
        setProfile(res.data);
        setTitles(res.data.titles?.join(', ') || '');
      }
    } catch {
      // Use default
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const profileData = {
      ...profile,
      titles: titles.split(',').map(t => t.trim()).filter(Boolean),
    };

    try {
      await api.put('/profile', profileData);
      // Show success
    } catch {
      // Update locally for demo
      setProfile(profileData);
    } finally {
      setLoading(false);
    }
  };

  const addSkill = () => {
    if (!newSkill.name) return;
    setProfile({
      ...profile,
      skills: [...profile.skills, { ...newSkill }],
    });
    setNewSkill({ name: '', level: 80, category: 'AI' });
  };

  const removeSkill = (index: number) => {
    setProfile({
      ...profile,
      skills: profile.skills.filter((_, i) => i !== index),
    });
  };

  const updateSkill = (index: number, field: keyof Skill, value: any) => {
    const newSkills = [...profile.skills];
    newSkills[index] = { ...newSkills[index], [field]: value };
    setProfile({ ...profile, skills: newSkills });
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">个人信息</h1>
        <p className="text-gray-400">管理您的个人资料和展示信息</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <User size={20} className="text-neon-blue" />
            基本信息
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-400 mb-2">姓名/昵称</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">主标题</label>
              <input
                type="text"
                value={profile.title}
                onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50"
              />
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm text-gray-400 mb-2">轮播标题（用逗号分隔）</label>
            <input
              type="text"
              value={titles}
              onChange={(e) => setTitles(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50"
              placeholder="AI Application Developer, AI Agent Builder"
            />
          </div>

          <div className="mt-6">
            <label className="block text-sm text-gray-400 mb-2">个人简介</label>
            <textarea
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50 h-32 resize-none"
            />
          </div>

          <div className="mt-6">
            <label className="block text-sm text-gray-400 mb-2">头像</label>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center text-3xl font-bold">
                {profile.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="border-2 border-dashed border-white/20 rounded-xl p-6 text-center hover:border-neon-blue/50 transition-colors cursor-pointer">
                  <Upload className="mx-auto mb-2 text-gray-400" size={24} />
                  <p className="text-gray-400 text-sm">点击上传头像</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Mail size={20} className="text-neon-blue" />
            联系方式
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-400 mb-2">邮箱</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  type="email"
                  value={profile.email || ''}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-neon-blue/50"
                  placeholder="hello@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">GitHub</label>
              <div className="relative">
                <Github className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  type="url"
                  value={profile.github || ''}
                  onChange={(e) => setProfile({ ...profile, github: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-neon-blue/50"
                  placeholder="https://github.com"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            技术技能
          </h2>

          {/* Add new skill */}
          <div className="flex flex-wrap gap-4 mb-6 p-4 bg-white/5 rounded-xl">
            <input
              type="text"
              value={newSkill.name}
              onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
              placeholder="技能名称"
              className="flex-1 min-w-[120px] bg-white/5 border border-white/10 rounded-lg py-2 px-3 focus:outline-none focus:border-neon-blue/50 text-sm"
            />
            <select
              value={newSkill.category}
              onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
              className="bg-white/5 border border-white/10 rounded-lg py-2 px-3 focus:outline-none focus:border-neon-blue/50 text-sm"
            >
              <option value="AI">AI</option>
              <option value="Frontend">前端</option>
              <option value="Backend">后端</option>
              <option value="DevOps">DevOps</option>
              <option value="Automation">自动化</option>
              <option value="Other">其他</option>
            </select>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="100"
                value={newSkill.level}
                onChange={(e) => setNewSkill({ ...newSkill, level: parseInt(e.target.value) })}
                className="w-24"
              />
              <span className="text-sm text-gray-400 w-10">{newSkill.level}%</span>
            </div>
            <button
              type="button"
              onClick={addSkill}
              className="px-4 py-2 bg-neon-blue/20 text-neon-blue rounded-lg hover:bg-neon-blue/30 transition-colors flex items-center gap-1 text-sm"
            >
              <Plus size={16} />
              添加
            </button>
          </div>

          {/* Skills list */}
          <div className="space-y-4">
            {profile.skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-4 p-4 bg-white/5 rounded-xl"
              >
                <input
                  type="text"
                  value={skill.name}
                  onChange={(e) => updateSkill(index, 'name', e.target.value)}
                  className="w-32 bg-transparent border-b border-white/20 focus:border-neon-blue/50 outline-none py-1"
                />
                <select
                  value={skill.category}
                  onChange={(e) => updateSkill(index, 'category', e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-lg py-1 px-2 focus:outline-none text-sm"
                >
                  <option value="AI">AI</option>
                  <option value="Frontend">前端</option>
                  <option value="Backend">后端</option>
                  <option value="DevOps">DevOps</option>
                  <option value="Automation">自动化</option>
                  <option value="Other">其他</option>
                </select>
                <div className="flex-1">
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-neon-blue to-neon-purple rounded-full transition-all"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={skill.level}
                  onChange={(e) => updateSkill(index, 'level', parseInt(e.target.value))}
                  className="w-16 bg-white/5 border border-white/10 rounded-lg py-1 px-2 text-center text-sm"
                />
                <button
                  type="button"
                  onClick={() => removeSkill(index)}
                  className="p-2 rounded-lg hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-colors"
                >
                  <X size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="btn-primary flex items-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
            保存修改
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileAdmin;
