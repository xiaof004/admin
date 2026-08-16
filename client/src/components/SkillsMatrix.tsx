import { motion } from 'framer-motion';
import { Brain, Code, Workflow, PenTool } from 'lucide-react';
import SectionHeading from './common/SectionHeading';
import { skillCategories } from '../data/skillsV2';

const iconMap = {
  brain: Brain,
  code: Code,
  automation: Workflow,
  design: PenTool,
};

const accentMap = {
  blue: { bg: 'bg-neon-blue/10', text: 'text-neon-blue', border: 'border-neon-blue/30', hover: 'hover:border-neon-blue/50' },
  purple: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-400/30', hover: 'hover:border-purple-400/50' },
  pink: { bg: 'bg-pink-500/10', text: 'text-pink-400', border: 'border-pink-400/30', hover: 'hover:border-pink-400/50' },
  green: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-400/30', hover: 'hover:border-emerald-400/50' },
};

const SkillsMatrix = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeading
          englishLabel="Skills"
          title="技术"
          highlight="能力矩阵"
          subtitle="按能力方向分组，每一项都对应真实项目中的实践。"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.icon];
            const accent = accentMap[category.accentColor];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`glass rounded-2xl p-6 border ${accent.border} ${accent.hover} transition-all duration-300`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className={`p-2.5 rounded-xl ${accent.bg} ${accent.text}`}>
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{category.title}</h3>
                    <div className={`text-xs font-mono ${accent.text}`}>{category.englishTitle}</div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-white/[0.03] transition-colors"
                    >
                      <span className={`text-xs font-mono ${accent.text} mt-0.5`}>●</span>
                      <div className="flex-1">
                        <div className="text-white text-sm font-medium">{skill.name}</div>
                        <div className="text-gray-500 text-xs">{skill.description}</div>
                      </div>
                    </div>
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

export default SkillsMatrix;
