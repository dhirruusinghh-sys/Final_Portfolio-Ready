import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-surface border-t border-line py-12 px-6 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="text-xl font-display font-extrabold tracking-tight text-ink mb-1">
            Dheeraj Singh<span className="text-accent">.</span>
          </h2>
          <p className="text-muted text-sm font-mono">
            Software Developer | Java &amp; Web Development
          </p>
        </div>

        <div className="flex gap-6">
          <a
            href="https://github.com/dhirruusinghh-sys"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-accent transition-colors text-xs font-mono font-semibold tracking-widest uppercase"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/singh-dheeraj-318573289"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-accent transition-colors text-xs font-mono font-semibold tracking-widest uppercase"
          >
            LinkedIn
          </a>
          <a
            href="mailto:dheerajsingh7498@gmail.com"
            className="text-muted hover:text-accent transition-colors text-xs font-mono font-semibold tracking-widest uppercase"
          >
            Email
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-line text-center md:text-left">
        <p className="text-muted text-xs font-mono">
          &copy; 2026 Singh Dheeraj Rajeev. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
