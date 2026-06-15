import React from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import { Award, Users, CheckCircle, ShieldCheck, Clock, Factory, Layers } from 'lucide-react';
import Button from '../components/ui/Button';
import aboutPhoto from '../assets/about-photo.png';

const About = () => {
  return (
    <div className="pt-32 min-h-screen bg-white">
      {/* Hero Header */}
      <section className="bg-slate-50 py-24 border-b border-slate-100">
        <div className="container-custom">
          <SectionHeading 
            subtitle="Our Company Story"
            title="SW Florida's Leading Concrete Experts"
            align="center"
          />
          <p className="max-w-3xl mx-auto text-gray-500 text-sm md:text-base text-center font-bold uppercase tracking-widest leading-relaxed">
            JK Concrete Solutions LLC is the gold standard for residential and industrial concrete excellence in Southwest Florida.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <img 
                src={aboutPhoto} 
                alt="JK Concrete Project" 
                className="rounded-sm shadow-2xl border border-slate-100 relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-secondary flex items-center justify-center rounded-sm shadow-2xl z-20 hidden md:flex">
                 <div className="text-center text-white p-4">
                    <span className="block text-4xl font-black leading-none mb-2">SWFL</span>
                    <span className="text-[10px] uppercase font-black tracking-widest leading-none">PREMIER TEAM</span>
                 </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-black text-primary mb-8 uppercase tracking-tighter">Our Commitment to Excellence</h2>
              <p className="text-gray-500 mb-8 leading-relaxed font-bold text-xs uppercase tracking-widest">
                Based in Naples and serving all of Southwest Florida, JK Concrete Solutions LLC was founded on a simple principle: **Indestructible Quality**. We specialize in high-performance surface treatments that combine industrial strength with a sleek, modern aesthetic.
              </p>
              <p className="text-gray-400 mb-10 leading-relaxed font-medium text-xs uppercase tracking-widest">
                Whether it is a heavy-duty industrial warehouse or a high-end luxury garage, we deliver the same meticulous attention to detail. Our crews are experts in diamond grinding, epoxy chemistry, and decorative concrete art.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { label: 'Fully Licensed', icon: ShieldCheck },
                  { label: 'SWFL Localized', icon: Award },
                  { label: 'Industrial Grade', icon: Factory },
                  { label: 'Efficient Crew', icon: Clock }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-5 bg-slate-50 rounded-sm border border-slate-100 group hover:border-secondary transition-all">
                    <item.icon className="text-secondary group-hover:scale-110 transition-transform" size={24} />
                    <span className="font-black text-primary uppercase tracking-[0.2em] text-[10px]">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom text-center">
           <SectionHeading 
             subtitle="Core Principles"
             title="The Values That Guide Us"
             align="center"
             light={true}
           />
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
             {[
               {
                 title: 'Proven Innovation',
                 desc: 'We use the latest resin-based chemistry and diamond grinding tools to deliver cutting-edge results.',
                 icon: Layers
               },
               {
                 title: 'Professional Trust',
                 desc: 'Our Southwest Florida clients rely on our timeliness, cleanliness, and specialized expertise.',
                 icon: Users
               },
               {
                 title: 'Unrivaled Durability',
                 desc: 'We do not just coat floors; we create structural assets that last a lifetime.',
                 icon: CheckCircle
               }
             ].map((val, i) => (
               <div key={i} className="p-12 border border-white/5 bg-white/[0.02] rounded-sm hover:bg-white/5 transition-all group flex flex-col items-center">
                 <val.icon className="text-secondary mb-8 group-hover:scale-110 transition-transform" size={48} />
                 <h3 className="text-lg font-black uppercase mb-4 tracking-widest">{val.title}</h3>
                 <p className="text-white/40 text-[11px] font-bold uppercase tracking-widest leading-relaxed ">{val.desc}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-white">
        <div className="container-custom text-center">
           <h2 className="text-4xl md:text-5xl font-black text-primary mb-10 uppercase tracking-tighter">Ready to Perfect Your Floors?</h2>
           <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Button variant="secondary" size="lg" className="px-14 uppercase tracking-[0.3em] font-black text-xs rounded-sm shadow-xl">
                Get A Free Consultation
              </Button>
              <Button variant="primary" size="lg" className="px-14 uppercase tracking-[0.3em] font-black text-xs rounded-sm shadow-xl">
                View Full Portfolio
              </Button>
           </div>
        </div>
      </section>
    </div>
  );
};

export default About;
