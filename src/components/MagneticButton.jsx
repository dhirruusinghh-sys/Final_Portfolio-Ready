import React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { twMerge } from 'tailwind-merge';
import { usePointerFine, usePrefersReducedMotion } from '../hooks/usePointerFine';

const MagneticButton = ({ children, className = '', strength = 0.24 }) => {
  const isFine = usePointerFine();
  const reduced = usePrefersReducedMotion();
  const enabled = isFine && !reduced;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e) => {
    if (!enabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      style={enabled ? { x, y } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={twMerge('inline-flex', className)}
    >
      {children}
    </motion.div>
  );
};

export default MagneticButton;
