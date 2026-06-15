import React from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import Button from '../components/ui/Button';
import Input, { TextArea } from '../components/ui/Input';
import contactPhoto from '../assets/contact-photo.png';

const Contact = () => {
  return (
    <div className="pt-32 min-h-screen bg-white">
      {/* Header */}
      <section className="relative py-32 border-b border-slate-100 overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img src={contactPhoto} alt="Contact JK Concrete" className="w-full h-full object-cover grayscale opacity-20" />
           <div className="absolute inset-0 bg-slate-50/90" />
        </div>
        
        <div className="container-custom relative z-10">
          <SectionHeading
            subtitle="Get In Touch"
            title="Professional Concrete Consultations"
            align="center"
          />
          <p className="max-w-3xl mx-auto text-gray-500 text-center text-xs md:text-sm font-bold uppercase tracking-[0.3em] leading-relaxed">
            Ready to transform your industrial or residential space? Contact JK Concrete Solutions LLC today for a specialized site audit and quote.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-black text-primary mb-10 uppercase tracking-tighter">Direct Contact</h2>
              <div className="space-y-12">
                <div className="flex gap-6">
                  <div className="w-16 h-16 bg-primary text-white flex items-center justify-center rounded-sm shrink-0">
                    <Phone size={28} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-secondary uppercase tracking-[0.3em] mb-1">Call Our Office</span>
                    <a href="tel:+12392704267" className="text-2xl font-black text-primary hover:text-secondary transition-colors tracking-tighter">+1 (239) 270-4267</a>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-16 h-16 bg-primary text-white flex items-center justify-center rounded-sm shrink-0">
                    <Mail size={28} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-secondary uppercase tracking-[0.3em] mb-1">Email Our Team</span>
                    <a href="mailto:Jonathan@jkconcretesolution.com" className="text-2xl font-black text-primary hover:text-secondary transition-colors tracking-tighter">Jonathan@jkconcretesolution.com</a>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-16 h-16 bg-primary text-white flex items-center justify-center rounded-sm shrink-0">
                    <Clock size={28} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-secondary uppercase tracking-[0.3em] mb-1">Service Hours</span>
                    <p className="text-xl font-black text-primary tracking-tight">MON — SAT: 8:00 AM - 6:00 PM</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-16 h-16 bg-primary text-white flex items-center justify-center rounded-sm shrink-0">
                    <MapPin size={28} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-secondary uppercase tracking-[0.3em] mb-1">HQ Location</span>
                    <p className="text-xl font-black text-primary tracking-tight">Southwest Florida: Naples & Fort Myers Area</p>
                  </div>
                </div>
              </div>

              <div className="mt-16 p-10 bg-slate-50 border border-slate-100 rounded-sm">
                <h4 className="text-xs font-black text-secondary uppercase tracking-[0.3em] mb-4">Elite Service Priority</h4>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-relaxed">
                  We prioritize high-demand industrial and commercial projects across Collier and Lee Counties. Our team is available for emergency joint repairs and expedited coatings upon request.
                </p>
              </div>
            </div>

            {/* Quote Form */}
            <div className="bg-white p-10 md:p-14 rounded-sm shadow-2xl border border-slate-100">
              <h3 className="text-2xl font-black text-primary mb-8 uppercase tracking-tighter">Request A Site Survey</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="FULL NAME" placeholder="John Doe" />
                  <Input label="EMAIL ADDRESS" placeholder="john@example.com" type="email" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="PHONE NUMBER" placeholder="(239) 000-0000" />
                  <Input label="PROJECT TYPE" placeholder="e.g. Concrete Polishing" />
                </div>
                <Input label="ESTIMATED SQUARE FOOTAGE" placeholder="e.g. 5,000 SQ FT" />
                <TextArea label="PROJECT DESCRIPTION" placeholder="Please describe your concrete solution requirements in detail..." rows={6} />

                <Button variant="secondary" size="lg" className="w-full py-6 rounded-sm uppercase tracking-[0.3em] font-black text-sm">
                  Submit Request
                </Button>
                <p className="text-center text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-4">
                  By submitting, you agree to being contacted by JK Concrete Solutions LLC.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[500px] w-full bg-slate-100 grayscale contrast-125 border-t border-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin size={48} className="text-primary/20 mx-auto mb-4" />
            <span className="text-[10px] font-black text-primary/30 uppercase tracking-[0.5em]">Service Area: Southwest Florida</span>
          </div>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114401.761750625!2d-81.8617538!3d26.1420358!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88dae19bc4f30f91%3A0xf6358c9735d122e2!2sNaples%2C%20FL!5e0!3m2!1sen!2sus!4v1713364500000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0, opacity: 0.6 }}
          allowFullScreen=""
          loading="lazy"
        />
      </section>
    </div>
  );
};

export default Contact;
