import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'ABOUT', href: '#about' },
    { name: 'SKILLS', href: '#skills' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 py-4 ${isScrolled ? 'glass-panel shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center relative">
        <div className="flex-1">
          <a href="#" className={`text-2xl font-bold tracking-tighter transition-colors duration-300 ${isScrolled ? 'text-primary-black' : 'text-white'}`}>DHEERAJ.</a>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 justify-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={`text-sm font-semibold tracking-widest hover:text-spidy-red transition-colors duration-300 ${isScrolled ? 'text-primary-black' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Hire Me Button */}
        <div className="hidden md:flex flex-1 justify-end">
          <a href="#contact" className={`relative inline-flex h-10 active:scale-95 items-center justify-center px-6 py-2 overflow-hidden font-medium transition-all duration-300 rounded-full group hover:shadow-[0_0_20px_rgba(229,9,20,0.5)] ${isScrolled ? 'bg-primary-black text-white hover:bg-spidy-red' : 'bg-white text-primary-black hover:bg-spidy-red hover:text-white'}`}>
            <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-spidy-red group-hover:translate-x-0 ease">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </span>
            <span className="absolute flex items-center justify-center w-full h-full transition-all duration-300 transform group-hover:translate-x-full ease">Hire Me</span>
            <span className="relative invisible">Hire Me</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex flex-1 justify-end">
          <button 
            className={`transition-colors duration-300 ${isScrolled ? 'text-primary-black' : 'text-white'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-off-white border-b border-gray-200 py-4 px-6 flex flex-col gap-4 shadow-xl">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold tracking-widest text-primary-black py-2 border-b border-gray-100"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
