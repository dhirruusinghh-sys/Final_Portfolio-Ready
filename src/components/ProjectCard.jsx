import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { Github } from './Icons';
import MagneticButton from './MagneticButton';
import { usePointerFine, usePrefersReducedMotion } from '../hooks/usePointerFine';

const isRealLink = (url) => Boolean(url && url !== '#');

const ProjectCard = ({ project, onSelect }) => {
  const isFine = usePointerFine();
  const reduced = usePrefersReducedMotion();
  const enableInteractive = isFine && !reduced;

  const hasDemo = isRealLink(project.demo);
  const hasGithub = isRealLink(project.github);

  // 3D Tilt motion values (for featured Clash Arena card)
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 20 });
  const rotateX = useTransform(smoothY, [0, 1], [5, -5]);
  const rotateY = useTransform(smoothX, [0, 1], [-5, 5]);

  const handleFeaturedMove = (e) => {
    if (!enableInteractive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleFeaturedLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  // Cursor-following glow (for standard cards — updates CSS vars directly, zero re-renders)
  const handleGlowMove = (e) => {
    if (!enableInteractive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--glow-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--glow-y', `${e.clientY - rect.top}px`);
  };

  if (project.featured) {
    return (
      <div className="lg:col-span-2" style={{ perspective: 1200 }}>
        <motion.article
          layoutId={`project-card-${project.id}`}
          onClick={() => onSelect(project)}
          onMouseMove={handleFeaturedMove}
          onMouseLeave={handleFeaturedLeave}
          style={enableInteractive ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect(project);
            }
          }}
          className="group card-surface rounded-2xl overflow-hidden cursor-pointer border-line hover:border-accent/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          data-no-lift="true"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Content */}
            <div className="lg:col-span-6 p-7 md:p-10 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-accent-soft border border-accent/25 text-accent text-[11px] font-mono font-semibold tracking-wider uppercase rounded-full">
                    Featured Project
                  </span>
                  <span className="text-xs font-mono text-muted">{project.id}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted group-hover:text-accent transition-colors">
                  <Maximize2 size={13} /> Details
                </span>
              </div>

              <motion.h3
                layoutId={`project-title-${project.id}`}
                className="text-2xl md:text-3xl font-display font-bold tracking-tight text-ink mb-5 group-hover:text-accent transition-colors"
              >
                {project.title}
              </motion.h3>

              <ul className="space-y-3 text-muted text-sm md:text-base leading-relaxed list-disc list-inside mb-7 flex-grow">
                {project.points.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-7">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 bg-surface-2 border border-line text-ink text-xs font-mono font-medium rounded-md"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {(hasDemo || hasGithub) && (
                <div className="flex flex-wrap gap-3 mt-auto">
                  {hasDemo && (
                    <MagneticButton strength={0.18}>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent hover:bg-accent-hover text-accent-ink text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                      >
                        Live Site <ArrowUpRight size={15} />
                      </a>
                    </MagneticButton>
                  )}
                  {hasGithub && (
                    <MagneticButton strength={0.18}>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-2 border border-line-strong hover:border-accent text-ink text-xs font-mono font-semibold uppercase tracking-wider transition-colors"
                      >
                        <Github size={15} /> Source Code
                      </a>
                    </MagneticButton>
                  )}
                </div>
              )}
            </div>

            {/* Screenshot Panel with zoom on hover */}
            <div className="lg:col-span-6 bg-[#070b14] flex items-center justify-center p-5 md:p-8 min-h-[260px] border-t lg:border-t-0 lg:border-l border-line">
              {project.image && (
                <div className="w-full overflow-hidden rounded-xl border border-slate-700/80 shadow-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-auto object-contain transition-transform duration-500 ease-out ${
                      reduced ? '' : 'group-hover:scale-105'
                    }`}
                  />
                </div>
              )}
            </div>
          </div>
        </motion.article>
      </div>
    );
  }

  return (
    <motion.article
      layoutId={`project-card-${project.id}`}
      onClick={() => onSelect(project)}
      onMouseMove={handleGlowMove}
      data-pointer-active={enableInteractive ? 'true' : 'false'}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="glow-card group card-surface rounded-2xl p-7 md:p-8 hover:border-accent/55 transition-colors flex flex-col h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <div className="flex justify-between items-start gap-4 mb-5">
        <span className="text-sm font-mono font-semibold text-accent bg-accent-soft border border-accent/20 px-2.5 py-1 rounded-md">
          {project.id}
        </span>
        <div className="flex items-center gap-2">
          {hasGithub && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${project.title} source code`}
              title="View Code"
              className="w-9 h-9 rounded-full border border-line bg-surface-2 flex items-center justify-center text-ink hover:border-accent hover:text-accent transition-colors"
            >
              <Github size={16} />
            </a>
          )}
          {hasDemo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${project.title} live site`}
              title="Live Site"
              className="w-9 h-9 rounded-full border border-line bg-surface-2 flex items-center justify-center text-ink hover:bg-accent hover:text-accent-ink hover:border-accent transition-colors"
            >
              <ArrowUpRight size={16} />
            </a>
          )}
          <span
            aria-hidden="true"
            className="w-9 h-9 rounded-full border border-line bg-surface-2/60 flex items-center justify-center text-muted group-hover:text-accent group-hover:border-accent/40 transition-colors"
          >
            <Maximize2 size={14} />
          </span>
        </div>
      </div>

      <motion.h3
        layoutId={`project-title-${project.id}`}
        className="text-xl md:text-2xl font-display font-bold tracking-tight text-ink mb-3 group-hover:text-accent transition-colors"
      >
        {project.title}
      </motion.h3>

      {project.status && (
        <span className="inline-block px-2.5 py-1 bg-accent-soft border border-accent/25 text-accent text-[11px] font-mono font-semibold tracking-wider uppercase rounded-md mb-4 w-fit">
          {project.status}
        </span>
      )}

      {project.points ? (
        <ul className="space-y-2 text-muted text-sm leading-relaxed list-disc list-inside mb-6 flex-grow">
          {project.points.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      ) : (
        <p className="text-muted text-sm leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>
      )}

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tech.map((t) => (
          <span
            key={t}
            className="px-2.5 py-1 bg-surface-2 border border-line text-ink text-xs font-mono rounded-md"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.article>
  );
};

export default ProjectCard;
