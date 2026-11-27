import React, { useEffect } from 'react';
import { Mail, Phone, MessageSquare, MapPin, Clock, ShieldCheck, ChevronRight } from 'lucide-react';

const ContactPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-yellow-100 text-yellow-800 font-extrabold text-xs uppercase tracking-wider mb-4 font-mono">
            Get In Touch
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-gray-950 tracking-tight mb-4">
            Contact <span className="text-ottam-yellow">OTTAM</span>
          </h1>
          <p className="text-gray-600 text-lg font-semibold leading-relaxed">
            Have questions, feedback, or need immediate ride assistance? We are here for you 24/7.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          {/* Card 1: Email */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-lg shadow-gray-100 hover:border-amber-400/50 transition-all flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-700 mb-6 group-hover:bg-ottam-yellow group-hover:text-black transition-colors">
                <Mail size={24} className="stroke-[2.5]" />
              </div>
              <h3 className="text-xl font-black text-gray-950 mb-2">Email Support</h3>
              <p className="text-gray-500 text-sm font-semibold leading-relaxed mb-6">
                Our support desk responds to queries within 2 hours.
              </p>
            </div>
            <div className="space-y-2 pt-4 border-t border-gray-100">
              <a href="mailto:support@ottam.in" className="block text-gray-900 font-bold text-sm hover:text-amber-600 transition-colors">
                support@ottam.in
              </a>
              <a href="mailto:info@ottam.in" className="block text-gray-500 font-semibold text-xs hover:text-amber-600 transition-colors">
                info@ottam.in
              </a>
            </div>
          </div>

          {/* Card 2: Phone */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-lg shadow-gray-100 hover:border-amber-400/50 transition-all flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-700 mb-6 group-hover:bg-ottam-yellow group-hover:text-black transition-colors">
                <Phone size={24} className="stroke-[2.5]" />
              </div>
              <h3 className="text-xl font-black text-gray-950 mb-2">24/7 Helpline</h3>
              <p className="text-gray-500 text-sm font-semibold leading-relaxed mb-6">
                Direct phone support for riders and active trips.
              </p>
            </div>
            <div className="space-y-2 pt-4 border-t border-gray-100">
              <a href="tel:+918006882674" className="block text-gray-900 font-bold text-sm hover:text-amber-600 transition-colors">
                1800-OTTAM-RIDE
              </a>
              <span className="block text-green-600 font-bold text-xs uppercase tracking-wider font-mono">
                ● Toll-Free & Live Now
              </span>
            </div>
          </div>

          {/* Card 3: Headquarters */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-lg shadow-gray-100 hover:border-amber-400/50 transition-all flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-700 mb-6 group-hover:bg-ottam-yellow group-hover:text-black transition-colors">
                <MapPin size={24} className="stroke-[2.5]" />
              </div>
              <h3 className="text-xl font-black text-gray-950 mb-2">Headquarters</h3>
              <p className="text-gray-500 text-sm font-semibold leading-relaxed mb-6">
                Operated by Zeyonex Technologies LLP across Kerala.
              </p>
            </div>
            <div className="pt-4 border-t border-gray-100">
              <p className="text-gray-900 font-bold text-sm">Kochi, Kerala, India</p>
              <p className="text-gray-500 font-semibold text-xs mt-0.5">Infopark & MG Road Hub</p>
            </div>
          </div>

        </div>

        {/* Contact Form & Information */}
        <div className="bg-white rounded-[2.5rem] border border-gray-200 shadow-xl p-8 sm:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-ottam-yellow font-mono font-extrabold text-xs uppercase tracking-widest">Send a Message</span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-950 tracking-tight mt-2 mb-4">
                We'd love to hear from you
              </h2>
              <p className="text-gray-600 font-semibold leading-relaxed mb-8">
                Fill out the quick form and our support executive will connect with you via email or phone call.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm font-bold text-gray-800">
                  <div className="w-2.5 h-2.5 rounded-full bg-ottam-yellow" />
                  <span>Prompt resolution for ride disputes and fare queries</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-bold text-gray-800">
                  <div className="w-2.5 h-2.5 rounded-full bg-ottam-yellow" />
                  <span>Driver onboarding verification inquiries</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-bold text-gray-800">
                  <div className="w-2.5 h-2.5 rounded-full bg-ottam-yellow" />
                  <span>Corporate and enterprise mobility tie-ups</span>
                </div>
              </div>
            </div>

            {/* Simulated interactive contact form */}
            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for reaching out to OTTAM. We will get back to you shortly.'); }} className="space-y-4 bg-gray-50 p-6 sm:p-8 rounded-3xl border border-gray-200">
              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-700 mb-1.5">Your Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Rahul Nair"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-700 mb-1.5">Phone or Email</label>
                <input 
                  type="text" 
                  required
                  placeholder="+91 98765 43210 or your@email.com"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-gray-700 mb-1.5">Message / Inquiry</label>
                <textarea 
                  rows={4}
                  required
                  placeholder="How can we help you today?"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200/50 transition-all resize-none"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-ottam-yellow hover:bg-[#F2CC00] text-black font-extrabold py-3.5 px-6 rounded-xl shadow-md transition-all text-sm uppercase tracking-wider font-mono cursor-pointer"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;
