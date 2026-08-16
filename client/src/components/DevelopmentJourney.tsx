import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, CheckCircle, GitBranch, Lightbulb } from 'lucide-react';
import SectionHeading from './common/SectionHeading';
import { journeyVersions } from '../data/journey';

const DevelopmentJourney = () => {
  const [activeVersion, setActiveVersion] = useState(0);
  const current = journeyVersions[activeVersion];
  const isFuture = current.status === 'future';

  return (
    <section id="journey" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeading
          englishLabel="Development Journey"
          title="项目"
          highlight="成长记录"
          subtitle="持续迭代而非一次性交付，以智慧医院AI数字员工平台为例。"
        />

        <div className="max-w-6xl mx-auto">
          {/* Timeline */}
          <div className="relative mb-12">
            {/* Horizontal line */}
            <div className="absolute top-6 left-0 right-0 h-px bg-gradient-to-r from-neon-blue/20 via-purple-500/30 to-neon-blue/20" />

            <div className="flex justify-between gap-2 overflow-x-auto pb-4">
              {journeyVersions.map((version, index) => {
                const isActive = activeVersion === index;
                const future = version.status === 'future';
                return (
                  <button
                    key={version.version}
                    onClick={() => setActiveVersion(index)}
                    className="flex-shrink-0 flex flex-col items-center gap-3 group min-w-[120px]"
                  >
                    <div
                      className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? future
                            ? 'bg-purple-500/20 ring-2 ring-purple-400'
                            : 'bg-neon-blue/20 ring-2 ring-neon-blue'
                          : 'bg-white/5 ring-1 ring-white/10 group-hover:ring-white/30'
                      }`}
                    >
                      {future ? (
                        <Rocket size={18} className="text-purple-400" />
                      ) : (
                        <CheckCircle
                          size={18}
                          className={isActive ? 'text-neon-blue' : 'text-gray-500'}
                        />
                      )}
                      {isActive && (
                        <motion.div
                          layoutId="timeline-active"
                          className="absolute inset-0 rounded-full ring-2 ring-neon-blue/50"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}
                    </div>
                    <div className="text-center">
                      <div
                        className={`text-sm font-mono font-semibold ${
                          isActive ? 'text-white' : future ? 'text-purple-400/70' : 'text-gray-500'
                        }`}
                      >
                        {version.version}
                      </div>
                      <div className="text-xs text-gray-600 mt-0.5">{version.date}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeVersion}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="glass rounded-2xl p-8"
            >
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span
                  className={`px-3 py-1 rounded-md text-xs font-mono ${
                    isFuture
                      ? 'bg-purple-500/15 text-purple-300 border border-purple-400/30'
                      : 'bg-neon-blue/15 text-neon-blue border border-neon-blue/30'
                  }`}
                >
                  {current.version}
                </span>
                <h3 className="text-2xl font-bold text-white">{current.title}</h3>
                {isFuture && (
                  <span className="px-2 py-0.5 rounded text-xs bg-amber-500/15 text-amber-300 border border-amber-400/30">
                    规划中
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                    <Lightbulb size={14} className="text-amber-400" />
                    版本目标
                  </div>
                  <p className="text-white text-lg mb-6 leading-relaxed">{current.goal}</p>

                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                    <GitBranch size={14} className="text-neon-blue" />
                    完成内容
                  </div>
                  <ul className="space-y-2">
                    {current.completed.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-start gap-2 text-gray-300 text-sm"
                      >
                        <span className="text-neon-blue mt-0.5">▸</span>
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-gray-400 text-sm mb-3">技术变化</div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {current.techChanges.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-md bg-white/5 border border-white/10 text-gray-300 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="text-gray-400 text-sm mb-2">解决的问题</div>
                  <p className="text-gray-300 text-sm leading-relaxed p-4 rounded-xl bg-white/[0.02] border-l-2 border-neon-blue/50">
                    {current.solvedProblem}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default DevelopmentJourney;
