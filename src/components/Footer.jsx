import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary-black text-off-white py-12 px-6 border-t border-gray-900">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold tracking-tighter mb-2">DHEERAJ SINGH.</h2>
          <p className="text-gray-500 text-sm flex items-center justify-center md:justify-start gap-1">
            Built from scratch with React.js <Heart size={14} className="text-spidy-red fill-spidy-red" />
          </p>
        </div>

        <div className="flex gap-6">
          <a href="https://github.com/dhirruusinghh-sys" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-sm font-semibold tracking-widest uppercase">
            GitHub
          </a>
          <a href="https://linkedin.com/in/singh-dheeraj-318573289" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-sm font-semibold tracking-widest uppercase">
            LinkedIn
          </a>
          <a href="mailto:dheerajsingh7498@gmail.com" className="text-gray-400 hover:text-white transition-colors text-sm font-semibold tracking-widest uppercase">
            Email
          </a>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center md:text-left">
        <p className="text-gray-600 text-xs font-semibold tracking-widest">
          &copy; 2026 Dheeraj Singh. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
