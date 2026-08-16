import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Layout, Server, Search, Database, Code, Cpu, MessageSquare,
} from 'lucide-react';
import SectionHeading from './common/SectionHeading';
import { architectureNodes, architectureEdges } from '../data/architecture';

const iconMap: Record<string, any> = {
  user: User, layout: Layout, server: Server, search: Search,
  database: Database, code: Code, cpu: Cpu, message: MessageSquare,
};

const colorMap = {
  blue: { bg: 'bg-neon-blue/10', text: 'text-neon-blue', border: 'border-neon-blue/40', line: '#00d4ff' },
  purple: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-400/40', line: '#a855f7' },
  pink: { bg: 'bg-pink-500/10', text: 'text-pink-400', border: 'border-pink-400/40', line: '#ec4899' },
  green: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-400/40', line: '#10b981' },
  amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-400/40', line: '#f59e0b' },
};

const ProjectArchitecture = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  const activeNodeData = architectureNodes.find((n) => n.id === activeNode);

  return (
    <section id="architecture" className="py-24 relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,212,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.5) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          englishLabel="Project Architecture"
          title="我是怎么构建这些"
          highlight="AI应用的"
          subtitle="以「智慧医院AI数字员工平台」为例，展示完整的技术链路。"
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Architecture flow */}
          <div className="lg:col-span-2">
            <div className="glass rounded-2xl p-8 relative">
              {/* Animated connecting line */}
              <div className="absolute left-1/2 top-12 bottom-12 w-px bg-gradient-to-b from-neon-blue/60 via-purple-500/40 to-neon-blue/60" />

              <div className="space-y-3 relative">
                {architectureNodes.map((node, index) => {
                  const Icon = iconMap[node.icon] || Cpu;
                  const color = colorMap[node.color];
                  const isActive = activeNode === node.id;
                  return (
                    <motion.div
                      key={node.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08, duration: 0.4 }}
                      onMouseEnter={() => setActiveNode(node.id)}
                      onMouseLeave={() => setActiveNode(null)}
                      className={`relative z-10 mx-auto max-w-md cursor-pointer transition-all duration-300 ${
                        isActive ? 'scale-105' : 'hover:scale-102'
                      }`}
                    >
                      <div
                        className={`flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border ${color.border} ${
                          isActive ? color.bg : ''
                        } backdrop-blur-sm`}
                      >
                        <div className={`p-2.5 rounded-lg ${color.bg} ${color.text}`}>
                          <Icon size={20} strokeWidth={1.8} />
                        </div>
                        <div className="flex-1">
                          <div className="text-white font-medium text-sm">{node.label}</div>
                          <div className="text-gray-500 text-xs">Step {index + 1}</div>
                        </div>
                        {/* Data flow particle */}
                        <motion.div
                          className={`w-1.5 h-1.5 rounded-full ${color.bg.replace('/10', '')}`}
                          style={{ backgroundColor: color.line }}
                          animate={{
                            opacity: [0.3, 1, 0.3],
                            scale: [1, 1.5, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: index * 0.3,
                          }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Node detail panel */}
          <div className="lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              {activeNodeData ? (
                <motion.div
                  key={activeNodeData.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="glass rounded-2xl p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    {(() => {
                      const Icon = iconMap[activeNodeData.icon] || Cpu;
                      const color = colorMap[activeNodeData.color];
                      return (
                        <div className={`p-3 rounded-xl ${color.bg} ${color.text}`}>
                          <Icon size={22} strokeWidth={1.8} />
                        </div>
                      );
                    })()}
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider">Node</div>
                      <h4 className="text-lg font-semibold text-white">
                        {activeNodeData.label}
                      </h4>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {activeNodeData.description}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass rounded-2xl p-6 text-center"
                >
                  <div className="text-gray-500 text-sm">
                    鼠标悬浮节点查看技术说明
                  </div>
                  <div className="mt-4 text-xs text-gray-600">
                    数据流动方向：自上而下
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectArchitecture;
