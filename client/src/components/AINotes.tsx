import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowUpRight } from 'lucide-react';
import SectionHeading from './common/SectionHeading';
import { notes as defaultNotes } from '../data/notes';
import api from '../utils/api';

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

const AINotes = () => {
  const [notes, setNotes] = useState<Note[]>(defaultNotes);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get('/notes');
        if (res.data?.length) setNotes(res.data);
      } catch {
        // 使用本地默认数据
      }
    };
    fetchNotes();
  }, []);

  return (
    <section id="ai-notes" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeading
          englishLabel="AI Notes"
          title="AI技术"
          highlight="思考"
          subtitle="记录我在AI应用开发过程中的学习与思考。"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {notes.map((note, index) => (
            <motion.article
              key={note._id || note.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="group glass rounded-2xl p-5 border border-white/10 hover:border-neon-blue/30 hover:shadow-[0_0_30px_rgba(0,212,255,0.08)] transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="flex items-center justify-between mb-3 text-xs text-gray-500">
                <span className="font-mono">{note.date}</span>
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {note.readTime}
                </span>
              </div>

              <h3 className="text-white font-semibold text-base mb-3 leading-snug group-hover:text-neon-blue transition-colors">
                {note.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1 line-clamp-4">
                {note.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {note.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs rounded bg-white/5 border border-white/10 text-gray-500 font-mono"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <ArrowUpRight
                  size={14}
                  className="text-gray-600 group-hover:text-neon-blue group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AINotes;
