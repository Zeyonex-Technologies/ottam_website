import React from 'react';
import Hero from '../components/Hero';
import TrustStats from '../components/TrustStats';
import Vehicles from '../components/Vehicles';
import LiveTracking from '../components/LiveTracking';
import AppDownload from '../components/AppDownload';
import Testimonials from '../components/Testimonials';

const HomePage = () => {
  return (
    <>
      <Hero />
      <TrustStats />
      <Vehicles />
      <LiveTracking />
      <AppDownload />
      <Testimonials />
    </>
  );
};

export default HomePage;
