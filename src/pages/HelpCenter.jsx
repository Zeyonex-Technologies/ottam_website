import React, { useEffect } from 'react';
import { ArrowLeft, LifeBuoy, Mail, Phone, MessageSquare, HelpCircle, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HelpCenter = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const faqs = [
    { q: "How do I book a ride with OTTAM?", a: "Enter your pickup and destination locations in the OTTAM app, choose your vehicle type (Auto, Taxi, or 7-Seater), and tap 'Book Ride'. You'll see real-time driver details immediately." },
    { q: "What should I do if I forget an item in a cab?", a: "Go to your Ride History in the app, select the relevant trip, and tap 'Report Lost Item'. Our 24/7 team will contact your driver immediately." },
    { q: "How do cancellations work?", a: "You can cancel free of charge within 2-3 minutes of driver confirmation. After that, a standard cancellation fee may be applied to compensate the driver for their time." },
    { q: "What payment methods are supported?", a: "OTTAM supports UPI (Google Pay, PhonePe, Paytm), credit/debit cards, net banking, and cash payment directly to the driver partner." }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 hover:text-black hover:border-ottam-yellow hover:bg-amber-50/50 transition-all font-semibold shadow-sm text-sm group cursor-pointer"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm mb-10 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-ottam-yellow/10 rounded-full blur-2xl pointer-events-none" />
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/80 text-amber-900 text-xs font-bold tracking-wide uppercase mb-4">
            <LifeBuoy size={14} className="text-amber-700" />
            24/7 Support
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight mb-3">
            Help Center & Support
          </h1>
          <p className="text-sm text-gray-500 font-medium">
            Find answers to common questions or connect directly with our rider support team.
          </p>
        </div>

        {/* Quick Contact Options */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <a href="mailto:support@ottam.app" className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:border-ottam-yellow hover:shadow-md transition-all group">
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 mb-4 group-hover:bg-ottam-yellow group-hover:text-black transition-colors">
              <Mail size={20} />
            </div>
            <h3 className="font-bold text-gray-900 text-base mb-1">Email Support</h3>
            <p className="text-xs text-gray-500 mb-3">Response within 2 hours</p>
            <span className="text-amber-600 text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              support@ottam.app <ChevronRight size={14} />
            </span>
          </a>

          <a href="tel:+919895645675" className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:border-ottam-yellow hover:shadow-md transition-all group">
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 mb-4 group-hover:bg-ottam-yellow group-hover:text-black transition-colors">
              <Phone size={20} />
            </div>
            <h3 className="font-bold text-gray-900 text-base mb-1">Phone Line</h3>
            <p className="text-xs text-gray-500 mb-3">24/7 Toll-free assistance</p>
            <span className="text-amber-600 text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              1800-OTTAM-RIDE <ChevronRight size={14} />
            </span>
          </a>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 mb-4">
              <MessageSquare size={20} />
            </div>
            <h3 className="font-bold text-gray-900 text-base mb-1">In-App Chat</h3>
            <p className="text-xs text-gray-500 mb-3">Instant live rider support</p>
            <span className="text-xs font-bold text-gray-400">Available in OTTAM App</span>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <HelpCircle size={20} className="text-amber-600" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="p-5 rounded-2xl bg-gray-50 border border-gray-100">
                <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-2">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;

