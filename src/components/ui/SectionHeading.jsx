import React from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({ 
  title, 
  subtitle, 
  align = 'center', 
  className = '',
  light = false 
}) => {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={`flex flex-col gap-2 mb-12 ${alignmentClasses[align]} ${className}`}>
      {subtitle && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`font-heading font-semibold uppercase tracking-widest text-sm ${light ? 'text-gray-300' : 'text-secondary'}`}
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`text-4xl md:text-5xl lg:text-5xl font-heading font-black leading-[1.1] tracking-tight uppercase ${light ? 'text-white' : 'text-primary'}`}
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 60 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className={`h-1 !w-16 ${light ? 'bg-white' : 'bg-secondary'} mt-4`}
      />
    </div>
  );
};

export default SectionHeading;
