import React from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import ServicesGrid from '../components/sections/ServicesGrid';
import CTA from '../components/sections/CTA';
import { ShieldCheck, Factory, Layers, Building2, CheckCircle2, Warehouse } from 'lucide-react';

const Services = () => {
  return (
    <div className="pt-32 min-h-screen bg-white">
      {/* Hero Header */}
      <section className="bg-slate-50 py-24 border-b border-slate-100">
        <div className="container-custom">
          <SectionHeading 
            subtitle="Industrial & Decorative"
            title="Comprehensive Surface Experts"
            align="center"
          />
          <p className="max-w-3xl mx-auto text-gray-500 text-center text-xs md:text-sm font-bold uppercase tracking-[0.3em] leading-relaxed">
            From heavy-duty industrial facility coatings to luxury residential polished concrete, JK Concrete Solutions LLC delivers industrial-grade perfection.
          </p>
        </div>
      </section>

      {/* Main Services Grid */}
      <ServicesGrid />

      {/* Industrial Capabilities Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
               <div className="space-y-12">
                  <SectionHeading 
                    subtitle="Our Technical Approach"
                    title="Engineered for Performance"
                    align="left"
                  />
                  <div className="space-y-10">
                     {[
                       {
                         title: 'Polished Concrete',
                         icon: Layers,
                         desc: 'State-of-the-art diamond polishing to create high-gloss, low-maintenance flooring assets.'
                       },
                       {
                         title: 'Commercial Epoxy',
                         icon: Building2,
                         desc: 'High-build resin systems tailored for retail, showrooms, and healthcare environments.'
                       },
                       {
                         title: 'Industrial Armor',
                         icon: Factory,
                         desc: 'Chemical and impact resistant coatings for manufacturing and logistics centers.'
                       }
                     ].map((item, i) => (
                       <div key={i} className="flex gap-6 group">
                          <div className="w-16 h-16 bg-slate-50 border border-slate-100 flex items-center justify-center rounded-sm shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                             <item.icon size={28} className="text-secondary group-hover:text-white transition-colors" />
                          </div>
                          <div className="flex-grow pt-1">
                             <h4 className="text-xl font-black text-primary mb-2 uppercase tracking-tight">{item.title}</h4>
                             <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest leading-relaxed">{item.desc}</p>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12 lg:mt-0">
                  <div className="bg-slate-50 p-10 rounded-sm border border-slate-100 shadow-sm hover:border-secondary transition-all">
                     <h3 className="text-lg font-black text-primary mb-6 uppercase tracking-widest">Grinding Pros</h3>
                     <ul className="space-y-5">
                        {['Diamond Tooling', 'Dust Extraction', 'Floor Leveling', 'Surface Profiling'].map((task, i) => (
                          <li key={i} className="flex items-center gap-3 text-[10px] font-black text-primary uppercase tracking-[0.2em] leading-none">
                             <CheckCircle2 size={16} className="text-secondary" />
                             {task}
                          </li>
                        ))}
                     </ul>
                  </div>
                  <div className="bg-slate-50 p-10 rounded-sm border border-slate-100 shadow-sm hover:border-secondary transition-all">
                     <h3 className="text-lg font-black text-primary mb-6 uppercase tracking-widest">Coating Systems</h3>
                     <ul className="space-y-5">
                        {['100% Solids Epoxy', 'Polyaspartic Top', 'Anti-Slip Texture', 'Vapor Barriers'].map((task, i) => (
                          <li key={i} className="flex items-center gap-3 text-[10px] font-black text-primary uppercase tracking-[0.2em] leading-none">
                             <CheckCircle2 size={16} className="text-secondary" />
                             {task}
                          </li>
                        ))}
                     </ul>
                  </div>
                  <div className="bg-slate-50 p-10 rounded-sm border border-slate-100 shadow-sm hover:border-secondary transition-all">
                     <h3 className="text-lg font-black text-primary mb-6 uppercase tracking-widest">Industrial Prep</h3>
                     <ul className="space-y-5">
                        {['Oil Removal', 'Shot Blasting', 'Joint Sealing', 'Crack Injection'].map((task, i) => (
                          <li key={i} className="flex items-center gap-3 text-[10px] font-black text-primary uppercase tracking-[0.2em] leading-none">
                             <CheckCircle2 size={16} className="text-secondary" />
                             {task}
                          </li>
                        ))}
                     </ul>
                  </div>
                  <div className="bg-slate-50 p-10 rounded-sm border border-slate-100 shadow-sm hover:border-secondary transition-all">
                     <h3 className="text-lg font-black text-primary mb-6 uppercase tracking-widest">Assurance</h3>
                     <ul className="space-y-5">
                        {['Site Safety Plan', 'Quality Audit', 'Manufacturer Warranty', 'SWFL Insurance'].map((task, i) => (
                          <li key={i} className="flex items-center gap-3 text-[10px] font-black text-primary uppercase tracking-[0.2em] leading-none">
                             <CheckCircle2 size={16} className="text-secondary" />
                             {task}
                          </li>
                        ))}
                     </ul>
                  </div>
               </div>
            </div>
        </div>
      </section>

      <CTA />
    </div>
  );
};

export default Services;
