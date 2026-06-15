import React from 'react';
import Hero from '../components/sections/Hero';
import TrustBar from '../components/sections/TrustBar';
import ServicesGrid from '../components/sections/ServicesGrid';
import Process from '../components/sections/Process';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import Gallery from '../components/sections/Gallery';
import Testimonials from '../components/sections/Testimonials';
import CTA from '../components/sections/CTA';
import FAQ from '../components/sections/FAQ';

const Home = () => {
  return (
    <main>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <WhyChooseUs />
      <Process />
      <Gallery />
      <Testimonials />
      <CTA />
      <FAQ />
    </main>
  );
};

export default Home;
