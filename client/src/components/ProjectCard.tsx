import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Eye } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [glowPosition, setGlowPosition] = useState({ x: 50, y: 50 });
  const [isExpanded, setIsExpanded] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    setRotation({ x: rotateX, y: rotateY });
    setGlowPosition({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  const statusColors = {
    active: 'bg-neon-green',
    development: 'bg-neon-blue',
    completed: 'bg-neon-purple',
  };

  const statusLabels = {
    active: '运行中',
    development: '开发中',
    completed: '已完成',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      ref={cardRef}
      className="relative glass rounded-2xl overflow-hidden cursor-pointer group"
      style={{
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        transformStyle: 'preserve-3d',
        transition: 'transform 0.1s ease',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Glow effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${glowPosition.x}% ${glowPosition.y}%, rgba(0,212,255,0.15) 0%, transparent 50%)`,
        }}
      />

      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-dark-600 to-dark-700 flex items-center justify-center">
            <div className="text-6xl opacity-30">
              {project.type === '企业AI应用' ? '🏥' : project.type === '企业AI自动化' ? '⚡' : '🚀'}
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-800 to-transparent" />
        
        {/* Status badge */}
        <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 rounded-full glass-dark text-sm">
          <span className={`w-2 h-2 rounded-full ${statusColors[project.status]} animate-pulse`} />
          {statusLabels[project.status]}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="text-neon-blue text-sm font-medium mb-2">{project.type}</div>
        <h3 className="text-xl font-bold mb-2 group-hover:text-neon-blue transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, isExpanded ? undefined : 4).map((tech) => (
            <span key={tech} className="tech-tag text-xs">
              {tech}
            </span>
          ))}
          {!isExpanded && project.technologies.length > 4 && (
            <span className="tech-tag text-xs">+{project.technologies.length - 4}</span>
          )}
        </div>

        {/* Expanded content */}
        <motion.div
          initial={false}
          animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
          className="overflow-hidden"
        >
          {project.fullDescription && (
            <p className="text-gray-300 text-sm mb-4">{project.fullDescription}</p>
          )}
        </motion.div>

        {/* Links */}
        <div className="flex gap-3 mt-4">
          <a
            href={project.githubUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg glass hover:bg-white/10 transition-colors text-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <Github size={16} />
            源码
          </a>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg btn-primary text-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={16} />
              演示
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
