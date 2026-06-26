import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../utils/animations';

const AnimatedSectionTitle = ({ children, className = "section-title text-gradient" }) => {
  return (
    <motion.h2 {...fadeInUp} className={className}>
      {children}
    </motion.h2>
  );
};

export default AnimatedSectionTitle;
