import React from 'react';
import portraitImage from '../assets/dheeraj-new-photo.jpg';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative">
      <div className="absolute right-0 top-20 w-64 h-64 bg-web-pattern opacity-10 pointer-events-none"></div>
      
      <p className="text-sm font-semibold tracking-widest text-gray-500 mb-2">BEHIND THE MASK</p>
      <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-16">DHEERAJ SINGH.</h2>
      
      <div className="flex flex-col md:flex-row gap-16 items-center">
        {/* Left Content */}
        <div className="flex-1 space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed">
          <p>
            I'm a Computer Science Engineering graduate focused on frontend development and modern web technologies.
          </p>
          <p>
            I enjoy transforming ideas into responsive, interactive and user-friendly web experiences.
          </p>
          
          <div className="pt-8">
            <h3 className="text-sm font-bold tracking-widest mb-4 uppercase">Primary Tech Stack</h3>
            <div className="flex flex-wrap gap-3">
              {['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Node.js', 'MongoDB', 'MySQL'].map(tech => (
                <span key={tech} className="px-4 py-2 rounded-full border border-gray-300 text-sm font-medium bg-white text-primary-black hover:border-spidy-red transition-colors">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        {/* Right Content */}
        <div className="flex-1 flex justify-center relative">
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-spidy-red p-2">
            <div className="w-full h-full rounded-full overflow-hidden border border-gray-200 bg-gray-100">
              <img src={portraitImage} alt="Dheeraj" className="w-full h-full object-cover object-[50%_25%]" />
            </div>
            
            {/* Web Pattern decorative ring */}
            <div className="absolute -inset-4 border border-dashed border-gray-300 rounded-full animate-[spin_30s_linear_infinite]"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
