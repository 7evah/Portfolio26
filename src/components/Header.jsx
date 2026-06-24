import React from 'react';
import { motion } from 'framer-motion';

const Header = () => {
  return (
    <header className="header">
      <div className="container nav-container">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="logo"
        >
          <a href="#" style={{ color: 'white' }}>7eva.</a>
        </motion.div>
        
        <motion.nav 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Work</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </motion.nav>
      </div>
    </header>
  );
};

export default Header;
