import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, GraduationCap, Maximize2 } from 'lucide-react';
import MagneticButton from './MagneticButton';
import CertificateModal from './CertificateModal';
import deloitteCert from '../assets/deloitte-certificate.png';
import { usePrefersReducedMotion } from '../hooks/usePointerFine';

const eduData = [
  {
    degree: 'B.Tech – Computer Science Engineering',
    institution: 'NRI Institute of Information Science and Technology, Bhopal',
    year: '2022–2026',
    score: 'CGPA: 7.50',
    active: true,
  },
  {
    degree: 'Intermediate (Science)',
    institution: 'Vidya Varidhi Vidyalaya & Junior College, Mumbai',
    year: '2022',
    score: '64.66%',
    active: false,
  },
  {
    degree: 'Matriculation',
    institution: 'Vidya Varidhi Vidyalaya & Junior College, Mumbai',
    year: '2020',
    score: '69.09%',
    active: false,
  },
];

const Education = () => {
  const reduced = usePrefersReducedMotion();
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section
      id="education"
      className="section-space px-6 md:px-10 border-t border-line bg-surface-2/45"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 'some' }}
          className="mb-8 md:mb-10"
        >
          <p className="text-xs font-mono font-semibold tracking-widest text-accent uppercase mb-3">
            05 / Academic Background
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-ink">
            Education &amp; Certification
          </h2>
        </motion.div>

        {/* Education Timeline */}
        <div className="mb-10">
          <h3 className="text-base font-mono font-semibold uppercase tracking-wider text-ink flex items-center gap-2 mb-7">
            <GraduationCap size={18} className="text-accent" />
            Education
          </h3>

          <div className="relative border-l-2 border-line ml-2.5 space-y-6">
            {eduData.map((edu, index) => (
              <motion.div
                key={index}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: reduced ? 0 : index * 0.08 }}
                viewport={{ once: true, amount: 'some' }}
                className="ml-7 relative"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[35px] top-7 w-3.5 h-3.5 rounded-full ring-4 ring-bg ${
                    edu.active ? 'bg-accent' : 'bg-line-strong'
                  }`}
                />

                <div className="card-surface p-6 md:p-7 rounded-2xl hover:border-accent/45 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <h4 className="text-lg md:text-xl font-display font-bold text-ink">
                      {edu.degree}
                    </h4>
                    <span className="text-xs font-mono font-semibold tracking-wider text-accent bg-accent-soft border border-accent/25 px-3 py-1 rounded-full w-fit">
                      {edu.year}
                    </span>
                  </div>
                  <p className="text-muted text-sm md:text-base mb-3">{edu.institution}</p>
                  <p className="text-xs font-mono font-semibold text-ink bg-surface-2 inline-block px-3 py-1 rounded-md border border-line">
                    {edu.score}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certification */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 'some' }}
        >
          <h3 className="text-base font-mono font-semibold uppercase tracking-wider text-ink flex items-center gap-2 mb-6">
            <Award size={18} className="text-accent" />
            Certification
          </h3>

          <div className="card-surface rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 md:items-center hover:border-accent/45 transition-colors">
            {/* Clickable Certificate Thumbnail */}
            <button
              type="button"
              onClick={() =>
                setSelectedCert({
                  title: 'Deloitte Data Analytics Job Simulation (Forage)',
                  subtitle: 'Completed 19 April 2025',
                  image: deloitteCert,
                })
              }
              aria-label="Preview Deloitte certificate"
              className="group relative w-full md:w-52 shrink-0 rounded-xl overflow-hidden border border-line bg-white hover:border-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <img
                src={deloitteCert}
                alt="Deloitte Data Analytics Job Simulation Certificate"
                className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/0 group-hover:bg-black/35 flex items-center justify-center transition-colors">
                <span className="opacity-0 group-hover:opacity-100 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface text-ink text-xs font-mono font-semibold shadow-lg transition-opacity">
                  <Maximize2 size={12} /> Expand
                </span>
              </span>
            </button>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold bg-accent-soft text-accent border border-accent/25 px-3 py-1 rounded-full">
                  <Calendar size={12} /> Completed 19 April 2025
                </span>
              </div>

              <h4 className="text-lg md:text-xl font-display font-bold text-ink mb-2">
                Deloitte Data Analytics Job Simulation (Forage)
              </h4>
              <p className="text-muted text-sm md:text-base mb-4">
                Experience in data cleaning, analysis and client reporting using Excel.
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {['Data analysis', 'Forensic technology', 'Excel'].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-surface-2 border border-line text-ink text-xs font-mono font-medium rounded-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <MagneticButton strength={0.2}>
                  <a
                    href="https://shorturl.at/DvCeu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-accent hover:bg-accent-hover text-accent-ink text-xs font-mono font-semibold uppercase tracking-wider whitespace-nowrap transition-colors"
                  >
                    View Certificate <ExternalLink size={14} />
                  </a>
                </MagneticButton>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <CertificateModal certificate={selectedCert} onClose={() => setSelectedCert(null)} />
    </section>
  );
};

export default Education;
