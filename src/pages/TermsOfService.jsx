import React from 'react';
import { PageHero, FadeIn } from '../components/UIComponents';

const TermsOfService = () => (
  <div className="pt-20">
    <PageHero 
      title="Terms of Service" 
      subtitle="Last Updated: March 2026" 
      image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1920&q=80" 
    />

    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 text-gray-700 leading-relaxed">
        <FadeIn>
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">1. Acceptance of Terms</h2>
          <p className="mb-8">
            By accessing and using the Scovil Hotel & Guest House website, you agree to comply with and be bound by these Terms of Service. If you do not agree, please refrain from using our services.
          </p>

          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">2. Booking & Cancellation</h2>
          <p className="mb-4">Our standard booking policies are as follows:</p>
          <ul className="list-disc pl-6 mb-8 space-y-2">
            <li>Guests must be at least 18 years old to make a reservation.</li>
            <li>A valid government-issued ID is required at the time of check-in.</li>
            <li>Cancellations made less than 24 hours before check-in may incur a fee.</li>
            <li>Full payment is required as per the selected rate plan.</li>
          </ul>

          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">3. Guest Conduct</h2>
          <p className="mb-8">
            We strive to provide a peaceful environment for all our guests. We reserve the right to evict any individual who engages in illegal activities, causes a disturbance, or violates hotel policies without a refund.
          </p>

          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">4. Limitation of Liability</h2>
          <p className="mb-8">
            Scovil Hotel & Guest House is not responsible for any loss, theft, or damage to guest property during their stay. We recommend using the in-room safes for valuables.
          </p>

          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">5. Modifications</h2>
          <p className="mb-8">
            We reserve the right to modify these terms at any time. Continued use of the website after changes constitute acceptance of the new terms.
          </p>
        </FadeIn>
      </div>
    </section>
  </div>
);

export default TermsOfService;
