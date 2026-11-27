import React, { useState, useEffect } from 'react';
import { ArrowLeft, ShieldCheck, FileText, CheckCircle2, AlertCircle, Car, UserCheck, Banknote, ShieldAlert, BadgeCheck } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';

const TermsAndConditions = () => {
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
            <FileText size={14} className="text-amber-700" />
            Legal Agreement
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight mb-3">
            Terms & Conditions
          </h1>
          <p className="text-sm text-gray-500 font-medium">
            Last Updated: November 2026 • Operative Entity: Zeyonex Technologies LLP ("OTTAM")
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
              <span>Customer / Rider Terms</span>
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
              <span>Driver Partner Terms</span>
            </button>
          </div>
        </div>

        {/* ===================== TAB 1: CUSTOMER / RIDER TERMS ===================== */}
        {activeTab === 'rider' && (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm space-y-8 text-gray-700 leading-relaxed text-sm sm:text-base animate-fadeIn">
            <div className="inline-block px-3 py-1 rounded-full bg-yellow-50 text-yellow-800 text-xs font-mono font-bold uppercase tracking-wider mb-2 border border-yellow-200/60">
              For OTTAM Passengers & Customers
            </div>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                1. Acceptance of Terms
              </h2>
              <p>
                By downloading, registering, or booking rides via the OTTAM mobile applications or website, you agree to comply with these Rider Terms of Service and our Privacy Policy. If you do not agree, please discontinue using OTTAM services.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                2. User Eligibility & Account Safety
              </h2>
              <p>
                Riders must be at least 18 years old to create an OTTAM account. You agree to provide a valid phone number and accurate profile information. You are responsible for safeguarding your login credentials and OTP codes.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                3. Bookings, Fares & Payments
              </h2>
              <p>
                OTTAM acts as a technology intermediary connecting passengers with certified independent driver partners. Fares are calculated transparently based on distance, time, and vehicle category (Auto Rickshaw, Taxi Sedan, 7-Seater).
              </p>
              <div className="bg-amber-50/70 border border-amber-200/60 rounded-2xl p-4 text-sm text-amber-950 flex items-start gap-3">
                <CheckCircle2 size={18} className="text-amber-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Upfront Fares:</strong> Upfront estimated fares are presented before booking. Additional applicable toll fees, airport parking, or night surcharges are billed transparently on the final invoice.
                </span>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                4. Cancellations & Fees
              </h2>
              <p>
                Riders can cancel a requested ride without penalty within 2 to 3 minutes of driver confirmation. After this grace window, or if the driver has already arrived at the pickup location, a nominal cancellation fee may be applied to compensate the driver partner for fuel and travel time.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                5. Passenger Conduct & Vehicle Care
              </h2>
              <p>
                Passengers must treat drivers with mutual respect. Hazardous, inflammable, or unlawful materials are strictly prohibited. Causing intentional damage or soiling vehicle interiors will incur repair and sanitation charges.
              </p>
            </section>
          </div>
        )}

        {/* ===================== TAB 2: DRIVER PARTNER TERMS ===================== */}
        {activeTab === 'driver' && (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm space-y-8 text-gray-700 leading-relaxed text-sm sm:text-base animate-fadeIn">
            <div className="inline-block px-3 py-1 rounded-full bg-yellow-50 text-yellow-800 text-xs font-mono font-bold uppercase tracking-wider mb-2 border border-yellow-200/60">
              For OTTAM Driver Partners & Fleet Operators
            </div>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                1. Independent Contractor Relationship
              </h2>
              <p>
                Drivers operating on the OTTAM platform are independent commercial partners and contractors, not employees or direct agents of Zeyonex Technologies LLP. You maintain full autonomy over when you log on, accept bookings, and provide transport services.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                2. Licensing, Documents & Vehicle Fitness
              </h2>
              <p>
                Driver partners must furnish and maintain valid, unexpired statutory documents throughout their active registration:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                <li>Valid Commercial Driving License (DL) with transport endorsement.</li>
                <li>Commercial vehicle registration (RC), taxi/tourist permit, and active fitness certificate.</li>
                <li>Comprehensive commercial third-party and passenger insurance coverage.</li>
                <li>Pollution Under Control (PUC) certificate and police background clearance.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                3. Platform Fees, Payouts & Commission
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                    <Banknote size={16} className="text-amber-600" />
                    <span>Daily Payouts</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Completed trip earnings via digital payments (UPI/Card/Wallet) are reconciled and credited daily directly to the driver's registered bank account.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                    <BadgeCheck size={16} className="text-amber-600" />
                    <span>Transparent Service Fee</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    OTTAM deducts an agreed transparent platform service fee per trip to cover software maintenance, customer support, and routing infrastructure.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                4. Driver Code of Conduct & Fair Play
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-gray-600">
                <li><strong>No Extra Cash Demands:</strong> Drivers must not demand excess fares beyond the calculated app meter or toll fee.</li>
                <li><strong>Safe Driving:</strong> Obey traffic rules, speed limits, and seatbelt/helmet mandates. Driving under the influence (DUI) carries immediate lifetime termination.</li>
                <li><strong>Professional Decorum:</strong> Treat all passengers with courtesy without discrimination based on gender, religion, or community.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
                5. Account Deactivation & Penalties
              </h2>
              <div className="bg-red-50/70 border border-red-200/60 rounded-2xl p-4 text-xs sm:text-sm text-red-950 flex items-start gap-3">
                <ShieldAlert size={20} className="text-red-700 shrink-0 mt-0.5" />
                <div>
                  OTTAM reserves the right to suspend or permanently deactivate driver partner accounts in instances of document forgery, consistent safety violations, recurring unwarranted trip cancellations, or physical/verbal misconduct reported by passengers.
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ===================== COMMON LEGAL & GRIEVANCE SECTION ===================== */}
        <div className="mt-8 bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm space-y-6 text-gray-700 leading-relaxed text-sm sm:text-base">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
              Limitation of Liability & Jurisdiction
            </h2>
            <p>
              OTTAM provides the digital matching and dispatching network. To the maximum extent permitted by Indian law, Zeyonex Technologies LLP is not liable for indirect or consequential damages arising from unforeseen road incidents or third-party vehicle operational failures. All legal disputes are subject to the exclusive jurisdiction of the competent courts in Ernakulam/Kochi, Kerala.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
              Legal & Grievance Cell
            </h2>
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 text-sm space-y-1.5">
              <p className="font-bold text-gray-900">Zeyonex Technologies LLP - Legal & Compliance</p>
              <p>Email: <a href="mailto:legal@ottam.in" className="text-amber-600 font-semibold hover:underline">legal@ottam.in</a> / <a href="mailto:support@ottam.in" className="text-amber-600 font-semibold hover:underline">support@ottam.in</a></p>
              <p>Helpline: +91 800-OTTAM-RIDE</p>
            </div>
          </section>
        </div>

      </div>
    </div>
  );
};

export default TermsAndConditions;
