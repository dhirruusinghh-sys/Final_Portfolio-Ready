import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import spidyCharacter from '../assets/spidy-character.png';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 }
  },
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative">
      
      {/* Spider-Man Decoration overlapping */}
      <motion.div 
        initial={{ opacity: 0, y: 100, rotate: -15 }}
        whileInView={{ opacity: 0.2, y: 0, rotate: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
        className="absolute left-0 top-32 -translate-x-1/2 pointer-events-none hidden xl:block z-0"
      >
        <img src={spidyCharacter} alt="Spider-Man" className="w-80 h-auto object-contain" />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-16 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <p className="text-sm font-semibold tracking-widest text-spidy-red mb-2">FEATURED WORK</p>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">PROJECTS.</h2>
        </div>
        <p className="max-w-md text-gray-600">
          A collection of my recent frontend development work, featuring responsive layouts, API integrations, and interactive elements.
        </p>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10"
      >
        {projects.map((project) => (
          <motion.div key={project.id} variants={itemVariants}>
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;

