import { motion } from 'framer-motion';
import AnimatedCounter from './common/AnimatedCounter';

const highlights = [
  { value: 3, suffix: '+', label: 'AI应用项目', sub: '从0到1构建' },
  { value: 0, label: 'RAG', sub: '企业知识库' },
  { value: 0, label: 'Agent', sub: '智能助手' },
  { value: 0, label: 'Automation', sub: '业务自动化' },
];

const isNumberIndex = [0]; // 只有第一个是数字，其他是文字标签

const ProjectHighlights = () => {
  return (
    <section className="py-16 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl p-6 text-center border border-white/10 hover:border-white/20 transition-colors"
            >
              {isNumberIndex.includes(index) ? (
                <AnimatedCounter
                  value={item.value}
                  suffix={item.suffix}
                  label={item.label}
                />
              ) : (
                <>
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                    {item.label}
                  </div>
                  <div className="text-gray-400 text-sm tracking-wide uppercase">
                    {item.sub}
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectHighlights;
