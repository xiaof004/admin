import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, ChevronRight, Sparkles } from 'lucide-react';
import SectionHeading from './common/SectionHeading';
import { careerRoles } from '../data/career';

const accentMap = {
  blue: { ring: 'ring-neon-blue/40', bg: 'bg-neon-blue/10', text: 'text-neon-blue', border: 'border-neon-blue/40' },
  purple: { ring: 'ring-purple-400/40', bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-400/40' },
  pink: { ring: 'ring-pink-400/40', bg: 'bg-pink-500/10', text: 'text-pink-400', border: 'border-pink-400/40' },
  green: { ring: 'ring-emerald-400/40', bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-400/40' },
};

const CareerFit = () => {
  const [activeRole, setActiveRole] = useState(careerRoles[0].id);
  const current = careerRoles.find((r) => r.id === activeRole) || careerRoles[0];
  const accent = accentMap[current.accentColor];

  return (
    <section id="career-fit" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeading
          englishLabel="Career Fit"
          title="我适合什么"
          highlight="岗位？"
          subtitle="基于我的真实项目与技术能力，匹配合适的岗位方向。不伪造评价，只展示能力。"
        />

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Role list */}
            <div className="lg:col-span-2 space-y-3">
              {careerRoles.map((role) => {
                const isActive = activeRole === role.id;
                const roleAccent = accentMap[role.accentColor];
                return (
                  <motion.button
                    key={role.id}
                    onClick={() => setActiveRole(role.id)}
                    whileHover={{ x: 4 }}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                      isActive
                        ? `${roleAccent.bg} ${roleAccent.border}`
                        : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-lg ${
                            isActive ? roleAccent.bg : 'bg-white/5'
                          } ${isActive ? roleAccent.text : 'text-gray-500'}`}
                        >
                          <Briefcase size={18} strokeWidth={1.8} />
                        </div>
                        <div>
                          <div className="text-white font-medium text-sm">{role.title}</div>
                          <div className="text-xs text-gray-500 font-mono">{role.englishTitle}</div>
                        </div>
                      </div>
                      <ChevronRight
                        size={16}
                        className={isActive ? roleAccent.text : 'text-gray-600'}
                      />
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Detail panel */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className={`glass rounded-2xl p-8 h-full border ${accent.border}`}
                >
                  <div className="flex items-start gap-3 mb-5">
                    <div className={`p-3 rounded-xl ${accent.bg} ${accent.text}`}>
                      <Sparkles size={22} strokeWidth={1.8} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{current.title}</h3>
                      <div className={`text-sm font-mono ${accent.text}`}>{current.englishTitle}</div>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6">{current.description}</p>

                  {/* Capability match flow */}
                  <div className="mb-6">
                    <div className="text-xs text-gray-500 mb-3 uppercase tracking-wider">
                      匹配能力 → 对应项目 → 岗位
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {current.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className={`px-2.5 py-1 text-xs rounded-md ${accent.bg} ${accent.text} border ${accent.border}`}
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                    <div className="text-center text-gray-600 text-xs">↓</div>
                  </div>

                  {/* Related projects */}
                  <div className="mb-6">
                    <div className="text-xs text-gray-500 mb-3 uppercase tracking-wider">对应项目</div>
                    <div className="space-y-2">
                      {current.relatedProjects.map((proj) => (
                        <div
                          key={proj}
                          className="flex items-center gap-2 text-sm text-gray-300 p-2.5 rounded-lg bg-white/[0.02]"
                        >
                          <span className="text-neon-blue">◆</span>
                          {proj}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Related tech */}
                  <div>
                    <div className="text-xs text-gray-500 mb-3 uppercase tracking-wider">对应技术</div>
                    <div className="flex flex-wrap gap-2">
                      {current.relatedTech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-xs rounded bg-white/5 border border-white/10 text-gray-400 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerFit;
