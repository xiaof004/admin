import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Save, Loader2, Clock, Tag } from 'lucide-react';
import api from '../../utils/api';
import { notes as defaultNotes } from '../../data/notes';

interface Note {
  _id: string;
  id?: string;
  title: string;
  date: string;
  readTime: string;
  tags: string[];
  excerpt: string;
  content?: string;
}

const NotesAdmin = () => {
  const [notes, setNotes] = useState<Note[]>(defaultNotes);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    readTime: '5分钟',
    tags: '',
    excerpt: '',
    content: '',
  });

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await api.get('/notes');
      if (res.data?.length) setNotes(res.data);
    } catch {
      // 使用本地默认数据
    }
  };

  const openModal = (note?: Note) => {
    if (note) {
      setEditingNote(note);
      setFormData({
        title: note.title,
        date: note.date,
        readTime: note.readTime,
        tags: note.tags.join(', '),
        excerpt: note.excerpt,
        content: note.content || '',
      });
    } else {
      setEditingNote(null);
      setFormData({
        title: '',
        date: new Date().toISOString().slice(0, 7),
        readTime: '5分钟',
        tags: '',
        excerpt: '',
        content: '',
      });
    }
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const noteData = {
      ...formData,
      tags: formData.tags.split(',').map((t) => t.trim()).filter(Boolean),
    };

    try {
      if (editingNote) {
        await api.put(`/notes/${editingNote._id || editingNote.id}`, noteData);
      } else {
        await api.post('/notes', noteData);
      }
      await fetchNotes();
      setModalOpen(false);
    } catch {
      // 本地兜底
      if (editingNote) {
        setNotes(
          notes.map((n) =>
            (n._id || n.id) === (editingNote._id || editingNote.id)
              ? { ...n, ...noteData }
              : n
          )
        );
      } else {
        const newNote: Note = {
          _id: Date.now().toString(),
          ...noteData,
        };
        setNotes([newNote, ...notes]);
      }
      setModalOpen(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这篇文章吗？')) return;
    try {
      await api.delete(`/notes/${id}`);
      setNotes(notes.filter((n) => (n._id || n.id) !== id));
    } catch {
      setNotes(notes.filter((n) => (n._id || n.id) !== id));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">文章管理</h1>
          <p className="text-gray-400">管理AI技术思考与文章内容</p>
        </div>
        <button onClick={() => openModal()} className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          新增文章
        </button>
      </div>

      {/* Notes List */}
      <div className="glass rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left p-4 text-gray-400 font-medium">标题</th>
              <th className="text-left p-4 text-gray-400 font-medium hidden md:table-cell">日期</th>
              <th className="text-left p-4 text-gray-400 font-medium hidden lg:table-cell">标签</th>
              <th className="text-left p-4 text-gray-400 font-medium hidden md:table-cell">阅读时间</th>
              <th className="text-right p-4 text-gray-400 font-medium">操作</th>
            </tr>
          </thead>
          <tbody>
            {notes.map((note) => (
              <tr key={note._id || note.id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-4">
                  <div className="font-semibold">{note.title}</div>
                  <div className="text-sm text-gray-400 truncate max-w-xs">{note.excerpt}</div>
                </td>
                <td className="p-4 text-gray-300 hidden md:table-cell font-mono text-sm">{note.date}</td>
                <td className="p-4 hidden lg:table-cell">
                  <div className="flex flex-wrap gap-1">
                    {note.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="tech-tag text-xs">#{tag}</span>
                    ))}
                  </div>
                </td>
                <td className="p-4 text-gray-300 hidden md:table-cell text-sm">{note.readTime}</td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => openModal(note)}
                    className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-neon-blue transition-colors mr-2"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(note._id || note.id || '')}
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
              <div className="p-6 border-b border-white/10 flex items-center justify-between sticky top-0 bg-dark-800/90 backdrop-blur z-10">
                <h2 className="text-xl font-bold">{editingNote ? '编辑文章' : '新增文章'}</h2>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">文章标题 *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50"
                    placeholder="例如：RAG到底解决了什么问题？"
                    required
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">日期</label>
                    <input
                      type="text"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50 font-mono text-sm"
                      placeholder="2025-11"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">阅读时间</label>
                    <input
                      type="text"
                      value={formData.readTime}
                      onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50"
                      placeholder="5分钟"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">标签（逗号分隔）</label>
                    <input
                      type="text"
                      value={formData.tags}
                      onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50"
                      placeholder="RAG, LLM"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">摘要 *</label>
                  <textarea
                    value={formData.excerpt}
                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50 h-24 resize-none"
                    placeholder="文章摘要，展示在卡片上"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">正文内容</label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-neon-blue/50 h-48 resize-none font-mono text-sm"
                    placeholder="支持纯文本内容"
                  />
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
                    {editingNote ? '保存修改' : '创建文章'}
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

export default NotesAdmin;
