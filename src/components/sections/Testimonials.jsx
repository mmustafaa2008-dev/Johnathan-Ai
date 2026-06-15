import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const testimonials = [
  {
    name: 'Michael Russo',
    role: 'Warehouse Manager, Naples',
    content: "The epoxy flooring job JK Concrete Solutions did for our 20,000 sq ft facility was impeccable. Their team worked over the weekend to minimize our downtime. The finish is industrial-grade and looks incredible.",
    image: 'https://ui-avatars.com/api/?name=Michael+Russo&rounded=true&background=0F172A&color=fff',
  },
  {
    name: 'Sarah Mendosa',
    role: 'Luxury Homeowner, Marco Island',
    content: "We wanted a modern, high-gloss polished concrete look for our patio and living area. JK Concrete delivered exactly what they promised. The diamond grinding process was clean and professional.",
    image: 'https://ui-avatars.com/api/?name=Sarah+Mendosa&rounded=true&background=0F172A&color=fff',
  },
  {
    name: 'Robert Cheng',
    role: 'Commercial Developer, Fort Myers',
    content: "Finding reliable concrete contractors in SWFL is tough. JK Concrete Solutions LLC stands out for their punctuality and technical knowledge. Their stone-hard integrity is exactly what we look for in partners.",
    image: 'https://ui-avatars.com/api/?name=Robert+Cheng&rounded=true&background=0F172A&color=fff',
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((current + 1) % testimonials.length);
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding bg-slate-50 relative overflow-hidden" id="testimonials">
      <div className="container-custom relative z-10">
        <SectionHeading 
          subtitle="Client Success"
          title="Verified Project Reviews"
          align="center"
        />
        
        <div className="relative max-w-5xl mx-auto mt-20 px-4">
          {/* Main Card */}
          <div className="bg-white relative p-10 md:p-20 rounded-sm border border-slate-100 shadow-2xl overflow-hidden">
             {/* Quote Background */}
             <div className="absolute top-10 right-10 text-primary opacity-5 select-none pointer-events-none">
               <Quote size={150} fill="currentColor" />
             </div>

             <AnimatePresence mode="wait">
               <motion.div
                 key={current}
                 initial={{ opacity: 0, x: 30 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -30 }}
                 transition={{ duration: 0.5 }}
                 className="flex flex-col items-center text-center relative z-10"
               >
                 <div className="flex justify-center gap-1.5 text-secondary mb-10">
                   {[...Array(5)].map((_, i) => <Star key={i} size={22} fill="currentColor" />)}
                 </div>
                 
                 <p className="text-xl md:text-3xl font-heading font-black text-primary leading-[1.3] mb-12 max-w-3xl uppercase tracking-tighter">
                   "{testimonials[current].content}"
                 </p>
                 
                 <div className="flex items-center gap-6">
                    <img 
                      src={testimonials[current].image} 
                      alt={testimonials[current].name} 
                      className="w-16 h-16 rounded-sm object-cover border border-slate-100 shadow-xl grayscale"
                    />
                    <div className="text-left">
                      <h4 className="font-black text-primary uppercase tracking-tight text-xl leading-none mb-1">
                        {testimonials[current].name}
                      </h4>
                      <p className="text-secondary font-black text-[10px] uppercase tracking-[0.3em]">
                        {testimonials[current].role}
                      </p>
                    </div>
                 </div>
               </motion.div>
             </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex justify-center items-center gap-8 mt-12">
            <button 
              onClick={prev}
              className="w-14 h-14 rounded-sm border border-slate-200 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-lg active:scale-95"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex gap-3">
              {testimonials.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 transition-all duration-500 rounded-full ${current === i ? 'w-12 bg-secondary' : 'w-3 bg-slate-200'}`}
                />
              ))}
            </div>
            <button 
              onClick={next}
              className="w-14 h-14 rounded-sm border border-slate-200 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-lg active:scale-95"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
