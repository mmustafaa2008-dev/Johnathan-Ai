import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Clock, Award, CheckSquare, Layers, Factory } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import whyChooseUsImg from '../../assets/why-choose-us.png';

const features = [
  {
    title: 'Industrial Durability',
    description: 'Our high-performance coatings are designed to withstand extreme heavy traffic and chemical wear.',
    icon: Factory,
  },
  {
    title: 'Precision Grinding',
    description: 'We use diamond grinding technology to ensure the perfect surface preparation for every install.',
    icon: Layers,
  },
  {
    title: 'Premium Finish',
    description: 'From matte to mirror-gloss, we deliver the exact aesthetic and sheen your project requires.',
    icon: Award,
  },
  {
    title: 'SWFL Licensed',
    description: 'Fully licensed and insured for Southwest Florida commercial and residential projects.',
    icon: CheckSquare,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading 
              subtitle="The JK Concrete Advantage"
              title="State-of-the-art Industrial Solutions"
              align="left"
            />
            <p className="text-gray-500 mb-8 max-w-xl leading-relaxed font-body font-medium">
              JK Concrete Solutions LLC provides Southwest Florida with top-tier concrete polishing and epoxy flooring. We combine industrial-grade materials with meticulous craftsmanship to transform your surfaces into durable works of art.
            </p>
            <div className="space-y-4">
              {[
                'Family Owned and Locally Operated',
                'Advanced Surface Preparation Technology',
                'Custom Epoxy & Decorative Designs',
                'Professional Southwest Florida Crew'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-sm bg-secondary/10 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  </div>
                  <span className="font-black text-primary uppercase tracking-widest text-[10px]">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 relative overflow-hidden rounded-sm shadow-xl aspect-video border border-slate-100 max-w-md">
              <img 
                src={whyChooseUsImg} 
                alt="Concrete Grinding" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 border-4 border-white/10" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-slate-50 border border-slate-100 hover:border-secondary transition-all group rounded-sm"
              >
                <div className="w-12 h-12 bg-white flex items-center justify-center mb-6 shadow-sm group-hover:bg-secondary transition-all">
                  <feature.icon size={24} className="text-secondary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-sm font-black text-primary mb-3 uppercase tracking-widest">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-[11px] font-medium leading-relaxed uppercase tracking-tight">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
