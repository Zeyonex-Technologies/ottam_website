import React, { useEffect } from 'react';
import { ArrowLeft, Cookie, ShieldCheck, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const CookiePolicy = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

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
            <Cookie size={14} className="text-amber-700" />
            Cookie Usage
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight mb-3">
            Cookie Policy
          </h1>
          <p className="text-sm text-gray-500 font-medium">
            Effective Date: November 2026 • Operative Entity: Zeyonex Technologies LLP ("OTTAM")
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-sm space-y-8 text-gray-700 leading-relaxed text-sm sm:text-base">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
              1. What Are Cookies?
            </h2>
            <p>
              Cookies are small text files stored on your browser or device by websites or mobile apps. They help the website remember your preferences, keep you logged in safely, and understand how people interact with our web platform.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
              2. How OTTAM Uses Cookies
            </h2>
            <ul className="space-y-2">
              <li className="flex items-start gap-2.5">
                <Check size={18} className="text-amber-600 shrink-0 mt-0.5" />
                <span><strong>Essential Cookies:</strong> Required to keep you authenticated and securely handle booking sessions.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check size={18} className="text-amber-600 shrink-0 mt-0.5" />
                <span><strong>Performance & Analytics:</strong> Help us measure load speeds and identify errors to improve responsiveness.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check size={18} className="text-amber-600 shrink-0 mt-0.5" />
                <span><strong>Preferences:</strong> Remember your language choices and theme settings.</span>
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span className="w-2 h-6 bg-ottam-yellow rounded-full inline-block" />
              3. Managing Cookie Preferences
            </h2>
            <p>
              You can modify your browser settings to decline or delete cookies at any time. Note that disabling essential cookies may impact the functionality and smooth booking experience on our platform.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;

