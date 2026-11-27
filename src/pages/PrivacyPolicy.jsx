import React, { useState, useEffect } from 'react';
import { ArrowLeft, Shield, Lock, Eye, Bell, Database, Car, UserCheck, CreditCard, MapPin, FileCheck, AlertCircle, PhoneCall, CheckCircle2 } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';

const PrivacyPolicy = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialType = searchParams.get('type') === 'driver' ? 'driver' : 'rider';
  const [activeTab, setActiveTab] = useState(initialType);

  useEffect(() => {
    const type = searchParams.get('type');
    if (type === 'driver' || type === 'rider') {
      setActiveTab(type);
    }
  }, [searchParams]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchParams({ type: tab });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 hover:text-black hover:border-ottam-yellow hover:bg-amber-50/50 transition-all font-semibold shadow-sm text-sm group cursor-pointer"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        {/* Header Banner */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm mb-8 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-ottam-yellow/10 rounded-full blur-2xl pointer-events-none" />
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/80 text-amber-900 text-xs font-bold tracking-wide uppercase mb-4">
            <Shield size={14} className="text-amber-700" />
            Data Protection & Privacy
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-gray-500 font-medium">
            Effective Date: November 2026 • Operative Entity: Zeyonex Technologies LLP ("OTTAM")
          </p>

          {/* Interactive Role Switcher Tabs */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => handleTabChange('rider')}
              className={`flex-1 flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                activeTab === 'rider'
                  ? 'bg-black text-ottam-yellow shadow-lg shadow-black/10'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200/70 hover:text-gray-900'
              }`}
            >
              <UserCheck size={18} />
              <span>Customer / Rider Privacy</span>
            </button>

            <button
              onClick={() => handleTabChange('driver')}
              className={`flex-1 flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                activeTab === 'driver'
                  ? 'bg-black text-ottam-yellow shadow-lg shadow-black/10'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200/70 hover:text-gray-900'
              }`}
            >
              <Car size={18} />
              <span>Driver Partner Privacy</span>
            </button>
          </div>
        </div>

        {/* ===================== TAB 1: CUSTOMER / RIDER PRIVACY ===================== */}
        {activeTab === 'rider' && (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm space-y-8 text-gray-700 leading-relaxed text-sm sm:text-base animate-fadeIn">
            <div className="inline-block px-3 py-1 rounded-full bg-yellow-50 text-yellow-800 text-xs font-mono font-bold uppercase tracking-wider mb-2 border border-yellow-200/60">
              For OTTAM Riders & Customers
            </div>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                1. Rider Privacy Overview
              </h2>
              <p>
                At OTTAM, we respect our passengers' privacy. This policy outlines how personal details, trip coordinates, and payment records are handled when booking an Auto, Taxi Sedan, or 7-Seater via the OTTAM customer app or web platform.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                2. Information We Collect from Riders
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                    <Database size={16} className="text-amber-600" />
                    <span>Personal Information</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Full name, verified mobile phone number, email address, and emergency contact details for safety.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                    <MapPin size={16} className="text-amber-600" />
                    <span>Location Data</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Real-time GPS location collected while using the app to identify your pickup point, route mapping, and ETA estimation.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                    <CreditCard size={16} className="text-amber-600" />
                    <span>Payment & Invoicing</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Payment method preference (UPI, Wallet, Cash), trip fare receipts, and transaction reference numbers.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                    <PhoneCall size={16} className="text-amber-600" />
                    <span>In-App Contact Masking</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Direct phone numbers are masked when contacting drivers via the app to ensure your personal number remains private.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                3. How We Use Rider Information
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                <li>Connecting you seamlessly to the closest available Auto, Taxi, or 7-Seater driver.</li>
                <li>Live turn-by-turn tracking and journey status sharing with loved ones.</li>
                <li>Real-time transparent fare calculations without hidden charges.</li>
                <li>Emergency safety support and grievance escalation.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                4. What Information is Shared with Drivers
              </h2>
              <p>
                To complete your ride safely, the matched driver is shown:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                <li>Your first name.</li>
                <li>Your pickup location and chosen destination.</li>
                <li>Your passenger profile rating.</li>
              </ul>
              <p className="text-xs text-gray-500 font-semibold bg-gray-50 p-3 rounded-xl border border-gray-100">
                🔒 Note: Drivers never receive your email address, billing card details, or permanent address records.
              </p>
            </section>
          </div>
        )}

        {/* ===================== TAB 2: DRIVER PARTNER PRIVACY ===================== */}
        {activeTab === 'driver' && (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm space-y-8 text-gray-700 leading-relaxed text-sm sm:text-base animate-fadeIn">
            <div className="inline-block px-3 py-1 rounded-full bg-yellow-50 text-yellow-800 text-xs font-mono font-bold uppercase tracking-wider mb-2 border border-yellow-200/60">
              For OTTAM Driver Partners & Fleet Operators
            </div>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                1. Driver Partner Privacy Overview
              </h2>
              <p>
                OTTAM (Zeyonex Technologies LLP) values our driver partners. Because drivers provide commercial transport services, we collect professional credentials, continuous vehicle telematics, and payout bank data as required by transport regulations and safety compliance.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                2. Information We Collect from Driver Partners
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                    <FileCheck size={16} className="text-amber-600" />
                    <span>Licensing & KYC Verification</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Commercial Driving License (DL), Aadhaar/PAN, Police Clearance/Background checks, and driver portrait.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                    <Car size={16} className="text-amber-600" />
                    <span>Vehicle Compliance Documents</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Vehicle Registration Certificate (RC), commercial vehicle insurance, fitness certificate, and tourist/taxi permit.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                    <MapPin size={16} className="text-amber-600" />
                    <span>Continuous GPS Telematics</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    High-frequency GPS tracking when online/on-duty (even in background) to allocate nearest bookings, measure speed, and calculate distance.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                    <CreditCard size={16} className="text-amber-600" />
                    <span>Banking & Daily Payouts</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Bank Account Number, IFSC code, or registered UPI ID to process instant daily earnings and incentive payouts.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                3. Purpose of Processing Driver Data
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                <li>Fulfilling legal regulatory requirements set by the Motor Vehicles Department (MVD) & state transport guidelines.</li>
                <li>Matching rides according to proximity and driver availability status.</li>
                <li>Calculating fares, toll refunds, and processing driver earnings directly to your bank account.</li>
                <li>Monitoring driving safety metrics (overspeeding, harsh braking) to protect passengers and vehicles.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                4. What Information is Shared with Riders
              </h2>
              <p>
                When you accept a booking, the confirmed rider will see:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                <li>Your first name and driver photograph.</li>
                <li>Vehicle model, color, and registration plate number (e.g. KL 07 AB 1234).</li>
                <li>Your current driver rating and total completed trips.</li>
                <li>Your live vehicle location as you navigate towards the pickup spot.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                5. Background Location Access Disclosure
              </h2>
              <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 text-xs sm:text-sm text-amber-950 flex items-start gap-3">
                <AlertCircle size={20} className="text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <strong>Google Play Store Disclosure:</strong> The OTTAM Driver App collects location data from the time you go "Online" until you go "Offline", even when the app is closed or in the background, solely to enable automated dispatching, passenger navigation, and accurate fare meter calculation.
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ===================== COMMON SECTION: DATA RIGHTS & CONTACT ===================== */}
        <div className="mt-8 bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
              Data Security & User Rights
            </h2>
            <p>
              Whether you are a rider or driver partner, we will <strong>never</strong> sell or rent your personal information to third-party advertising brokers. You may request an export of your personal records or submit an account deletion request at any time.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
              Contact Our Grievance & Privacy Officer
            </h2>
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 text-sm space-y-1.5">
              <p className="font-bold text-gray-900">Zeyonex Technologies LLP</p>
              <p>Email: <a href="mailto:privacy@ottam.in" className="text-amber-600 font-semibold hover:underline">privacy@ottam.in</a> / <a href="mailto:support@ottam.in" className="text-amber-600 font-semibold hover:underline">support@ottam.in</a></p>
              <p>Helpline: +91 800-OTTAM-RIDE</p>
              <p className="text-xs text-gray-500 pt-1">Response Time: Within 24-48 business hours</p>
            </div>
          </section>
        </div>

      </div>
    </div>
  );
};

export default PrivacyPolicy;
