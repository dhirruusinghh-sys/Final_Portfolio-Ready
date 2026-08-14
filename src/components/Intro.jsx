import React from 'react';
import { motion } from 'framer-motion';
import { Spider } from './Icons';

const Intro = () => {
  return (
    <div className="w-full bg-primary-black text-off-white min-h-[40vh] md:min-h-[35vh] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background decorative web pattern */}
      <div className="absolute inset-0 bg-web-pattern opacity-10 pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center z-10"
      >
        <h1 className="text-4xl md:text-6xl font-bold font-sans tracking-tighter uppercase flex items-center gap-4">
          WEBCRAFT <Spider className="w-8 h-8 md:w-12 md:h-12 text-spidy-red" />
        </h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-4 text-xl md:text-2xl font-serif italic text-gray-400"
        >
          Hover to Reveal <span className="not-italic">👀</span>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Intro;
