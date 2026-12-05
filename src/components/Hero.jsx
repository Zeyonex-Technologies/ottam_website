import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronRight, Star, Plus, Shield, Navigation } from 'lucide-react';

const Hero = () => {
  const [activeTab, setActiveTab] = useState('auto');
  const [pickup, setPickup] = useState('Perinthalmanna, Malappuram');
  const [drop, setDrop] = useState('');

  const bookingTabs = [
    { id: 'auto', label: 'Auto', icon: '🛺' },
    { id: 'taxi', label: 'Taxi', icon: '🚕' },
    { id: 'outstation', label: 'Outstation', icon: '🛣️' },
  ];

  const quickPicks = ['Calicut Airport (CCJ)', 'KIMS Al Shifa', 'Angadipuram Station', 'Manjeri'];

  // Left side animations
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 70, damping: 20 }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  // Car Animation Path - careful curve matching perspective
  // Using a viewbox of 800x500 for the right panel SVG
  // Path starts bottom-left and curves up to mid-right
  const routePath = "M 80 380 Q 250 400 450 250 T 680 150";

  return (
    <div id="ride" className="relative pt-32 pb-16 min-h-screen flex flex-col justify-center bg-[#fdfdfd] font-sans selection:bg-ottam-yellow selection:text-black">
      
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        {/* TOP SECTION: 2-Column Grid */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 items-center lg:items-stretch mb-10">
          
          {/* LEFT CONTENT */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-[45%] flex flex-col justify-center space-y-6 pt-4 lg:py-8 lg:pr-6"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeUpVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-50 border border-yellow-100 text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-slate-800 self-start shadow-sm shadow-yellow-100/50">
              <span className="w-2 h-2 rounded-full bg-ottam-yellow shadow-sm" />
              Smarter Rides. Simpler Journeys.
            </motion.div>
            
            {/* Headline */}
            <motion.h1 variants={fadeUpVariants} className="text-[2.75rem] sm:text-6xl lg:text-[4rem] font-extrabold text-[#1a1a1a] leading-[1.05] tracking-tight">
              Your Ride.<br/>
              Your <span className="relative inline-block whitespace-nowrap">
                Way.
                {/* Thick yellow highlight placed behind */}
                <span className="absolute bottom-1.5 left-0 w-full h-[0.4em] bg-ottam-yellow -z-10 rounded-sm" />
              </span>
            </motion.h1>
            
            {/* Description */}
            <motion.p variants={fadeUpVariants} className="text-base sm:text-lg text-slate-500 max-w-[440px] leading-relaxed font-medium">
              Book Auto, Taxi and Outstation rides with transparent pricing and verified drivers across Kerala. Fast pickups, reliable fares, no surprises.
            </motion.p>
            
            {/* CTAs */}
            <motion.div variants={fadeUpVariants} className="flex flex-col sm:flex-row gap-4 pt-2">
              <button className="bg-ottam-yellow text-black px-7 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#F2CC00] transition-colors shadow-lg shadow-ottam-yellow/25 cursor-pointer text-base">
                <Plus size={20} strokeWidth={3} /> Book a Ride
              </button>
              <button className="bg-white text-slate-700 border border-slate-200 px-7 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:border-slate-300 hover:bg-slate-50 transition-colors shadow-sm cursor-pointer text-base">
                Explore OTTAM <ChevronRight size={18} strokeWidth={2.5} />
              </button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div variants={fadeUpVariants} className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 text-[13px] font-bold text-slate-700">
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center"><CheckCircle2 size={12} className="text-green-600 stroke-[3]" /></div>
                Verified Drivers
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center"><div className="w-2 h-2 bg-amber-600 rounded-full" /></div>
                Transparent Pricing
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center"><Shield size={12} className="text-blue-600 stroke-[2.5]" /></div>
                Quick Booking
              </div>
            </motion.div>
          </motion.div>
          
          {/* RIGHT VISUAL */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-[55%] relative h-[400px] lg:h-auto lg:min-h-[500px] rounded-[24px] bg-[#F4F6F8] shadow-sm border border-slate-200 overflow-hidden"
          >
            {/* SVG Canvas for Map & Car */}
            {/* Using 100% width/height so it scales, but viewbox ensures aspect ratio scaling */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
              
              {/* Subtle Grid Lines */}
              <g stroke="#E2E8F0" strokeWidth="1" opacity="0.6">
                <line x1="0" y1="125" x2="800" y2="125" />
                <line x1="0" y1="250" x2="800" y2="250" />
                <line x1="0" y1="375" x2="800" y2="375" />
                <line x1="200" y1="0" x2="200" y2="500" />
                <line x1="400" y1="0" x2="400" y2="500" />
                <line x1="600" y1="0" x2="600" y2="500" />
              </g>

              {/* Base Road (Thick Light Gray/White) */}
              <path d={routePath} fill="none" stroke="#EAEFF4" strokeWidth="60" strokeLinecap="round" />
              
              {/* Road Borders */}
              <path d={routePath} fill="none" stroke="#D1D9E0" strokeWidth="62" strokeLinecap="round" opacity="0.3" />

              {/* Dashed Route Line (Yellow/Black) */}
              <path d={routePath} fill="none" stroke="#FFD700" strokeWidth="6" strokeDasharray="12 12" strokeLinecap="round" />
              <path d={routePath} fill="none" stroke="#1a1a1a" strokeWidth="6" strokeDasharray="0 12 12 0" strokeLinecap="round" />

              {/* Animated Progress Route Line (Optional subtle glow) */}
              <motion.path 
                d={routePath}
                fill="none"
                stroke="#10b981"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                opacity={0.6}
              />

              {/* Pickup Marker (SVG) */}
              <g transform="translate(80, 380)">
                <circle cx="0" cy="0" r="14" fill="white" />
                <circle cx="0" cy="0" r="10" fill="#1a1a1a" />
                <circle cx="0" cy="0" r="4" fill="#FFD700">
                  <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0;1" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="0" cy="0" r="4" fill="#FFD700" />
              </g>

              {/* Drop-off Marker (SVG) */}
              <g transform="translate(680, 150)">
                <circle cx="0" cy="0" r="14" fill="white" />
                <circle cx="0" cy="0" r="10" fill="#10B981" />
                <circle cx="0" cy="0" r="4" fill="white">
                  <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0;1" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="0" cy="0" r="4" fill="white" />
              </g>

              {/* SVG CAR ANIMATION */}
              {/* This ensures the car is perfectly aligned and scaled with the path */}
              <g>
                <animateMotion 
                  dur="4s" 
                  repeatCount="indefinite" 
                  path={routePath}
                  rotate="auto"
                />
                
                {/* The Car Graphic (Top-Down View) */}
                {/* Shifted so center of car is at 0,0 */}
                <g transform="translate(0, 0)">
                  {/* Shadow */}
                  <rect x="-18" y="-12" width="36" height="24" rx="6" fill="rgba(0,0,0,0.15)" />
                  {/* Body */}
                  <rect x="-16" y="-10" width="32" height="20" rx="5" fill="#FFD700" stroke="#1a1a1a" strokeWidth="2" />
                  {/* Windows / Roof details */}
                  <rect x="-6" y="-8" width="16" height="16" rx="2" fill="#1a1a1a" />
                  <rect x="-4" y="-6" width="12" height="12" rx="1" fill="#FFD700" />
                  {/* Headlights */}
                  <circle cx="14" cy="-7" r="2" fill="white" />
                  <circle cx="14" cy="7" r="2" fill="white" />
                  {/* Taillights */}
                  <circle cx="-14" cy="-7" r="1.5" fill="#EF4444" />
                  <circle cx="-14" cy="7" r="1.5" fill="#EF4444" />
                </g>
              </g>
            </svg>

            {/* HTML Overlays for Cards and Text (Easier for typography/styling) */}
            
            {/* Live Kerala Network Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm border border-slate-100 px-3 py-2 rounded-full shadow-sm flex items-center gap-2 pointer-events-none"
            >
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              <div className="flex gap-2 items-center">
                <p className="text-[11px] font-bold text-slate-800">Live Kerala Network</p>
                <div className="w-[1px] h-3 bg-slate-200"></div>
                <p className="text-[10px] text-slate-500 font-semibold tracking-wide">Perinthalmanna • Kozhikode • Kochi</p>
              </div>
            </motion.div>

            {/* Rating Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm border border-slate-100 px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5 pointer-events-none"
            >
              <Star size={12} className="text-ottam-yellow fill-ottam-yellow" />
              <span className="text-[11px] font-bold text-slate-800">4.9/5 Rating</span>
            </motion.div>

            {/* Pickup Label */}
            <div className="absolute left-[10%] bottom-[20%] lg:left-[5%] lg:bottom-[28%] bg-[#1a1a1a] text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-lg pointer-events-none transform -translate-y-full mb-4 z-10 whitespace-nowrap">
              Pickup: Perinthalmanna
            </div>

            {/* Drop Label */}
            <div className="absolute right-[5%] top-[25%] lg:right-[10%] lg:top-[25%] bg-white border border-slate-200 text-slate-800 text-[11px] font-bold px-3 py-1.5 rounded-full shadow-lg pointer-events-none transform -translate-y-full mb-4 z-10 whitespace-nowrap">
              Drop: Calicut Airport
            </div>

            {/* Fastest Pickup Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5, type: 'spring' }}
              className="absolute bottom-[4.5rem] left-6 bg-white border border-slate-100 p-2 rounded-[16px] shadow-lg flex items-center gap-3 pr-5 pointer-events-none"
            >
              <div className="w-10 h-10 bg-yellow-50 rounded-[12px] flex items-center justify-center text-lg border border-yellow-100">🛺</div>
              <div>
                <p className="text-[12px] font-bold text-slate-800">Fastest Pickup in 2 mins</p>
                <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Auto & Taxi nearby</p>
              </div>
            </motion.div>

            {/* Bottom Info Bar */}
            <div className="absolute bottom-4 inset-x-6 flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider pointer-events-none">
              <span className="flex items-center gap-1.5 opacity-80"><Navigation size={12}/> Clean, GPS-tracked fleet across 14 Kerala districts</span>
              <span className="opacity-80">Live GPS Active</span>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM SECTION: Booking Widget */}
        {/* Floating slightly over or immediately below to match the compact nature */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="w-full bg-white rounded-[24px] p-6 lg:p-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 z-30"
        >
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
            <div>
              <h3 className="text-2xl font-extrabold text-[#1a1a1a] tracking-tight">Where are you going?</h3>
              <p className="text-[13px] text-slate-500 mt-1 font-medium">Select ride category and enter your route for instant estimates</p>
            </div>
            
            {/* Ride Type Tabs */}
            <div className="flex bg-slate-50/80 p-1.5 rounded-[16px] border border-slate-200/60 w-full lg:w-auto self-start">
              {bookingTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 lg:flex-none flex items-center justify-center gap-2 px-5 py-2 rounded-xl text-[13px] font-bold transition-all cursor-pointer ${
                    activeTab === tab.id 
                      ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50' 
                      : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100/50'
                  }`}
                >
                  <span className="text-base leading-none block">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Row */}
          <div className="flex flex-col lg:flex-row gap-4">
            
            {/* Pickup */}
            <div className="flex-1 relative">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block ml-2">Pickup Location</label>
              <div className="relative flex items-center bg-slate-50/50 border border-slate-200 rounded-[16px] overflow-hidden focus-within:border-ottam-yellow focus-within:ring-1 focus-within:ring-ottam-yellow transition-all">
                <div className="pl-4">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full shadow-sm" />
                </div>
                <input 
                  type="text" 
                  placeholder="Enter pickup location" 
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="w-full bg-transparent border-0 py-3.5 px-3 text-[14px] font-bold text-slate-900 placeholder-slate-400 focus:ring-0 outline-none"
                />
              </div>
            </div>

            {/* Drop-off */}
            <div className="flex-1 relative">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block ml-2">Drop-off Destination</label>
              <div className="relative flex items-center bg-slate-50/50 border border-slate-200 rounded-[16px] overflow-hidden focus-within:border-black focus-within:ring-1 focus-within:ring-black transition-all">
                <div className="pl-4">
                  <div className="w-2.5 h-2.5 bg-black rounded-full shadow-sm" />
                </div>
                <input 
                  type="text" 
                  placeholder="Where to? (e.g. Calicut Airport, Manjeri)" 
                  value={drop}
                  onChange={(e) => setDrop(e.target.value)}
                  className="w-full bg-transparent border-0 py-3.5 px-3 text-[14px] font-bold text-slate-900 placeholder-slate-400 focus:ring-0 outline-none"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="flex items-end pt-2 lg:pt-0">
              <button className="w-full lg:w-auto bg-ottam-yellow text-black font-bold text-[14px] px-8 py-3.5 rounded-[16px] flex items-center justify-center gap-2 hover:bg-[#F2CC00] transition-colors shadow-sm cursor-pointer whitespace-nowrap">
                Find a Ride <ArrowRight size={18} className="stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Quick Picks */}
          <div className="flex flex-wrap items-center gap-2.5 mt-5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mr-1">Quick Picks:</span>
            {quickPicks.map((pick, idx) => (
              <button key={idx} className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer">
                {pick}
              </button>
            ))}
          </div>

        </motion.div>

      </div>
    </div>
  );
};

export default Hero;
