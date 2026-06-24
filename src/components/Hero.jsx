import React from 'react';
import { motion } from 'framer-motion';
import { Hexagon, Sparkles, Triangle } from 'lucide-react';

const sentence = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      delay: 0.2,
      staggerChildren: 0.08,
    },
  },
};

const letter = {
  hidden: { opacity: 0, y: 50, rotateX: -90 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.6, ease: [0.2, 0.65, 0.3, 0.9] },
  },
};

const Hero = () => {
  const titleText = "CREATIVE";
  const titleText2 = "DEVELOPER";

  return (
    <section id="home" className="hero section">
      {/* Floating 3D-like icons */}
      <motion.div className="hero-floating-icon" style={{ top: '20%', left: '15%' }} animate={{ y: [0, 20, 0], rotate: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}>
        <Hexagon size={64} strokeWidth={1} />
      </motion.div>
      <motion.div className="hero-floating-icon" style={{ bottom: '25%', right: '15%' }} animate={{ y: [0, -30, 0], rotate: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}>
        <Triangle size={48} strokeWidth={1} />
      </motion.div>

      <div className="container">
        <div className="hero-content">
          <motion.h1 
            className="hero-title"
            variants={sentence}
            initial="hidden"
            animate="visible"
          >
            <span className="hero-title-line">
              {titleText.split("").map((char, index) => (
                <motion.span key={char + "-" + index} variants={letter} style={{ display: 'inline-block' }}>
                  {char}
                </motion.span>
              ))}
            </span>
            <span className="hero-title-line text-gradient-accent">
              {titleText2.split("").map((char, index) => (
                <motion.span key={char + "-" + index} variants={letter} style={{ display: 'inline-block' }}>
                  {char}
                </motion.span>
              ))}
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
            className="hero-subtitle"
          >
            I build digital experiences that are visually stunning and fundamentally robust. Turning complex problems into elegant, minimalist interfaces.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.5 }}
          >
            <a href="#contact" className="magnetic-btn">
              <span>Let's collaborate <Sparkles size={16} style={{ display: 'inline', marginLeft: '8px' }} /></span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
