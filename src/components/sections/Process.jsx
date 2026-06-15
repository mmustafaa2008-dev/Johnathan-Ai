import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck, Calendar, Paintbrush, ShieldCheck } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import processPhoto from '../../assets/process-photo.png';

const steps = [
  {
    title: 'Free Estimate',
    description: 'We conduct a detailed walk-through of your property to provide a comprehensive, transparent quote.',
    icon: ClipboardCheck,
  },
  {
    title: 'Precise Planning',
    description: 'Color selection and scheduling that fits your timeline. We prepare every surface for flawless results.',
    icon: Calendar,
  },
  {
    title: 'Expert Execution',
    description: 'Our skilled craftsmen apply premium coatings using the latest techniques for a perfect finish.',
    icon: Paintbrush,
  },
  {
    title: 'Quality Inspection',
    description: 'A final walk-through with you to ensure every detail meets our high standards and your satisfaction.',
    icon: ShieldCheck,
  },
];

const Process = () => {
  return (
    <section className="section-padding relative overflow-hidden" id="process">
      {/* Background Image Addition */}
      <div className="absolute inset-0 z-0">
          <img src={processPhoto} alt="Concrete Process" className="w-full h-full object-cover opacity-20 grayscale" />
          <div className="absolute inset-0 bg-slate-50/90" />
      </div>

      <div className="container-custom relative z-10">
        <SectionHeading 
          subtitle="How We Work"
          title="Our Success Process"
          align="center"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative h-full"
            >
              <div className="bg-white p-10 rounded-md border border-gray-100 flex flex-col items-center text-center h-full transition-all duration-300 hover:shadow-xl group">
                <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-8 group-hover:bg-secondary transition-all duration-500">
                  <step.icon className="text-primary group-hover:text-white" size={28} />
                </div>
                
                <span className="text-secondary font-heading font-black text-6xl opacity-10 absolute top-4 right-6">
                  {index + 1}
                </span>

                <h4 className="text-lg font-black mb-4 text-primary uppercase tracking-tight">
                  {step.title}
                </h4>
                <p className="text-gray-500 leading-relaxed font-medium text-xs">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
