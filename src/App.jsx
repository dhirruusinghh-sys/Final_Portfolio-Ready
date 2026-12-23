import React, { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import About from './components/About';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const preventGesture = (e) => e.preventDefault();
    document.addEventListener('gesturestart', preventGesture, { passive: false });
    return () => document.removeEventListener('gesturestart', preventGesture);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full overflow-x-clip bg-bg min-h-screen text-ink font-sans selection:bg-accent selection:text-accent-ink">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <Experience />
          <Projects />
          <Skills />
          <About />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
