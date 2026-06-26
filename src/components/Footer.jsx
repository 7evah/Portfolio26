import React from 'react';
import { Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
          <a href="https://github.com/7evah" aria-label="GitHub" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
            <Github size={20} />
          </a>
          <a href="https://twitter.com" aria-label="Twitter" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
            <Twitter size={20} />
          </a>
          <a href="https://linkedin.com" aria-label="LinkedIn" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
            <Linkedin size={20} />
          </a>
        </div>
        <p>© {new Date().getFullYear()} 7eva. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
