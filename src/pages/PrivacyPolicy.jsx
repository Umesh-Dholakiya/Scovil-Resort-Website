import React from 'react';
import { PageHero, FadeIn } from '../components/UIComponents';

const PrivacyPolicy = () => (
  <div className="pt-20">
    <PageHero 
      title="Privacy Policy" 
      subtitle="Last Updated: March 2026" 
      image="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1920&q=80" 
    />

    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 text-gray-700 leading-relaxed">
        <FadeIn>
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">1. Introduction</h2>
          <p className="mb-8">
            Welcome to Scovil Hotel & Guest House. We value your privacy and are committed to protecting your personal data. This Privacy Policy outlines how we collect, use, and safeguard your information when you visit our website or use our services.
          </p>

          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">2. Data We Collect</h2>
          <p className="mb-4">We may collect the following types of information:</p>
          <ul className="list-disc pl-6 mb-8 space-y-2">
            <li>Personal identification (Name, email address, phone number, etc.)</li>
            <li>Booking information (Check-in/out dates, room preferences)</li>
            <li>Payment details (Processed securely via third-party providers)</li>
            <li>Technical data (IP address, browser type, device information)</li>
          </ul>

          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">3. How We Use Your Data</h2>
          <p className="mb-4">The information we collect is used to:</p>
          <ul className="list-disc pl-6 mb-8 space-y-2">
            <li>Process and confirm your bookings</li>
            <li>Improve our website and customer service</li>
            <li>Send promotional emails and updates (if opted-in)</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">4. Data Security</h2>
          <p className="mb-8">
            We implement industry-standard security measures to protect your data from unauthorized access, alteration, or disclosure. However, no method of transmission over the internet is 100% secure.
          </p>

          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">5. Contact Us</h2>
          <p className="mb-8">
            If you have any questions about this Privacy Policy, please contact us at <span className="text-amber-700 font-bold">privacy@scovilhotel.com</span>.
          </p>
        </FadeIn>
      </div>
    </section>
  </div>
);

export default PrivacyPolicy;
