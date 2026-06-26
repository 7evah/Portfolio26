import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Globe, Rocket } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="section-title text-gradient"
        >
          Overview
        </motion.h2>

        <div className="bento-grid">
          {/* Main Bio - Wide */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bento-item bento-wide"
          >
            <h3 className="bento-title">The Architect</h3>
            <p style={{ fontSize: '1.25rem' }}>
              I craft high-end web applications that bridge the gap between premium aesthetic design and complex engineering. Specializing in React ecosystem, creative coding, and seamless interactions.
            </p>
          </motion.div>

          {/* Stats - Normal */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bento-item"
            style={{ justifyContent: 'center', alignItems: 'center', background: 'var(--accent-color)' }}
          >
            <span style={{ fontSize: '4rem', fontWeight: 900, color: '#fff' }}>5+</span>
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Years Exp</span>
          </motion.div>

          {/* Tech Stack - Tall */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bento-item bento-tall"
          >
            <h3 className="bento-title">Arsenal</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><Code2 color="var(--accent-light)"/> <span style={{ fontSize: '1.2rem' }}>React & Next.js</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><Rocket color="var(--accent-light)"/> <span style={{ fontSize: '1.2rem' }}>Framer Motion</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><Cpu color="var(--accent-light)"/> <span style={{ fontSize: '1.2rem' }}>Node.js & TS</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><Globe color="var(--accent-light)"/> <span style={{ fontSize: '1.2rem' }}>WebGL & Three.js</span></div>
            </div>
          </motion.div>

          {/* Philosophy - Normal */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bento-item"
          >
            <h3 className="bento-title">Philosophy</h3>
            <p>Design is not just what it looks like and feels like. Design is how it works. Every pixel matters.</p>
          </motion.div>

          {/* Location - Normal */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bento-item"
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundColor: 'var(--glass-bg)' }}
          >
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)' }} />
            <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>San Francisco</span>
              <span style={{ color: 'rgba(255,255,255,0.8)' }}>CA, USA</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
