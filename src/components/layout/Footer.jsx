import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, Phone, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-24 pb-12 overflow-hidden border-t border-white/5">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="flex flex-col gap-8">
            <Link to="/" className="flex flex-col group transition-all">
                <span className="text-2xl font-black leading-none tracking-tighter">
                  JK CONCRETE
                </span>
                <span className="text-[10px] font-bold text-secondary tracking-[0.3em] leading-none mt-1">
                  SOLUTIONS LLC
                </span>
            </Link>
            <p className="text-white/40 leading-relaxed text-xs font-medium uppercase tracking-widest">
              Southwest Florida's leading concrete polishing and industrial coating specialists. delivering durable, high-end surface solutions for commercial and residential properties.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center hover:bg-secondary transition-all border border-white/10 group">
                  <Icon size={18} className="text-white/60 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] font-black mb-8 uppercase tracking-[0.4em] text-secondary">Expertise</h4>
            <ul className="flex flex-col gap-5">
              {['Concrete Polishing', 'Epoxy Flooring', 'Industrial Coatings', 'Surface Prep', 'Project Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    to="/services" 
                    className="text-white/50 hover:text-white flex items-center gap-3 transition-colors text-[10px] font-bold uppercase tracking-[0.2em]"
                  >
                    <ArrowRight size={10} className="text-secondary" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-[10px] font-black mb-8 uppercase tracking-[0.4em] text-secondary">SW Florida Service</h4>
            <ul className="flex flex-col gap-5">
              {['Naples', 'Fort Myers', 'Cape Coral', 'Marco Island', 'Bonita Springs', 'Lehigh Acres'].map((item) => (
                <li key={item} className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-3">
                  <div className="w-1 h-1 bg-secondary rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-[10px] font-black mb-8 uppercase tracking-[0.4em] text-secondary">Get In Touch</h4>
            <ul className="flex flex-col gap-8">
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <Phone size={18} className="text-secondary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-secondary uppercase tracking-widest mb-1">Direct Line</span>
                  <a href="tel:+12392704267" className="text-white/80 text-[11px] font-bold hover:text-white transition-colors tracking-widest">+1 (239) 270-4267</a>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <Mail size={18} className="text-secondary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-secondary uppercase tracking-widest mb-1">Email Us</span>
                  <a href="mailto:Jonathan@jkconcretesolution.com" className="text-white/80 text-[11px] font-bold hover:text-white transition-colors lowercase tracking-tight">Jonathan@jkconcretesolution.com</a>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <ShieldCheck size={18} className="text-secondary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-secondary uppercase tracking-widest mb-1">Status</span>
                  <span className="text-white/80 text-[10px] font-bold uppercase tracking-widest">Licensed & Insured</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/30 text-[9px] font-bold uppercase tracking-[0.3em]">
            © {currentYear} JK Concrete Solutions LLC. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[9px] font-bold uppercase tracking-[0.3em] text-white/30">
            <a href="#" className="hover:text-secondary transition-colors">Privacy</a>
            <a href="#" className="hover:text-secondary transition-colors">Terms</a>
            <a href="#" className="hover:text-secondary transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
