import React from 'react';
import DriverPartner from '../components/DriverPartner';
import TrustStats from '../components/TrustStats';
import FAQ from '../components/FAQ';

const DriversPage = () => {
  return (
    <div className="pt-20">
      <DriverPartner />
      <TrustStats />
      <FAQ />
    </div>
  );
};

export default DriversPage;
