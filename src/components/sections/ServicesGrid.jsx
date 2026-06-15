import { motion } from 'framer-motion';
import { ArrowRight, Factory, Layers, Sparkles, Building2, ShieldCheck, Warehouse } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';

import img1 from '../../assets/hero-bg.png';
import img2 from '../../assets/about-photo.png';
import img3 from '../../assets/cta-bg.png';
import img4 from '../../assets/process-photo.png';
import img5 from '../../assets/why-choose-us.png';
import img6 from '../../assets/contact-photo.png';

const services = [
  {
    title: 'Industrial Epoxy',
    description: 'High-performance seamless coatings designed for the most demanding SWFL industrial environments.',
    icon: Factory,
    image: img1,
  },
  {
    title: 'Concrete Polishing',
    description: 'Diamond-ground mirror finishes that transform standard concrete into a high-end, low-maintenance asset.',
    icon: Layers,
    image: img2,
  },
  {
    title: 'Commercial Coatings',
    description: 'Durable and aesthetic floor solutions for retail, office, and hospitality spaces in SW Florida.',
    icon: Building2,
    image: img3,
  },
  {
    title: 'Decorative Staining',
    description: 'Custom concrete staining and acid washing to create unique, high-end artistic flooring results.',
    icon: Sparkles,
    image: img4,
  },
  {
    title: 'Surface Preparation',
    description: 'Professional-grade grinding and leveling to ensure the perfect foundation for any surface treatment.',
    icon: ShieldCheck,
    image: img5,
  },
  {
    title: 'Warehouse Solutions',
    description: 'Large-scale epoxy and joint repair for logistics centers and distribution facilities.',
    icon: Warehouse,
    image: img6,
  },
];

const ServicesGrid = () => {
  return (
    <section className="section-padding bg-slate-50" id="services">
      <div className="container-custom">
        <SectionHeading 
          subtitle="Our Concrete Expertise"
          title="Industrial & Commercial Grade Solutions"
          align="center"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white group rounded-sm border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-115"
                />
                <div className="absolute top-0 right-0 w-16 h-16 bg-primary flex items-center justify-center group-hover:bg-secondary transition-colors">
                  <service.icon size={28} className="text-white" />
                </div>
              </div>
              
              <div className="p-10">
                <h3 className="text-lg font-black mb-4 uppercase tracking-tight text-primary">
                  {service.title}
                </h3>
                <p className="text-gray-500 mb-8 text-xs font-medium leading-relaxed uppercase tracking-tight">
                  {service.description}
                </p>
                <div className="inline-flex items-center gap-3 text-primary font-black text-[10px] uppercase tracking-[0.2em] group-hover:text-secondary transition-colors">
                  Service Details
                  <ArrowRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
            <Button variant="secondary" size="lg" className="px-16 uppercase tracking-[0.3em] font-black text-xs rounded-sm shadow-xl">
                Get A Free Project Quote
            </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
