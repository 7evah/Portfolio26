import React from 'react';
import { Code2, Cpu, Globe, Rocket } from 'lucide-react';
import AnimatedSectionTitle from './AnimatedSectionTitle';
import BentoItem from './BentoItem';
import TechStackItem from './TechStackItem';

const techStack = [
  { icon: Code2, label: 'React & Next.js' },
  { icon: Rocket, label: 'Framer Motion' },
  { icon: Cpu, label: 'Node.js & TS' },
  { icon: Globe, label: 'WebGL & Three.js' },
];

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <AnimatedSectionTitle>Overview</AnimatedSectionTitle>

        <div className="bento-grid">
          {/* Main Bio - Wide */}
          <BentoItem className="bento-item bento-wide">
            <h3 className="bento-title">The Architect</h3>
            <p style={{ fontSize: '1.25rem' }}>
              I craft high-end web applications that bridge the gap between premium aesthetic design and complex engineering. Specializing in React ecosystem, creative coding, and seamless interactions.
            </p>
          </BentoItem>

          {/* Stats - Normal */}
          <BentoItem
            delay={0.1}
            style={{ justifyContent: 'center', alignItems: 'center', background: 'var(--accent-color)' }}
          >
            <span style={{ fontSize: '4rem', fontWeight: 900, color: '#fff' }}>5+</span>
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Years Exp</span>
          </BentoItem>

          {/* Tech Stack - Tall */}
          <BentoItem delay={0.2} className="bento-item bento-tall">
            <h3 className="bento-title">Arsenal</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
              {techStack.map((item) => (
                <TechStackItem key={item.label} icon={item.icon} label={item.label} />
              ))}
            </div>
          </BentoItem>

          {/* Philosophy - Normal */}
          <BentoItem delay={0.3}>
            <h3 className="bento-title">Philosophy</h3>
            <p>Design is not just what it looks like and feels like. Design is how it works. Every pixel matters.</p>
          </BentoItem>

          {/* Location - Normal */}
          <BentoItem
            delay={0.4}
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}
          >
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)' }} />
            <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>San Francisco</span>
              <span style={{ color: 'rgba(255,255,255,0.8)' }}>CA, USA</span>
            </div>
          </BentoItem>
        </div>
      </div>
    </section>
  );
};

export default About;
