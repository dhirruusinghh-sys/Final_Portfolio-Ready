import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, MapPin } from 'lucide-react';
import portraitImage from '../assets/dheeraj-new-photo.jpg';
import SystemMapCanvas from './SystemMapCanvas';
import MagneticButton from './MagneticButton';
import { usePrefersReducedMotion } from '../hooks/usePointerFine';

const NAME_WORDS = ['Dheeraj', 'Singh'];
const NAME = NAME_WORDS.join(' ');

const Hero = () => {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden section-space pt-[calc(env(safe-area-inset-top)+5.75rem)] md:pt-28 px-5 md:px-10 flex items-center"
    >
      {/* Subtle Architectural Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-subtle-grid opacity-45 pointer-events-none"
      />

      {/* Interactive System Map Canvas */}
      <SystemMapCanvas />

      {/* Readability Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 68% 62% at 32% 52%, var(--canvas-scrim) 0%, transparent 78%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-6 md:gap-12 lg:gap-16">
        {/* Left Content */}
        <div className="flex-1 w-full text-center md:text-left">
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-widest text-muted bg-surface/80 backdrop-blur-sm border border-line px-3.5 py-1.5 rounded-full mb-4 md:mb-6"
          >
            <MapPin size={13} className="text-accent" />
            Bhopal, Madhya Pradesh, India
          </motion.p>

          {/* Letter-by-letter Name Reveal */}
          <h1
            aria-label={NAME}
            className="font-display font-bold tracking-tight leading-[1.02] text-ink mb-3 md:mb-5 text-[clamp(3rem,7.5vw,5.75rem)]"
          >
            {NAME_WORDS.map((word, wordIdx) => {
              const offset = NAME_WORDS.slice(0, wordIdx).join('').length;
              return (
                <span key={word} className="block">
                  <span className="inline-block whitespace-nowrap">
                    {word.split('').map((char, charIdx) => (
                      <motion.span
                        key={`${word}-${charIdx}`}
                        aria-hidden="true"
                        initial={reduced ? false : { opacity: 0, y: 26 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: reduced ? 0 : 0.08 + (offset + charIdx) * 0.04,
                          duration: 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="inline-block"
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>
                </span>
              );
            })}
          </h1>

          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduced ? 0 : 0.55, duration: 0.5 }}
            className="text-lg sm:text-xl md:text-2xl font-mono font-semibold text-accent mb-4 md:mb-6"
          >
            Software Developer | Java &amp; Web Development
          </motion.h2>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduced ? 0 : 0.68, duration: 0.5 }}
            className="text-muted max-w-xl mx-auto md:mx-0 mb-6 md:mb-9 text-base md:text-lg leading-relaxed"
          >
            Computer Science graduate with practical experience in software development and web application projects, including QR-based payment integration, payment receipt generation, email notifications, and responsive user interfaces.
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduced ? 0 : 0.8, duration: 0.5 }}
            className="flex flex-col sm:flex-row justify-center md:justify-start gap-3 sm:gap-4"
          >
            <MagneticButton strength={0.22}>
              <a
                href="#projects"
                className="w-full sm:w-auto bg-accent hover:bg-accent-hover text-accent-ink px-7 py-3.5 rounded-full font-semibold tracking-wide text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-accent/15"
              >
                View Projects <ArrowRight size={17} />
              </a>
            </MagneticButton>
            <MagneticButton strength={0.22}>
              <a
                href="/Dheeraj-Singh-Resume.pdf"
                download="Dheeraj_Singh_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-surface/90 backdrop-blur-sm border border-line-strong hover:border-accent text-ink px-7 py-3.5 rounded-full font-semibold tracking-wide text-sm flex items-center justify-center gap-2 transition-colors"
              >
                Download Resume <Download size={17} />
              </a>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Content - Profile Image */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: reduced ? 0 : 0.35, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex-shrink-0 flex justify-center"
        >
          <div className="relative p-1.5 md:p-2 rounded-full border-2 border-accent/60 bg-surface/70 backdrop-blur-sm shadow-2xl">
            <div className="w-[200px] h-[200px] sm:w-72 sm:h-72 lg:w-96 lg:h-96 rounded-full overflow-hidden border border-line bg-surface-2">
              <img
                src={portraitImage}
                alt="Dheeraj Singh"
                className="w-full h-full object-cover object-[50%_25%]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
