import React from 'react';
import { Github, Twitter, Linkedin } from 'lucide-react';
import SocialLink from './SocialLink';

const socialLinks = [
  { icon: Github, href: '#' },
  { icon: Twitter, href: '#' },
  { icon: Linkedin, href: '#' },
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
          {socialLinks.map(({ icon, href }) => (
            <SocialLink key={icon.displayName} href={href} icon={icon} />
          ))}
        </div>
        <p>&copy; {new Date().getFullYear()} 7eva. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
