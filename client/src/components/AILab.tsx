import { motion } from 'framer-motion';
import { FlaskConical, ArrowUpRight, Beaker } from 'lucide-react';
import SectionHeading from './common/SectionHeading';
import { labs } from '../data/labs';

const statusMap = {
  ongoing: { label: '进行中', color: 'bg-neon-blue/15 text-neon-blue border-neon-blue/30' },
  exploring: { label: '探索中', color: 'bg-purple-500/15 text-purple-300 border-purple-400/30' },
  planning: { label: '规划中', color: 'bg-amber-500/15 text-amber-300 border-amber-400/30' },
};

const accentMap = {
  blue: 'hover:border-neon-blue/40 hover:shadow-[0_0_30px_rgba(0,212,255,0.1)]',
  purple: 'hover:border-purple-400/40 hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]',
  pink: 'hover:border-pink-400/40 hover:shadow-[0_0_30px_rgba(236,72,153,0.1)]',
  green: 'hover:border-emerald-400/40 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]',
};

const colors = ['blue', 'purple', 'pink', 'green'] as const;

const AILab = () => {
  return (
    <section id="ai-lab" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeading
          englishLabel="AI Lab"
          title="AI"
          highlight="实验室"
          subtitle="探索AI技术的个人实验场，不一定都是正式项目，但都是真实研究。"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {labs.map((lab, index) => {
            const accent = accentMap[colors[index % colors.length]];
            const status = statusMap[lab.status];
            return (
              <motion.div
                key={lab.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className={`group glass rounded-2xl p-6 border border-white/10 ${accent} transition-all duration-300 cursor-pointer`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-white/5 text-neon-blue">
                      <FlaskConical size={20} strokeWidth={1.8} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{lab.title}</h3>
                      <div className="text-xs text-gray-500 font-mono">LAB-{String(index + 1).padStart(2, '0')}</div>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 text-xs rounded-md border ${status.color}`}>
                    {status.label}
                  </span>
                </div>

                <div className="text-neon-blue/80 text-sm mb-2 font-medium">
                  研究：{lab.research}
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{lab.summary}</p>

                <div className="space-y-1.5 mb-5">
                  {lab.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-gray-500">
                      <Beaker size={12} className="text-gray-600 mt-0.5 flex-shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {lab.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs rounded bg-white/5 border border-white/10 text-gray-400 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AILab;
