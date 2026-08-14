import React from 'react';
import { motion } from 'framer-motion';
import { Spider } from './Icons';

const Marquee = () => {
  const wordsRow1 = ["FRONTEND DEVELOPMENT", "UI/UX", "REACT.JS", "JAVASCRIPT", "WEB DESIGN", "INTERACTIVE EXPERIENCES"];
  const wordsRow2 = ["USER-CENTRIC", "PERFORMANCE", "ANIMATIONS", "CREATIVE CODING", "RESPONSIVE", "PROBLEM SOLVING"];

  const row1Variants = {
    animate: {
      x: [0, -1000],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 20,
          ease: "linear",
        },
      },
    },
  };

  const row2Variants = {
    animate: {
      x: [-1000, 0],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 25,
          ease: "linear",
        },
      },
    },
  };

  return (
    <div className="bg-spidy-red py-6 overflow-hidden border-y-4 border-primary-black flex flex-col gap-4">
      {/* First Row Moving Left */}
      <div className="whitespace-nowrap flex items-center">
        <motion.div
          className="flex items-center space-x-8"
          variants={row1Variants}
          animate="animate"
        >
          {/* Double array to ensure seamless loop visually */}
          {[...wordsRow1, ...wordsRow1, ...wordsRow1, ...wordsRow1].map((word, index) => (
            <React.Fragment key={`r1-${index}`}>
              <span className="text-white font-bold tracking-widest text-xl md:text-2xl uppercase">
                {word}
              </span>
              <Spider className="text-black opacity-50" size={24} />
            </React.Fragment>
          ))}
        </motion.div>
      </div>
      
      {/* Second Row Moving Right */}
      <div className="whitespace-nowrap flex items-center">
        <motion.div
          className="flex items-center space-x-8"
          variants={row2Variants}
          animate="animate"
        >
          {[...wordsRow2, ...wordsRow2, ...wordsRow2, ...wordsRow2].map((word, index) => (
            <React.Fragment key={`r2-${index}`}>
              <span className="text-primary-black font-bold tracking-widest text-xl md:text-2xl uppercase opacity-80">
                {word}
              </span>
              <Spider className="text-white opacity-50" size={24} />
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Marquee;
