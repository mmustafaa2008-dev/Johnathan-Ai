import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Calendar } from 'lucide-react';
import Button from '../ui/Button';
import bgImage from '../../assets/cta-bg.png';

const CTA = () => {
  return (
    <section className="py-24 bg-white" id="cta">
      <div className="container-custom">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-primary p-12 md:p-20 rounded-sm overflow-hidden relative shadow-2xl"
        >
          {/* Background Image Addition */}
          <div className="absolute inset-0 z-0">
             <img src={bgImage} alt="JK Concrete Finish" className="w-full h-full object-cover opacity-30 grayscale" />
             <div className="absolute inset-0 bg-primary/90" />
          </div>

          {/* Subtle Background Mark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none z-0">
            <h2 className="text-[12rem] md:text-[20rem] font-black uppercase leading-none whitespace-nowrap">JK CONCRETE</h2>
          </div>
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="text-center lg:text-left max-w-2xl">
              <span className="text-secondary font-black uppercase tracking-[0.4em] text-[10px] mb-6 inline-block">
                Industrial Durability Starts Here
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight tracking-tight uppercase">
                Ready for the <br />
                <span className="text-secondary">JK Concrete</span> Finish?
              </h2>
              <p className="text-white/50 text-xs md:text-sm font-bold uppercase tracking-[0.15em] max-w-xl leading-relaxed">
                Join high-end businesses and homeowners in Southwest Florida who trust JK Concrete Solutions LLC for flawless industrial coatings and stone-hard results.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 shrink-0 w-full lg:w-auto">
               <Button variant="secondary" size="lg" className="w-full sm:w-auto px-12 py-5 rounded-sm uppercase tracking-widest font-black text-xs">
                 <Calendar size={18} className="mr-3" />
                 Get Free Project Quote
               </Button>
               <Button variant="white" size="lg" className="w-full sm:w-auto px-12 py-5 rounded-sm uppercase tracking-widest font-black text-xs">
                 <Phone size={18} className="mr-3" />
                 +1 (239) 270-4267
               </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
