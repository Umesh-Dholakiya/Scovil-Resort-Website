import React from 'react';
import { ArrowRight, HeartPulse } from 'lucide-react';
import { SectionHeading, FadeIn, Button, PageHero } from '../components/UIComponents';
import { MAIN_AMENITIES, DINING_EXPERIENCES, SPECIAL_SERVICES } from '../data/amenities';

const Amenities = () => (
  <div className="pt-20">
    <PageHero 
      title="World-Class Facilities" 
      subtitle="Amenities & Services" 
      image="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80" 
    />

    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="The Essentials" subtitle="Premium Standards" />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MAIN_AMENITIES.map((a, idx) => (
            <FadeIn key={idx} delay={idx * 100}>
              <div className="p-8 bg-gray-50 hover:bg-white border border-transparent hover:border-amber-600 transition-all shadow-sm hover:shadow-xl rounded-sm group">
                <a.icon className="w-12 h-12 text-amber-700 mb-8 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-gray-900 mb-4">{a.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{a.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>

    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading title="A Gastronomic Journey" subtitle="Signature Dining" />
        <div className="grid lg:grid-cols-2 gap-12">
          {DINING_EXPERIENCES.map((d, idx) => (
            <FadeIn key={idx} delay={idx * 150}>
              <div className="bg-white group overflow-hidden shadow-xl rounded-sm">
                <div className="h-80 overflow-hidden">
                  <img src={d.image} alt={d.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-10">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-3xl font-serif font-bold text-gray-900">{d.title}</h3>
                    <div className="bg-amber-100 text-amber-700 px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider">{d.time}</div>
                  </div>
                  <p className="text-gray-600 mb-8 leading-relaxed text-lg">{d.desc}</p>
                  <Button variant="ghost" className="!px-0">Explore Full Menu <ArrowRight size={18} className="ml-2" /></Button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>

    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading title="Rejuvenate & Revitalize" subtitle="Wellness Center" centered={false} />
            <p className="text-gray-600 mb-10 text-lg leading-relaxed">
              From our signature spa treatments to our high-performance fitness center, we provide everything you need to maintain your lifestyle and well-being while traveling.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {SPECIAL_SERVICES.map((s, idx) => (
                <div key={idx} className="flex space-x-4">
                  <div className="w-12 h-12 bg-amber-100 flex items-center justify-center rounded-sm flex-shrink-0">
                    <s.icon className="text-amber-700" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{s.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <FadeIn>
            <div className="relative">
              <img src="/spa_wellness.png" alt="Spa & Wellness" className="rounded-sm shadow-2xl" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 animate-pulse">
                <HeartPulse size={48} className="text-white" />
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>

    <section className="py-24 bg-amber-700 text-white text-center">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-serif mb-8 text-white">Need Something Special?</h2>
        <p className="text-amber-100 mb-10 text-lg">
          Our 24/7 concierge is here to arrange local tours, airport transfers, and personalized requests to make your stay unforgettable.
        </p>
        <Button variant="outline" className="!border-white hover:!bg-white hover:!text-amber-700 px-10 py-4">Call Reception Now</Button>
      </div>
    </section>
  </div>
);

export default Amenities;
