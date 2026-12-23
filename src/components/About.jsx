import React from 'react';
import { motion } from 'framer-motion';
import portraitImage from '../assets/dheeraj-new-photo.jpg';
import { usePrefersReducedMotion } from '../hooks/usePointerFine';

const About = () => {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="about" className="section-space px-6 md:px-10 border-t border-line">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 'some' }}
          className="mb-8 md:mb-10"
        >
          <p className="text-xs font-mono font-semibold tracking-widest text-accent uppercase mb-3">
            04 / Profile
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-ink">
            About
          </h2>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true, amount: 'some' }}
          className="card-surface rounded-2xl p-8 md:p-12 flex flex-col md:flex-row gap-10 lg:gap-16 items-center"
        >
          {/* Left Content */}
          <div className="flex-1 space-y-5 text-base md:text-lg text-muted leading-relaxed">
            <p>
              I am a Computer Science graduate focused on software development, Java, and web development.
            </p>
            <p>
              I completed a Software Developer Internship at Macky&apos;s Tech Pvt. Ltd., Bhopal, where I contributed to office projects and worked on web-based development tasks.
            </p>
            <p>
              I have experience developing interactive web applications, QR-based payment integration, downloadable payment receipt generation, automatic email notifications, and responsive user interfaces.
            </p>

            <div className="pt-4">
              <h3 className="text-xs font-mono font-semibold tracking-widest uppercase text-ink mb-3">
                Core Focus
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Core Java', 'JavaScript', 'React.js', 'Node.js', 'PHP', 'MySQL', 'MongoDB', 'REST APIs'].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 rounded-lg border border-line text-xs sm:text-sm font-mono font-medium bg-surface-2 text-ink"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-shrink-0 flex justify-center">
            <div className="w-52 h-52 md:w-68 md:h-68 rounded-full border-2 border-accent/60 p-1.5 bg-surface-2 shadow-xl">
              <div className="w-full h-full rounded-full overflow-hidden border border-line bg-surface-2">
                <img
                  src={portraitImage}
                  alt="Dheeraj Singh"
                  className="w-full h-full object-cover object-[50%_25%]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
