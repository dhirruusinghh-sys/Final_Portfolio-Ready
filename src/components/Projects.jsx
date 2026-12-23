import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import { Github } from './Icons';
import { usePrefersReducedMotion } from '../hooks/usePointerFine';

const isRealLink = (url) => Boolean(url && url !== '#');

const Projects = () => {
  const [selected, setSelected] = useState(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  return (
    <section id="projects" className="section-space px-6 md:px-10 border-t border-line">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 'some' }}
          className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs font-mono font-semibold tracking-widest text-accent uppercase mb-3">
              02 / Selected Work
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-ink">
              Projects
            </h2>
          </div>
          <p className="text-sm text-muted max-w-sm">
            Click any project card to inspect details and technology stack.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={setSelected} />
          ))}
        </div>
      </div>

      {/* Shared-layout Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            <motion.div
              layoutId={`project-card-${selected.id}`}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative z-10 w-full max-w-3xl max-h-[88vh] overflow-y-auto card-surface rounded-2xl border border-line-strong shadow-2xl"
              data-no-lift="true"
              data-modal="true"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-surface-2/90 border border-line text-ink hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
              >
                <X size={18} />
              </button>

              {selected.image && (
                <div className="bg-[#070b14] border-b border-line p-4 sm:p-6">
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="w-full h-auto max-h-[340px] object-contain rounded-xl border border-slate-700/80 mx-auto"
                  />
                </div>
              )}

              <div className="p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-3 mb-4 pr-10">
                  <span className="text-xs font-mono font-semibold text-accent bg-accent-soft border border-accent/25 px-2.5 py-1 rounded-md">
                    {selected.id}
                  </span>
                  {selected.featured && (
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-accent">
                      Featured Project
                    </span>
                  )}
                  {selected.status && (
                    <span className="px-2.5 py-1 bg-accent-soft border border-accent/25 text-accent text-[11px] font-mono font-semibold tracking-wider uppercase rounded-md">
                      {selected.status}
                    </span>
                  )}
                </div>

                <motion.h3
                  id="project-modal-title"
                  layoutId={`project-title-${selected.id}`}
                  className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-ink mb-5"
                >
                  {selected.title}
                </motion.h3>

                {selected.points ? (
                  <ul className="space-y-3 text-muted text-sm sm:text-base leading-relaxed list-disc list-inside mb-7">
                    {selected.points.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted text-sm sm:text-base leading-relaxed mb-7">
                    {selected.description}
                  </p>
                )}

                <div className="mb-7">
                  <p className="text-[11px] font-mono font-semibold tracking-widest uppercase text-muted mb-3">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selected.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1.5 bg-surface-2 border border-line text-ink text-xs font-mono rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {(isRealLink(selected.demo) || isRealLink(selected.github)) && (
                  <div className="flex flex-wrap gap-3 pt-4 border-t border-line">
                    {isRealLink(selected.demo) && (
                      <a
                        href={selected.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-accent hover:bg-accent-hover text-accent-ink text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                      >
                        Live Site <ArrowUpRight size={15} />
                      </a>
                    )}
                    {isRealLink(selected.github) && (
                      <a
                        href={selected.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-surface-2 border border-line-strong hover:border-accent text-ink text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                      >
                        <Github size={15} /> Source Code
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
