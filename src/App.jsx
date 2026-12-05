import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Lazy loaded page components for optimal load performance
const HomePage = lazy(() => import('./pages/HomePage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage'));
const DriversPage = lazy(() => import('./pages/DriversPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'));
const HelpCenter = lazy(() => import('./pages/HelpCenter'));

const ROUTE_META = {
  '/': {
    title: 'OTTAM - Ride Smarter | Auto, Taxi & 7-Seater Booking in Kerala',
    description: 'Book Auto, Taxi, and 7-Seater rides across Perinthalmanna, Kozhikode, and Kerala with OTTAM. Transparent pricing, verified drivers, and live tracking.'
  },
  '/services': {
    title: 'Services & Fleet | OTTAM - Auto, Taxi Sedan & 7-Seater SUV',
    description: 'Explore OTTAM ride services: affordable Auto Rickshaws, AC Taxi Sedans, and spacious 7-Seater SUVs with upfront fares and live GPS tracking.'
  },
  '/how-it-works': {
    title: 'How It Works | OTTAM Ride Booking',
    description: 'Book an OTTAM ride in 6 simple steps: choose pickup, enter destination, pick your vehicle, view upfront fare, confirm, and track live.'
  },
  '/drivers': {
    title: 'Become a Driver Partner | Drive with OTTAM',
    description: 'Join OTTAM as a verified driver partner in Kerala. Enjoy flexible hours, higher earnings, fast daily payouts, and 24/7 driver support.'
  },
  '/about': {
    title: 'About Us | OTTAM by Zeyonex Technologies LLP',
    description: 'Learn about OTTAM, operated by Zeyonex Technologies LLP at HiLITE Business Park, Kozhikode. Modern, safe, and transparent mobility across Kerala.'
  },
  '/contact': {
    title: 'Contact Us | OTTAM Support & Headquarters',
    description: 'Contact OTTAM 24/7 rider and driver support via email (support@ottam.app), phone, or visit us at HiLITE Business Park, Kozhikode.'
  },
  '/faq': {
    title: 'FAQ & Help Center | OTTAM Ride',
    description: 'Find answers to frequently asked questions about booking rides, fares, cancellations, payments, and driver verification on OTTAM.'
  },
  '/help-center': {
    title: 'Help Center | OTTAM 24/7 Support',
    description: 'Get instant help for your OTTAM rides, lost items, fare queries, and account support.'
  },
  '/privacy-policy': {
    title: 'Privacy Policy | OTTAM Customer & Driver Privacy',
    description: 'Read OTTAM Privacy Policy for Riders and Driver Partners by Zeyonex Technologies LLP.'
  },
  '/terms-of-service': {
    title: 'Terms & Conditions | OTTAM Rider & Driver Terms',
    description: 'Read OTTAM Terms of Service for Customers and Driver Partners.'
  },
  '/cookie-policy': {
    title: 'Cookie Policy | OTTAM',
    description: 'Learn how OTTAM uses essential, analytics, and preference cookies on our web platform.'
  }
};

// Scroll to top and update document title, meta description & canonical URL on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const meta = ROUTE_META[pathname] || ROUTE_META['/'];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', `https://ottam-ride.web.app${pathname === '/' ? '/' : pathname}`);
  }, [pathname]);
  return null;
};

// Fallback loader preserving layout background
const PageLoader = () => (
  <div className="min-h-screen bg-white flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-4 border-amber-200 border-t-ottam-yellow animate-spin" />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="bg-white min-h-screen text-gray-900 font-sans relative flex flex-col justify-between">
        <Navbar />

        <main className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Main Suggested Pages */}
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/drivers" element={<DriversPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FAQPage />} />

              {/* Legal & Support Pages */}
              <Route path="/terms-of-service" element={<TermsAndConditions />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/cookie-policy" element={<CookiePolicy />} />
              <Route path="/help-center" element={<HelpCenter />} />

              {/* Fallback to Home */}
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
