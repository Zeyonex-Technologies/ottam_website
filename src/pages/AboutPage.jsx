import React from 'react';
import About from '../components/About';
import WhyOttam from '../components/WhyOttam';
import TrustStats from '../components/TrustStats';
import Testimonials from '../components/Testimonials';

const AboutPage = () => {
  return (
    <div className="pt-20">
      <About />
      <WhyOttam />
      <TrustStats />
      <Testimonials />
    </div>
  );
};

export default AboutPage;
