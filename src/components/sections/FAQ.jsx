import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, PhoneCall } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import ctaBg from '../../assets/cta-bg.png';

const faqs = [
  {
    question: 'How long does a typical epoxy flooring project take?',
    answer: 'Most residential garage epoxy projects are completed in 2 days. Industrial grinding and multi-layer coating systems may take 3-5 days depending on the square footage and technical requirements.',
  },
  {
    question: 'How soon can I walk or drive on my new concrete surface?',
    answer: 'For most epoxy and polished concrete systems, you can walk on the surface after 24 hours. We typically recommend waiting 72 hours before driving vehicles on a new epoxy floor to ensure full chemical cure.',
  },
  {
    question: 'Is polished concrete slippery when wet?',
    answer: 'Despite its high-gloss look, polished concrete is not inherently more slippery than other hard surfaces. We can add specialized anti-slip textures to our epoxy and sealer systems for added safety in high-traffic areas.',
  },
  {
    question: 'Do you offer a warranty on industrial coatings?',
    answer: 'Yes, JK Concrete Solutions LLC provides a comprehensive industrial-grade warranty on all professional installations, covering adhesion and material defects for your total peace of mind.',
  },
];

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={`mb-4 border-b border-slate-100 last:border-0`}>
      <button 
        onClick={onClick}
        className="flex justify-between items-center w-full text-left font-black text-lg text-primary hover:text-secondary transition-all py-6"
      >
        <span className="max-w-[85%] leading-tight uppercase tracking-tight">{question}</span>
        <div className={`shrink-0 w-8 h-8 rounded-sm flex items-center justify-center transition-all ${isOpen ? 'bg-secondary text-white' : 'bg-slate-100 text-primary'}`}>
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-8 text-slate-500 leading-relaxed font-bold text-[10px] uppercase tracking-widest">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-padding bg-white" id="faq">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <SectionHeading 
              subtitle="Technical FAQ"
              title="Expert Technical Information"
              align="left"
              className="mb-8"
            />
            <p className="text-slate-500 mb-10 leading-relaxed text-[11px] border-l-4 border-secondary pl-6 font-bold uppercase tracking-widest">
              "Excellence in concrete follows a strict technical process. Here are the answers to the most common industrial and residential surface questions."
            </p>
            
            <div className="relative group overflow-hidden rounded-sm shadow-xl aspect-video grayscale border border-slate-100">
              <img 
                src={ctaBg} 
                alt="JK Concrete Specialist" 
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors" />
            </div>
          </div>
          
          <div className="lg:col-span-7">
            <div>
              {faqs.map((faq, index) => (
                <FAQItem 
                  key={index} 
                  {...faq} 
                  isOpen={openIndex === index}
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                />
              ))}
            </div>
            
            <div className="mt-12 p-10 bg-primary rounded-sm text-white shadow-2xl relative overflow-hidden">
               <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                  <div className="flex-grow">
                    <h4 className="text-xl font-black mb-1 uppercase tracking-tight">Need a Site Survey?</h4>
                    <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em]">Our senior installers are available for SWFL site visits.</p>
                  </div>
                  <a 
                    href="tel:+12392704267" 
                    className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-secondary text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-sm hover:bg-white hover:text-primary transition-all shadow-xl"
                  >
                    <PhoneCall size={16} /> Contact Office
                  </a>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
