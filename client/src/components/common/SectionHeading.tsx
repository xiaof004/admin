import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  highlight: string;
  subtitle?: string;
  align?: 'left' | 'center';
  englishLabel?: string;
}

const SectionHeading = ({
  title,
  highlight,
  subtitle,
  align = 'center',
  englishLabel,
}: SectionHeadingProps) => {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className={`${alignment} mb-16 max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}
    >
      {englishLabel && (
        <div className={`mb-3 ${align === 'center' ? 'flex justify-center' : ''}`}>
          <span className="text-xs font-mono tracking-widest text-neon-blue/70 uppercase">
            {englishLabel}
          </span>
        </div>
      )}
      <h2 className="section-title">
        {title}
        <span className="gradient-text">{highlight}</span>
      </h2>
      {subtitle && (
        <p className="text-gray-400 text-lg mt-4 leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
