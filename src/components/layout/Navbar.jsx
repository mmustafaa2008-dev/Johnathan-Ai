import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Concrete Polishing', path: '/services' },
    { name: 'Epoxy Flooring', path: '/services' },
    { name: 'Industrial Solutions', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="fixed w-full z-50">
      {/* Top bar - Professional SW Florida Integrity */}
      <div className="bg-primary text-white py-2 hidden md:block border-b border-white/5">
        <div className="container-custom flex justify-between items-center text-[10px] font-black tracking-widest uppercase">
          <div className="flex items-center gap-6">
            <a href="tel:+12392704267" className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Phone size={12} className="text-secondary" />
              +1 (239) 270-4267
            </a>
            <div className="flex items-center gap-2">
              <span className="text-secondary">Premium Quality</span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} size={8} fill="currentColor" className="text-secondary" />)}
              </div>
              <span>Expert Craftsmanship</span>
            </div>
          </div>
          <div>
            <span>SW Florida's Leading Concrete Specialist</span>
          </div>
        </div>
      </div>

      <nav 
        className={`transition-all duration-500 ${
          isScrolled ? 'bg-white shadow-xl py-3' : 'bg-white/95 backdrop-blur-lg py-5'
        }`}
      >
        <div className="container-custom flex items-center justify-between">
          {/* Logo - Sleek Text Branding */}
          <Link to="/" className="flex items-center gap-2 shrink-0 group">
             <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-black text-primary leading-none tracking-tighter group-hover:text-secondary transition-colors">
                  JK CONCRETE
                </span>
                <span className="text-[10px] font-bold text-secondary tracking-[0.3em] leading-none mt-1">
                  SOLUTIONS LLC
                </span>
             </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-heading font-black text-[11px] uppercase tracking-[0.2em] transition-all hover:text-secondary hover:translate-y-[-1px] ${
                  location.pathname === link.path ? 'text-secondary' : 'text-primary'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <Button variant="secondary" size="sm" className="rounded-sm px-6 font-black uppercase text-[10px] tracking-[0.2em]">
              Request Quote
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden p-2 text-primary"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="container-custom py-10 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="font-heading font-black text-lg uppercase tracking-widest text-primary hover:text-secondary transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="flex flex-col gap-6 mt-6 border-t border-gray-100 pt-8">
                  <a 
                    href="tel:+12392704267" 
                    className="flex items-center gap-3 font-heading font-black text-xl text-primary"
                  >
                    <Phone size={24} className="text-secondary" />
                    (239) 270-4267
                  </a>
                  <Button variant="secondary" className="w-full py-5 rounded-sm uppercase tracking-widest font-black text-xs">
                    Get Free Estimate
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
