import React, { useState } from 'react';
import { Mail, Phone, Send } from 'lucide-react';
import { Linkedin, Github } from './Icons';
import MagneticButton from './MagneticButton';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', botcheck: false });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setStatus({ type: 'error', message: 'Please fill in all fields.' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const receivedOn = new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'medium',
        timeStyle: 'short',
      });

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '095d4189-7d04-4b38-844a-f46a237b36a6',
          botcheck: formData.botcheck,
          subject: `🚀 Portfolio enquiry from ${name}`,
          from_name: 'Dheeraj Portfolio',
          replyto: email,
          'Visitor Name': name,
          email,
          Message: message,
          Source: `Portfolio contact form (${window.location.hostname})`,
          'Received On': receivedOn,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setFormData({ name: '', email: '', message: '', botcheck: false });
        setStatus({ type: 'success', message: 'Message sent! I will reply soon.' });
      } else {
        setStatus({ type: 'error', message: 'Could not send. Please email me directly.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Could not send. Please email me directly.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-space px-6 md:px-10 border-t border-line">
      <div className="max-w-7xl mx-auto relative">
        <div className="mb-8 md:mb-10">
          <p className="text-xs font-mono font-semibold tracking-widest text-accent uppercase mb-3">06 / Get In Touch</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-ink">Contact</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 relative z-10">
          
          {/* Contact Info */}
          <div className="space-y-9">
            <p className="text-lg md:text-xl text-muted leading-relaxed max-w-md">
              Interested in working together or have a question? Feel free to reach out. I&apos;m currently open to new opportunities.
            </p>

            <div className="space-y-4">
              <a href="mailto:dheerajsingh7498@gmail.com" className="flex items-center gap-4 text-base md:text-lg font-medium text-ink hover:text-accent transition-colors group">
                <span className="w-11 h-11 bg-surface border border-line flex items-center justify-center rounded-full group-hover:bg-accent-soft group-hover:border-accent/40 group-hover:text-accent transition-colors">
                  <Mail size={19} />
                </span>
                dheerajsingh7498@gmail.com
              </a>
              
              <a href="tel:+917498537129" className="flex items-center gap-4 text-base md:text-lg font-medium text-ink hover:text-accent transition-colors group">
                <span className="w-11 h-11 bg-surface border border-line flex items-center justify-center rounded-full group-hover:bg-accent-soft group-hover:border-accent/40 group-hover:text-accent transition-colors">
                  <Phone size={19} />
                </span>
                +91-74985-37129
              </a>

              <a href="https://linkedin.com/in/singh-dheeraj-318573289" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-base md:text-lg font-medium text-ink hover:text-accent transition-colors group">
                <span className="w-11 h-11 bg-surface border border-line flex items-center justify-center rounded-full group-hover:bg-accent-soft group-hover:border-accent/40 group-hover:text-accent transition-colors">
                  <Linkedin size={19} />
                </span>
                LinkedIn Profile
              </a>

              <a href="https://github.com/dhirruusinghh-sys" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-base md:text-lg font-medium text-ink hover:text-accent transition-colors group">
                <span className="w-11 h-11 bg-surface border border-line flex items-center justify-center rounded-full group-hover:bg-accent-soft group-hover:border-accent/40 group-hover:text-accent transition-colors">
                  <Github size={19} />
                </span>
                GitHub Profile
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card-surface p-8 md:p-10 rounded-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="checkbox"
                name="botcheck"
                checked={formData.botcheck}
                onChange={(e) => setFormData({ ...formData, botcheck: e.target.checked })}
                className="hidden"
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <div>
                <label htmlFor="name" className="block text-[11px] font-mono font-semibold tracking-widest text-muted uppercase mb-2">Your Name</label>
                <input 
                  type="text" 
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full text-base border-b border-line-strong py-3 text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent transition-colors bg-transparent"
                  placeholder="Your name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-[11px] font-mono font-semibold tracking-widest text-muted uppercase mb-2">Your Email</label>
                <input 
                  type="email" 
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full text-base border-b border-line-strong py-3 text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent transition-colors bg-transparent"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-[11px] font-mono font-semibold tracking-widest text-muted uppercase mb-2">Message</label>
                <textarea 
                  id="message"
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full text-base border-b border-line-strong py-3 text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent transition-colors bg-transparent resize-none"
                  placeholder="Hello Dheeraj..."
                ></textarea>
              </div>

              {status.message && (
                <p className={`text-sm font-semibold ${status.type === 'success' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                  {status.message}
                </p>
              )}

              <MagneticButton className="w-full" strength={0.14}>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-accent hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed text-accent-ink py-4 rounded-full font-mono text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2 transition-colors"
                >
                  {isSubmitting ? 'Sending...' : <>Send Message <Send size={16} /></>}
                </button>
              </MagneticButton>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
