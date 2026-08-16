import { motion } from 'framer-motion';
import { User, MapPin, Code2, Sparkles } from 'lucide-react';
import SectionHeading from './common/SectionHeading';

const AboutMe = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeading
          englishLabel="About Me"
          title="关于"
          highlight="我"
          subtitle="AI应用开发者，专注于把AI能力变成可运行的产品。"
        />

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Identity card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-6 md:col-span-2 border border-white/10"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-neon-blue/10 text-neon-blue">
                <User size={22} strokeWidth={1.8} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">XiaoFeng</h3>
                <div className="text-neon-blue text-sm font-mono mb-4">
                  AI Application Developer
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  专注于将 AI、Agent、RAG 与自动化工作流转化为真正可以运行的产品。
                  从企业实际业务痛点出发，设计AI落地方案并构建可交付的应用。
                </p>
                <div className="flex flex-wrap gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <Code2 size={12} />
                    全栈开发
                  </span>
                  <span className="flex items-center gap-1">
                    <Sparkles size={12} />
                    AI应用工程
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass rounded-2xl p-6 border border-white/10 space-y-4"
          >
            <div>
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">定位</div>
              <div className="text-white text-sm">AI应用开发者</div>
              <div className="text-gray-400 text-xs">AI Agent / RAG / Automation</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">主要方向</div>
              <div className="text-white text-sm">企业AI落地</div>
              <div className="text-gray-400 text-xs">从方案到产品的完整链路</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">研究重点</div>
              <div className="text-white text-sm">RAG · Agent · Workflow</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
