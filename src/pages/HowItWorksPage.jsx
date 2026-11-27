import React from 'react';
import HowItWorks from '../components/HowItWorks';
import Features from '../components/Features';
import AppDownload from '../components/AppDownload';

const HowItWorksPage = () => {
  return (
    <div className="pt-20">
      <HowItWorks />
      <Features />
      <AppDownload />
    </div>
  );
};

export default HowItWorksPage;
