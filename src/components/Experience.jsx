import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, Calendar, MapPin, QrCode, CheckCircle2, FileDown, Mail, ArrowRight, Eye } from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePointerFine';
import pythonInternshipCert from '../assets/python-internship.png';
import CertificateModal from './CertificateModal';
import MagneticButton from './MagneticButton';

const FLOW_STEPS = [
  { id: 'qr', label: 'QR Scan', detail: 'QR code-based payment initiated', icon: QrCode },
  { id: 'success', label: 'Payment Success', detail: 'Automatic confirmation shown', icon: CheckCircle2 },
  { id: 'receipt', label: 'Receipt', detail: 'Downloadable payment receipt generated', icon: FileDown },
  { id: 'email', label: 'Email', detail: 'Sent automatically to registered email', icon: Mail },
];

const Experience = () => {
  const sectionRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [selectedCert, setSelectedCert] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 55%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % FLOW_STEPS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [reduced]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section-space px-6 md:px-10 border-t border-line bg-surface-2/45"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 'some' }}
          className="mb-8 md:mb-10"
        >
          <p className="text-xs font-mono font-semibold tracking-widest text-accent uppercase mb-3">
            01 / Work History
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-ink">
            Experience
          </h2>
        </motion.div>

        <div className="relative pl-8 md:pl-12">
          {/* Static background track */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-[2px] bg-line"
          />
          {/* Scroll-drawn electric accent timeline line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reduced ? 1 : lineScaleY }}
            className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-[2px] bg-accent origin-top"
          />

          <div className="space-y-8">
            {/* Macky's Tech Card (Newest) */}
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[28px] md:-left-[40px] top-8 w-4 h-4 rounded-full bg-accent ring-4 ring-bg"
              />

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                viewport={{ once: true, amount: 'some' }}
                className="card-surface rounded-2xl p-7 md:p-10"
              >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-7">
              <div>
                <div className="inline-flex items-center gap-2 text-accent font-mono text-xs font-semibold uppercase tracking-wider mb-2">
                  <Briefcase size={14} />
                  Internship
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-ink">
                  Software Developer Intern
                </h3>
                <p className="text-base md:text-lg text-muted font-medium mt-1">
                  Macky&apos;s Tech Pvt. Ltd.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col md:items-end gap-2 text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 font-semibold bg-accent-soft text-accent border border-accent/25 px-3 py-1.5 rounded-full">
                  <Calendar size={13} />
                  04 April 2026 – 07 June 2026
                </span>
                <span className="inline-flex items-center gap-1.5 text-muted px-1">
                  <MapPin size={13} />
                  Bhopal
                </span>
              </div>
            </div>

            <ul className="space-y-3 text-muted text-sm md:text-base leading-relaxed list-disc list-inside mb-9">
              <li>
                Worked on the company&apos;s internal and office development projects, contributing to practical software development tasks.
              </li>
              <li>
                Implemented QR code-based payment integration into a web application.
              </li>
              <li>
                Developed downloadable payment receipts with automatic email delivery to users&apos; registered email addresses after successful payments.
              </li>
              <li>
                Improved the user interface and overall payment workflow to make the application more user-friendly.
              </li>
            </ul>

            {/* Animated Payment Workflow */}
            <div className="pt-7 border-t border-line">
              <p className="text-[11px] font-mono font-semibold tracking-widest uppercase text-muted mb-5">
                Payment Workflow Built
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {FLOW_STEPS.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = reduced || index === activeStep;
                  const isDone = !reduced && index < activeStep;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStep(index)}
                      className={`relative text-left rounded-xl p-4 border transition-all duration-300 ${
                        isActive
                          ? 'bg-accent-soft border-accent/55'
                          : isDone
                          ? 'bg-surface-2/80 border-accent/25'
                          : 'bg-bg border-line hover:border-line-strong'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                            isActive
                              ? 'bg-accent text-accent-ink'
                              : isDone
                              ? 'bg-accent/20 text-accent'
                              : 'bg-surface-2 text-muted'
                          }`}
                        >
                          <Icon size={18} />
                        </span>
                        <span className="text-[11px] font-mono text-muted">
                          0{index + 1}
                        </span>
                      </div>

                      <p className="text-sm font-display font-bold text-ink mb-1 flex items-center gap-1.5">
                        {step.label}
                        {index < FLOW_STEPS.length - 1 && (
                          <ArrowRight
                            size={13}
                            className={`hidden lg:inline-block ml-auto transition-colors ${
                              isActive || isDone ? 'text-accent' : 'text-muted/50'
                            }`}
                          />
                        )}
                      </p>
                      <p className="text-xs text-muted leading-snug">{step.detail}</p>

                      {isActive && !reduced && (
                        <motion.span
                          layoutId="flow-active-bar"
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                          className="absolute left-3 right-3 bottom-0 h-[2px] bg-accent rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
            </div>

            {/* TechSimPlus Learnings Card */}
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[28px] md:-left-[40px] top-8 w-4 h-4 rounded-full bg-surface-2 border-2 border-accent ring-4 ring-bg"
              />

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                viewport={{ once: true, amount: 'some' }}
                className="card-surface rounded-2xl p-7 md:p-10"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <div>
                    <div className="inline-flex items-center gap-2 text-accent font-mono text-xs font-semibold uppercase tracking-wider mb-2">
                      <Briefcase size={14} />
                      Internship
                    </div>
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-ink">
                      Python with Data Science &amp; Image Processing Internship
                    </h3>
                    <p className="text-base md:text-lg text-muted font-medium mt-1">
                      TechSimPlus Learnings
                    </p>
                  </div>

                  <div className="flex flex-col md:items-end gap-2 text-xs font-mono shrink-0">
                    <span className="inline-flex items-center gap-1.5 font-semibold bg-accent-soft text-accent border border-accent/25 px-3 py-1.5 rounded-full">
                      <Calendar size={13} />
                      01 June 2024 – 31 August 2024 (3 months)
                    </span>
                  </div>
                </div>

                <p className="text-sm font-mono text-muted mb-6">
                  Certificate No:{' '}
                  <span className="text-ink font-semibold">24-TSP-PYDS-1077</span>
                  {' · '}Issued 02 September 2024
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-5 border-t border-line">
                  <div className="flex flex-wrap gap-2">
                    {['Python', 'Data Science', 'Image Processing'].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 bg-surface-2 border border-line text-ink text-xs font-mono font-medium rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <MagneticButton strength={0.18}>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedCert({
                          title: 'Python with Data Science & Image Processing Internship',
                          subtitle: 'TechSimPlus Learnings · Cert No. 24-TSP-PYDS-1077 · Issued 02 September 2024',
                          image: pythonInternshipCert,
                        })
                      }
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-accent hover:bg-accent-hover text-accent-ink text-xs font-mono font-semibold uppercase tracking-wider whitespace-nowrap transition-colors"
                    >
                      <Eye size={14} /> View Certificate
                    </button>
                  </MagneticButton>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <CertificateModal certificate={selectedCert} onClose={() => setSelectedCert(null)} />
    </section>
  );
};

export default Experience;
