import React from 'react';
import portraitImage from '../assets/dheeraj-new-photo.jpg';
import { Download, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
      {/* Decorative Web Pattern */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-web-pattern opacity-10 pointer-events-none rounded-full blur-3xl"></div>
      
      {/* Left Content */}
      <div className="flex-1 z-10 w-full">
        <p className="text-sm font-semibold tracking-widest text-spidy-red mb-4">YOUR FRIENDLY NEIGHBORHOOD DEVELOPER</p>
        
        <h1 className="text-5xl md:text-7xl lg:text-[100px] font-bold font-sans tracking-tighter leading-none mb-4 text-shadow-spidy">
          DHEERAJ<br/>SINGH.
        </h1>
        
        <h2 className="text-xl md:text-3xl font-serif italic text-spidy-blue mb-6">"Frontend Developer"</h2>
        
        <p className="text-gray-600 max-w-lg mb-10 text-lg leading-relaxed">
          Computer Science Engineering graduate passionate about building interactive, responsive and user-friendly web experiences with React.js and modern web technologies.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#projects" className="bg-spidy-red hover:bg-red-700 text-white px-8 py-4 rounded-md font-bold tracking-wider text-sm flex items-center justify-center gap-2 transition-all">
            EXPLORE PROJECTS <ArrowRight size={18} />
          </a>
          <a 
            href="/Dheeraj-Singh-Resume.pdf" 
            download="Dheeraj_Singh_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary-black hover:bg-gray-800 text-white px-8 py-4 rounded-md font-bold tracking-wider text-sm flex items-center justify-center gap-2 transition-all"
          >
            DOWNLOAD RESUME <Download size={18} />
          </a>
        </div>
      </div>
      
      {/* Right Content - Profile Image Area */}
      <div className="flex-1 w-full max-w-md md:max-w-none relative z-10 flex justify-center md:justify-end">
        <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] rounded-full border-4 border-spidy-red p-2 shadow-[0_0_40px_rgba(215,25,32,0.3)]">
          <div className="w-full h-full rounded-full overflow-hidden border border-gray-200 bg-gray-100 relative">
            <img 
              src={portraitImage} 
              alt="Dheeraj Singh" 
              className="w-full h-full object-cover object-[50%_25%]"
            />
            {/* Overlay web pattern */}
            <div className="absolute inset-0 bg-web-pattern opacity-20 pointer-events-none mix-blend-overlay"></div>
          </div>
          
          {/* Animated decorative ring */}
          <div className="absolute -inset-6 border-2 border-dashed border-gray-300 rounded-full animate-[spin_20s_linear_infinite]"></div>
          <div className="absolute -inset-10 border border-gray-200 rounded-full animate-[ping_3s_linear_infinite] opacity-20"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
