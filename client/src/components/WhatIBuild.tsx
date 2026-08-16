import { motion } from 'framer-motion';
import { Search, Bot, Workflow, FileText } from 'lucide-react';
import SectionHeading from './common/SectionHeading';
import TiltCard from './common/TiltCard';
import { buildSolutions } from '../data/whatIBuild';

const iconMap = {
  search: Search,
  robot: Bot,
  flow: Workflow,
  file: FileText,
};

const accentMap = {
  blue: { ring: 'ring-neon-blue/30', glow: 'shadow-[0_0_40px_rgba(0,212,255,0.15)]', text: 'text-neon-blue' },
  purple: { ring: 'ring-purple-400/30', glow: 'shadow-[0_0_40px_rgba(168,85,247,0.15)]', text: 'text-purple-400' },
  pink: { ring: 'ring-pink-400/30', glow: 'shadow-[0_0_40px_rgba(236,72,153,0.15)]', text: 'text-pink-400' },
  green: { ring: 'ring-emerald-400/30', glow: 'shadow-[0_0_40px_rgba(16,185,129,0.15)]', text: 'text-emerald-400' },
};

const WhatIBuild = () => {
  return (
    <section id="what-i-build" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeading
          englishLabel="What I Build"
          title="我能用AI解决"
          highlight="什么问题？"
          subtitle="从企业实际业务痛点出发，用AI、Agent与自动化构建可运行的解决方案。"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {buildSolutions.map((item, index) => {
            const Icon = iconMap[item.icon];
            const accent = accentMap[item.accentColor];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <TiltCard
                  className={`glass rounded-2xl p-7 h-full ring-1 ${accent.ring} ${accent.glow}`}
                  glowColor={item.accentColor}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-3 rounded-xl bg-white/5 ${accent.text}`}>
                      <Icon size={24} strokeWidth={1.8} />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-gray-500 mb-1 uppercase tracking-wider">
                        问题 {String(index + 1).padStart(2, '0')}
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-1">
                        {item.problem}
                      </h3>
                    </div>
                  </div>

                  <div className={`mb-4 ${accent.text} font-mono text-sm tracking-wide`}>
                    → {item.solution}
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.techTags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-1 text-xs rounded-md bg-white/5 border border-white/10 ${accent.text}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatIBuild;
