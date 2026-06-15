import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -10 } : {}}
      className={`bg-white rounded-lg overflow-hidden shadow-md transition-shadow hover:shadow-xl ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;
