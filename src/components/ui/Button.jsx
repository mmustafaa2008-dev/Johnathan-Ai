import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick, 
  type = 'button',
  size = 'md' 
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-heading font-black uppercase tracking-widest transition-all duration-300 active:scale-95';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-opacity-90 shadow-lg',
    secondary: 'bg-secondary text-white hover:bg-opacity-90 shadow-lg',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
    white: 'bg-white text-primary hover:bg-gray-50 shadow-md',
    ghost: 'text-primary hover:bg-gray-100',
  };

  const sizes = {
    sm: 'px-5 py-2.5 text-xs',
    md: 'px-8 py-3.5 text-sm',
    lg: 'px-10 py-5 text-base',
  };

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};

export default Button;
