import React from 'react';
import Vehicles from '../components/Vehicles';
import Features from '../components/Features';
import LiveTracking from '../components/LiveTracking';
import Payment from '../components/Payment';
import RideHistory from '../components/RideHistory';

const ServicesPage = () => {
  return (
    <div className="pt-20">
      <Vehicles />
      <Features />
      <LiveTracking />
      <Payment />
      <RideHistory />
    </div>
  );
};

export default ServicesPage;
