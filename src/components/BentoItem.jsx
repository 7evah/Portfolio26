import React from 'react';
import { motion } from 'framer-motion';
import { scaleIn } from '../utils/animations';

const BentoItem = ({ delay = 0, className = "bento-item", style, children }) => {
  return (
    <motion.div {...scaleIn(delay)} className={className} style={style}>
      {children}
    </motion.div>
  );
};

export default BentoItem;
