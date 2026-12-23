import React, { useState } from 'react';
import { Mail, Phone, Send } from 'lucide-react';
import { Linkedin, Github } from './Icons';
import spidyCharacter from '../assets/spidy-character.png';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Please fill in all fields.');
      return;
    }
    // Simulate frontend validation & send
    setStatus('Message validated! (Backend integration pending)');
    setTimeout(() => setStatus(''), 3000);
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative">
      <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none hidden md:block">
        <img src={spidyCharacter} alt="Spidy" className="w-96 h-auto mix-blend-multiply" />
      </div>

      <div className="mb-16">
        <p className="text-sm font-semibold tracking-widest text-spidy-red mb-2">GET IN TOUCH</p>
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">CONTACT.</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
        
        {/* Contact Info */}
        <div className="space-y-10">
          <p className="text-xl text-gray-600 leading-relaxed max-w-md">
            Interested in working together or have a question? Feel free to reach out. I'm currently open to new opportunities.
          </p>

          <div className="space-y-6">
            <a href="mailto:dheerajsingh7498@gmail.com" className="flex items-center gap-4 text-lg font-medium hover:text-spidy-red transition-colors group">
              <span className="w-12 h-12 bg-gray-100 flex items-center justify-center rounded-full group-hover:bg-red-50 group-hover:text-spidy-red transition-colors">
                <Mail size={20} />
              </span>
              dheerajsingh7498@gmail.com
            </a>
            
            <a href="tel:+917498537129" className="flex items-center gap-4 text-lg font-medium hover:text-spidy-red transition-colors group">
              <span className="w-12 h-12 bg-gray-100 flex items-center justify-center rounded-full group-hover:bg-red-50 group-hover:text-spidy-red transition-colors">
                <Phone size={20} />
              </span>
              +91-74985-37129
            </a>

            <a href="https://linkedin.com/in/singh-dheeraj-318573289" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-lg font-medium hover:text-spidy-red transition-colors group">
              <span className="w-12 h-12 bg-gray-100 flex items-center justify-center rounded-full group-hover:bg-red-50 group-hover:text-spidy-red transition-colors">
                <Linkedin size={20} />
              </span>
              LinkedIn Profile
            </a>

            <a href="https://github.com/dhirruusinghh-sys" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-lg font-medium hover:text-spidy-red transition-colors group">
              <span className="w-12 h-12 bg-gray-100 flex items-center justify-center rounded-full group-hover:bg-red-50 group-hover:text-spidy-red transition-colors">
                <Github size={20} />
              </span>
              GitHub Profile
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-xs font-bold tracking-widest text-gray-500 uppercase mb-2">Your Name</label>
              <input 
                type="text" 
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full border-b-2 border-gray-200 py-3 focus:outline-none focus:border-spidy-red transition-colors bg-transparent"
                placeholder="Peter Parker"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-xs font-bold tracking-widest text-gray-500 uppercase mb-2">Your Email</label>
              <input 
                type="email" 
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full border-b-2 border-gray-200 py-3 focus:outline-none focus:border-spidy-red transition-colors bg-transparent"
                placeholder="peter@dailybugle.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-bold tracking-widest text-gray-500 uppercase mb-2">Message</label>
              <textarea 
                id="message"
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full border-b-2 border-gray-200 py-3 focus:outline-none focus:border-spidy-red transition-colors bg-transparent resize-none"
                placeholder="Hello Dheeraj..."
              ></textarea>
            </div>

            {status && (
              <p className={`text-sm font-semibold ${status.includes('pending') ? 'text-green-600' : 'text-spidy-red'}`}>
                {status}
              </p>
            )}

            <button 
              type="submit"
              className="w-full bg-primary-black hover:bg-spidy-red text-white py-4 rounded-md font-bold tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
            >
              Send Message <Send size={18} />
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
