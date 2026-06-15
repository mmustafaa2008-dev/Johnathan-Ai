import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, ExternalLink } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

import img1 from '../../assets/why-choose-us.png';
import img2 from '../../assets/process-photo.png';
import img3 from '../../assets/cta-bg.png';
import img4 from '../../assets/about-photo.png';
import img5 from '../../assets/contact-photo.png';
import img6 from '../../assets/hero-bg.png';

const categories = ['All', 'Polished Concrete', 'Epoxy Flooring', 'Industrial', 'Decorative'];

const projects = [
  {
    id: 1,
    title: 'High-Gloss Industrial Polish',
    category: 'Polished Concrete',
    image: img1,
  },
  {
    id: 2,
    title: 'Commercial Warehouse Epoxy',
    category: 'Industrial',
    image: img2,
  },
  {
    id: 3,
    title: 'Artistic Stone Overlay',
    category: 'Decorative',
    image: img3,
  },
  {
    id: 4,
    title: 'Precision Garage Coating',
    category: 'Epoxy Flooring',
    image: img4,
  },
  {
    id: 5,
    title: 'Metalic Epoxy Retail Space',
    category: 'Decorative',
    image: img5,
  },
  {
    id: 6,
    title: 'Industrial Prep & Seal',
    category: 'Industrial',
    image: img6,
  },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section className="section-padding bg-white" id="gallery">
      <div className="container-custom">
        <SectionHeading 
          subtitle="Our Portfolio"
          title="Industrial Craftsmanship"
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-8 py-3 rounded-sm font-heading font-black uppercase tracking-[0.2em] text-[10px] transition-all duration-300 ${
                activeCategory === category 
                  ? 'bg-secondary text-white shadow-xl translate-y-[-2px]' 
                  : 'bg-slate-50 text-primary hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative h-[450px] overflow-hidden rounded-sm shadow-lg border border-slate-100"
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-10 text-center backdrop-blur-sm">
                  <span className="text-secondary font-heading font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">
                    {project.category}
                  </span>
                  <h4 className="text-white text-2xl font-black mb-8 uppercase tracking-tighter leading-none">
                    {project.title}
                  </h4>
                  <div className="flex gap-6">
                    <button className="w-14 h-14 bg-white/10 rounded-sm flex items-center justify-center text-white hover:bg-secondary transition-all border border-white/10 group-hover:translate-y-0 translate-y-4">
                      <Maximize2 size={24} />
                    </button>
                    <button className="w-14 h-14 bg-white/10 rounded-sm flex items-center justify-center text-white hover:bg-secondary transition-all border border-white/10 group-hover:translate-y-0 translate-y-4">
                      <ExternalLink size={24} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More Button */}
        <div className="mt-20 text-center">
          <p className="text-slate-400 mb-10 font-black uppercase tracking-[0.3em] text-[10px]">"Excellence forged in concrete & steel."</p>
          <button className="px-16 py-6 bg-primary text-white font-heading font-black uppercase tracking-[0.3em] text-xs rounded-sm hover:bg-secondary transition-all shadow-2xl">
            View Industrial Register
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
