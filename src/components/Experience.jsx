import React from 'react';
import { Trophy, Code, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 }
  },
};

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-primary-black text-off-white px-6 md:px-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-web-pattern opacity-5 pointer-events-none mix-blend-overlay"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">EXPERIENCE & ACHIEVEMENTS</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Experience Column */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-8"
          >
            <motion.h3 variants={itemVariants} className="text-2xl font-serif italic text-spidy-red flex items-center gap-3">
              <Code size={24} /> Work Experience
            </motion.h3>
            
            <motion.div 
              variants={itemVariants}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              className="bg-gray-900 border border-gray-800 p-8 rounded-xl hover:border-spidy-red/50 transition-colors cursor-pointer"
            >
              <span className="text-sm font-semibold tracking-widest text-gray-500 mb-2 block">MACKY'S TECH PVT. LTD., BHOPAL | 04 APRIL 2026 – 07 JUNE 2026</span>
              <h4 className="text-2xl font-bold text-white mb-4">Software Developer Intern</h4>
              <ul className="text-gray-400 mb-6 space-y-2 list-disc list-inside text-sm leading-relaxed">
                <li>Worked on the company's internal and office development projects, contributing to practical software development tasks.</li>
                <li>Implemented QR code-based payment integration into a web application.</li>
                <li>Developed downloadable payment receipts with automatic email delivery to users' registered email addresses after successful payments.</li>
                <li>Improved the user interface and overall payment workflow to make the application more user-friendly.</li>
              </ul>
              <div className="flex flex-wrap gap-2">
                {['QR Payment Integration', 'Email Automation', 'Web Development', 'UI/UX'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-gray-800 text-gray-300 text-xs rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              className="bg-gray-900 border border-gray-800 p-8 rounded-xl hover:border-spidy-red/50 transition-colors cursor-pointer"
            >
              <span className="text-sm font-semibold tracking-widest text-gray-500 mb-2 block">FORAGE</span>
              <h4 className="text-2xl font-bold text-white mb-2">Deloitte Data Analytics Virtual Experience Program</h4>
              <p className="text-gray-400 mb-6 line-clamp-3">
                Completed a virtual experience program focusing on data analysis, data cleaning, and business reporting using Excel. Gained practical insights into consulting and analytics workflows.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Data Cleaning', 'Data Analysis', 'Business Reporting', 'Excel'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-gray-800 text-gray-300 text-xs rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Achievements Column */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-8"
          >
            <motion.h3 variants={itemVariants} className="text-2xl font-serif italic text-spidy-red flex items-center gap-3">
              <Trophy size={24} /> Key Highlights
            </motion.h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Developed 6+ web applications', icon: <Code size={20} /> },
                { title: 'Strong academic performance', icon: <BookOpen size={20} /> },
                { title: 'Quick learner', icon: <Trophy size={20} /> },
                { title: 'Excellent problem-solving ability', icon: <Trophy size={20} /> },
                { title: 'Continuous learning', icon: <BookOpen size={20} /> },
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, backgroundColor: "#1f2937", y: -5 }}
                  className="bg-gray-900 border border-gray-800 p-6 rounded-xl flex flex-col gap-4 transition-colors cursor-pointer"
                >
                  <div className="text-spidy-red">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-white leading-tight">{item.title}</h4>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Experience;

