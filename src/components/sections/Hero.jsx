import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import Button from '../ui/Button';
import heroBg from '../../assets/hero-bg.png';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-white">
      {/* Background Image with Professional Industrial Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Polished Concrete Floor" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/75 md:bg-white/65" />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="h-[2px] w-8 bg-secondary" />
              <span className="text-secondary font-black uppercase tracking-[0.3em] text-xs md:text-sm">
                SW Florida Excellence
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-primary leading-[1.1] mb-8 tracking-tight uppercase">
              Southwest Florida’s <br /> 
              <span className="text-secondary">Concrete Specialists</span>
            </h1>

            <p className="text-lg md:text-xl text-dark-soft mb-10 max-w-2xl leading-relaxed font-body font-medium uppercase tracking-tight">
              Transforming residential, commercial, and industrial spaces with premium concrete polishing, epoxy coatings, and high-performance surface solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button variant="secondary" size="lg" className="shadow-2xl px-12 uppercase tracking-widest font-black text-xs">
                Request Free On-Site Consultation
              </Button>
              <Button variant="primary" size="lg" className="px-12 uppercase tracking-widest font-black text-xs">
                Learn More
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-gray-200">
              {[
                'Polishing & Grinding',
                'Fully Insured & Licensed',
                'Industrial Grade Materials'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-secondary shrink-0" />
                  <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Trust bar - Minimal Industrial Style */}
      <div className="absolute bottom-0 left-0 w-full bg-primary/5 border-t border-gray-100 py-8 hidden lg:block">
        <div className="container-custom flex justify-between items-center opacity-30 grayscale contrast-125">
           <span className="font-heading font-black text-xl tracking-tighter">NAPLES</span>
           <span className="font-heading font-black text-xl tracking-tighter">FORT MYERS</span>
           <span className="font-heading font-black text-xl tracking-tighter">CAPE CORAL</span>
           <span className="font-heading font-black text-xl tracking-tighter">MARCO ISLAND</span>
           <span className="font-heading font-black text-xl tracking-tighter">ESTERO</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
