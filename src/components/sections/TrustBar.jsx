import React from 'react';
import { motion } from 'framer-motion';

const TrustBar = () => {
  const partners = [
    'PRECISION GRINDING INC',
    'SWFL INDUSTRIAL CORP',
    'PLATINUM COATINGS LLC',
    'ELITE SURFACE PREP',
    'NAPLES LOGISTICS HUB',
    'JK INDUSTRIAL PARTNERS',
  ];

  return (
    <section className="py-12 bg-white border-b border-slate-100 overflow-hidden">
      <div className="container-custom">
        <p className="text-center text-[10px] font-black text-slate-300 uppercase tracking-[0.5em] mb-12">
          TRUSTED BY LEADERS IN INDUSTRIAL COATINGS
        </p>
        
        <div className="relative">
          <motion.div 
            className="flex items-center gap-12 md:gap-32 whitespace-nowrap"
            animate={{ x: [0, -1500] }}
            transition={{ 
              duration: 50, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {[...partners, ...partners, ...partners].map((name, index) => (
              <div key={index} className="flex-shrink-0 opacity-20 hover:opacity-100 transition-all duration-700 group">
                <span className="font-heading font-black text-xl md:text-2xl text-primary tracking-tighter group-hover:text-secondary">
                  {name}
                </span>
              </div>
            ))}
          </motion.div>
          
          {/* Fades for smooth edge */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
