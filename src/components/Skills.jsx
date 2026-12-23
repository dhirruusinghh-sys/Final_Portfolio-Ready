import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillGroups } from '../data/skills';
import { usePrefersReducedMotion } from '../hooks/usePointerFine';

const ALL_TAB = 'All';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(ALL_TAB);
  const reduced = usePrefersReducedMotion();

  const tabs = [ALL_TAB, ...skillGroups.map((g) => g.category)];
  const visibleGroups =
    activeCategory === ALL_TAB
      ? skillGroups
      : skillGroups.filter((g) => g.category === activeCategory);

  return (
    <section id="skills" className="section-space px-6 md:px-10 border-t border-line bg-surface-2/45">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 'some' }}
          className="mb-7 md:mb-8"
        >
          <p className="text-xs font-mono font-semibold tracking-widest text-accent uppercase mb-3">
            03 / Capabilities
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-ink">
            Technical Skills
          </h2>
        </motion.div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-2 mb-10"
        >
          {tabs.map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab)}
                className={`relative px-4 py-2 rounded-full text-xs font-mono font-semibold tracking-wide transition-colors border ${
                  isActive
                    ? 'text-accent-ink border-transparent'
                    : 'text-muted border-line bg-surface hover:border-accent/50 hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-accent"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Rearranging Cards */}
        <motion.div
          layout
          className={`grid gap-6 ${
            visibleGroups.length === 1
              ? 'grid-cols-1 max-w-2xl'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.div
                key={group.category}
                layout
                initial={reduced ? false : { opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, scale: 0.94 }}
                transition={{
                  layout: { type: 'spring', stiffness: 300, damping: 28 },
                  duration: 0.25,
                }}
                className="card-surface rounded-2xl p-6 md:p-7 hover:border-accent/45 transition-colors"
              >
                <h3 className="text-lg font-display font-bold text-ink mb-4 pb-3 border-b border-line flex items-center justify-between gap-2">
                  <span>{group.category}</span>
                  <span className="text-[11px] font-mono text-muted">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 bg-surface-2 border border-line text-ink text-xs sm:text-sm font-medium rounded-lg"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
