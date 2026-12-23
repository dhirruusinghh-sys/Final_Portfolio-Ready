import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from './MagneticButton';

const navLinks = [
  { name: 'EXPERIENCE', href: '#experience', id: 'experience' },
  { name: 'PROJECTS', href: '#projects', id: 'projects' },
  { name: 'SKILLS', href: '#skills', id: 'skills' },
  { name: 'ABOUT', href: '#about', id: 'about' },
  { name: 'EDUCATION', href: '#education', id: 'education' },
  { name: 'CONTACT', href: '#contact', id: 'contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : true
  );

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        } else if (window.scrollY < 200) {
          setActiveId('');
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('portfolio-theme', nextDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 nav-mobile-solid ${
        isScrolled ? 'lg:nav-glass lg:py-3' : 'lg:bg-transparent lg:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex justify-between items-center gap-4">
        <a
          href="#top"
          className="text-lg md:text-xl font-display font-extrabold tracking-tight text-ink hover:text-accent transition-colors"
        >
          DHEERAJ<span className="text-accent">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1 rounded-full bg-surface/75 backdrop-blur-md border border-line px-2 py-1.5">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative px-3.5 py-1.5 text-[11px] font-mono font-medium tracking-wider transition-colors rounded-full ${
                  isActive ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-accent-soft border border-accent/25"
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
            className="w-10 h-10 rounded-full bg-surface/80 border border-line text-ink hover:border-accent hover:text-accent flex items-center justify-center transition-colors backdrop-blur-md"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? 'sun' : 'moon'}
                initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.18 }}
                className="flex"
              >
                {isDark ? <Sun size={17} /> : <Moon size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <div className="hidden lg:inline-flex">
            <MagneticButton strength={0.2}>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-mono font-semibold uppercase tracking-wider rounded-full bg-accent text-accent-ink hover:bg-accent-hover transition-colors"
              >
                Contact Me
              </a>
            </MagneticButton>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            className="lg:hidden w-10 h-10 rounded-full bg-surface/80 border border-line text-ink hover:text-accent flex items-center justify-center transition-colors"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-4 mt-2 rounded-2xl bg-surface border border-line py-3 px-4 flex flex-col shadow-xl"
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-xs font-mono font-semibold tracking-widest py-3 px-2 rounded-lg transition-colors ${
                    isActive ? 'text-accent bg-accent-soft' : 'text-ink hover:text-accent'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                requestAnimationFrame(() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                });
              }}
              className="mt-2 w-full inline-flex items-center justify-center px-5 py-3 text-xs font-mono font-semibold uppercase tracking-wider rounded-full bg-accent text-accent-ink hover:bg-accent-hover transition-colors"
            >
              Contact Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
