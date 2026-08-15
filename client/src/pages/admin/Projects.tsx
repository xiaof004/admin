import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Upload, Save, Loader2 } from 'lucide-react';
import api from '../../utils/api';
import { Project } from '../../types';

const defaultProjects: Project[] = [
  {
    _id: '1',
    title: '智慧医院AI数字员工平台',
    type: '企业AI应用',
    description: '基于RAG架构的医院智能知识助手，帮助工作人员快速查询业务知识。',
    fullDescription: '专为医疗行业打造的AI数字员工平台',
    technologies: ['React', 'Node.js', 'Python', 'RAG', 'LLM'],
    status: 'active',
    featured: true,
    order: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const ProjectsAdmin = () => {
  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    type: '企业AI应用',
    description: '',
    fullDescription: '',
    technologies: '',
    githubUrl: '',
    demoUrl: '',
    status: 'development' as Project['status'],
    featured: false,
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await api.get('/projects');
      if (res.data?.length) setProjects(res.data);
    } catch {
      // Use defaults
    }
  };

  const openModal = (project?: Project) => {
    if (project) {
      setEditingProject(project);
      setFormData({
        title: project.title,
        type: project.type,
        description: project.description,
        fullDescription: project.fullDescription || '',
        technologies: project.technologies.join(', '),
        githubUrl: project.githubUrl || '',
        demoUrl: project.demoUrl || '',
        status: project.status,
        featured: project.featured,
      });
    } else {
      setEditingProject(null);
      setFormData({
        title: '',
        type: '企业AI应用',
        description: '',
        fullDescription: '',
        technologies: '',
        githubUrl: '',
        demoUrl: '',
        status: 'development',
        featured: false,
      });
    }
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const projectData = {
      ...formData,
      technologies: formData.technologies.split(',').map(t => t.trim()).filter(Boolean),
    };

    try {
      if (editingProject) {
        await api.put(`/projects/${editingProject._id}`, projectData);
      } else {
        await api.post('/projects', projectData);
      }
      await fetchProjects();
      setModalOpen(false);
    } catch (err) {
      console.error('Failed to save project');
      // For demo, update local state
      if (editingProject) {
        setProjects(projects.map(p =>
          p._id === editingProject._id
            ? { ...p, ...projectData, updatedAt: new Date().toISOString() }
            : p
        ));
      } else {
        const newProject: Project = {
          _id: Date.now().toString(),
          ...projectData,
          technologies: projectData.technologies,
          order: projects.length + 1,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        setProjects([...projects, newProject]);
      }
      setModalOpen(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个项目吗？')) return;
    try {
      await api.delete(`/projects/${id}`);
      setProjects(projects.filter(p => p._id !== id));
    } catch {
      // For demo, remove locally
      setProjects(projects.filter(p => p._id !== id));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">项目管理</h1>
          <p className="text-gray-400">添加、编辑或删除您的项目作品</p>
        </div>
        <button
          onClick={() => openModal()}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} />
          新增项目
        </button>
      </div>

      {/* Projects List */}
      <div className="glass rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left p-4 text-gray-400 font-medium">项目名称</th>
              <th className="text-left p-4 text-gray-400 font-medium hidden md:table-cell">类型</th>
              <th className="text-left p-4 text-gray-400 font-medium hidden lg:table-cell">技术栈</th>
              <th className="text-left p-4 text-gray-400 font-medium">状态</th>
              <th className="text-right p-4 text-gray-400 font-medium">操作</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project._id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-4">
                  <div className="font-semibold">{project.title}</div>
                  <div className="text-sm text-gray-400 truncate max-w-xs">{project.description}</div>
                </td>
                <td className="p-4 text-gray-300 hidden md:table-cell">{project.type}</td>
                <td className="p-4 hidden lg:table-cell">
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map(tech => (
                      <span key={tech} className="tech-tag text-xs">{tech}</span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="text-xs text-gray-500">+{project.technologies.length - 3}</span>
                    )}
                  </div>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    project.status === 'active' ? 'bg-green-500/20 text-green-400' :
                    project.status === 'development' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-purple-500/20 text-purple-400'
                  }`}>
                    {project.status === 'active' ? '运行中' : project.status === 'development' ? '开发中' : '已完成'}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => openModal(project)}
                    className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-neon-blue transition-colors mr-2"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(project._id)}
                    className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-dark rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-auto"
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between sticky top-0 bg-dark-800/90 backdrop-blur">
                <h2 className="text-xl font-bold">
                  {editingProject ? '编辑项目' : '新增项目'}
                </h2>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">项目名称 *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">项目类型</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50"
                    >
                      <option value="企业AI应用">企业AI应用</option>
                      <option value="企业AI自动化">企业AI自动化</option>
                      <option value="AI工具">AI工具</option>
                      <option value="Web应用">Web应用</option>
                      <option value="其他">其他</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">简短描述 *</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50 h-20 resize-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">详细介绍</label>
                  <textarea
                    value={formData.fullDescription}
                    onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50 h-32 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">技术栈（用逗号分隔）</label>
                  <input
                    type="text"
                    value={formData.technologies}
                    onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50"
                    placeholder="React, Node.js, Python"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">GitHub地址</label>
                    <input
                      type="url"
                      value={formData.githubUrl}
                      onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50"
                      placeholder="https://github.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">演示地址</label>
                    <input
                      type="url"
                      value={formData.demoUrl}
                      onChange={(e) => setFormData({ ...formData, demoUrl: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50"
                      placeholder="https://..."
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">状态</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as Project['status'] })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50"
                    >
                      <option value="development">开发中</option>
                      <option value="active">运行中</option>
                      <option value="completed">已完成</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.featured}
                        onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                        className="w-5 h-5 rounded border-white/20 bg-white/5 text-neon-blue focus:ring-neon-blue"
                      />
                      <span className="text-gray-300">推荐项目</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">项目封面</label>
                  <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-neon-blue/50 transition-colors cursor-pointer">
                    <Upload className="mx-auto mb-2 text-gray-400" size={32} />
                    <p className="text-gray-400">点击或拖拽上传图片</p>
                    <p className="text-gray-500 text-sm mt-1">推荐尺寸: 1200x600</p>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="flex-1 btn-secondary"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 btn-primary flex items-center justify-center gap-2"
                  >
                    {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                    {editingProject ? '保存修改' : '创建项目'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectsAdmin;
