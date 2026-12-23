import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Github } from './Icons';
import spidyCharacter from '../assets/spidy-character.png';

const isRealLink = (url) => Boolean(url && url !== '#');

const ProjectCard = ({ project }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const hasDemo = isRealLink(project.demo);
  const hasGithub = isRealLink(project.github);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left - rect.width / 2,
      y: e.clientY - rect.top - rect.height / 2,
    });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }}
      animate={{
        x: mousePos.x * 0.05,
        y: mousePos.y * 0.05,
      }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.5 }}
      className="group relative bg-white border border-gray-200 p-8 rounded-xl transition-all duration-300 hover:border-spidy-red hover:shadow-2xl hover:shadow-spidy-red/10 flex flex-col h-full overflow-hidden"
    >
      {/* Decorative spider element that appears on hover */}
      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none">
        <img src={spidyCharacter} alt="Spider" className="w-16 h-16 object-contain" />
      </div>

      <div className="flex justify-between items-start mb-6 relative z-10">
        <span className="text-4xl font-sans font-bold text-gray-200 group-hover:text-spidy-red transition-colors">
          {project.id}
        </span>
        {(hasDemo || hasGithub) && (
          <div className="flex items-center gap-2">
            {hasGithub && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code`}
                title="View Code"
                className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-primary-black hover:text-white hover:border-primary-black transition-all duration-300 transform hover:-translate-y-1 hover:translate-x-1"
              >
                <Github size={20} />
              </a>
            )}
            {hasDemo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live site`}
                title="Live Site"
                className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-spidy-red group-hover:text-white group-hover:border-spidy-red transition-all duration-300 transform group-hover:-translate-y-1 group-hover:translate-x-1"
              >
                <ArrowUpRight size={20} />
              </a>
            )}
          </div>
        )}
      </div>

      <h3 className="text-2xl font-bold tracking-tight mb-4 group-hover:text-spidy-red transition-colors">
        {project.title}
      </h3>

      {project.status && (
        <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold tracking-widest rounded-full mb-4 w-fit">
          {project.status}
        </span>
      )}

      <p className="text-gray-600 mb-8 flex-grow leading-relaxed">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tech.map(t => (
          <span key={t} className="px-3 py-1 bg-gray-50 border border-gray-100 text-gray-600 text-xs font-semibold rounded-md group-hover:border-gray-200 transition-colors">
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
