import React from 'react';
import { History, Check, Award } from 'lucide-react';
import { SectionHeading, FadeIn, PageHero } from '../components/UIComponents';
import { VALUES, MILESTONES } from '../data/siteData';

const About = () => (
  <div className="pt-20">
    <PageHero 
      title="Our Legacy of Luxury" 
      subtitle="About Scovil Hotel" 
      image="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80" 
    />

    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <FadeIn>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80" alt="Hotel" className="rounded-sm shadow-2xl" />
              <div className="absolute -bottom-10 -left-10 bg-amber-700 text-white p-10 hidden lg:block">
                <History size={48} className="mb-4 opacity-50" />
                <span className="text-5xl font-serif font-bold">20+</span>
                <p className="text-sm tracking-wider uppercase mt-2">Years of Service</p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <SectionHeading title="Hospitality is in Our DNA" subtitle="The Scovil Story" centered={false} />
            <p className="text-gray-600 leading-relaxed mb-6 text-lg">
              For over two decades, Scovil Hotel & Guest House has been a sanctuary of sophistication in Surat. We don't just offer rooms; we offer a refined lifestyle experience.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Our journey began with a simple commitment: to treat every guest as family. Today, that commitment remains unchanged, even as we've grown into one of the city's most prestigious properties.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3"><Check className="text-amber-700" /> <span className="font-medium">Hand-picked professional staff</span></div>
              <div className="flex items-center space-x-3"><Check className="text-amber-700" /> <span className="font-medium">Curated local experiences</span></div>
              <div className="flex items-center space-x-3"><Check className="text-amber-700" /> <span className="font-medium">Premium sustainable practices</span></div>
            </div>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 py-20 border-t border-gray-100">
          {VALUES.map((v, idx) => (
            <FadeIn key={idx} delay={idx * 100}>
              <div className="text-center group p-6 hover:bg-gray-50 transition-colors">
                <v.icon className="w-12 h-12 text-amber-700 mx-auto mb-6 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-bold mb-3">{v.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>

    <section className="py-24 bg-gray-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading title="Our Journey Through Time" subtitle="Milestones" light />
        <div className="relative mt-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-full bg-gray-800 hidden lg:block" />
          <div className="space-y-20 lg:space-y-0">
            {MILESTONES.map((m, idx) => (
              <div key={idx} className={`relative lg:flex items-center mb-16 ${idx % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="lg:w-1/2" />
                <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 bg-amber-700 rounded-full border-4 border-gray-900 z-10 hidden lg:flex items-center justify-center font-bold text-sm">
                  {m.year}
                </div>
                <div className={`lg:w-1/2 ${idx % 2 === 0 ? 'lg:pr-20' : 'lg:pl-20'}`}>
                  <FadeIn delay={idx * 100}>
                    <div className="bg-gray-800 p-8 rounded-sm hover:border-amber-600 border border-transparent transition-all">
                      <span className="text-amber-500 font-bold lg:hidden mb-2 block">{m.year}</span>
                      <h4 className="text-2xl font-serif font-bold mb-3">{m.title}</h4>
                      <p className="text-gray-400">{m.desc}</p>
                    </div>
                  </FadeIn>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto text-center px-4">
        <Award className="w-16 h-16 text-amber-700 mx-auto mb-8" />
        <h2 className="text-3xl md:text-5xl font-serif mb-8 text-gray-900">Recognized for Excellence</h2>
        <p className="text-gray-600 mb-10 text-lg">
          We are proud to have received numerous awards for our dedication to service, cleanliness, and overall guest satisfaction.
        </p>
        <div className="flex flex-wrap justify-center gap-10 opacity-30 grayscale hover:grayscale-0 transition-all">
          <div className="font-bold text-2xl tracking-tighter">TRIPADVISOR</div>
          <div className="font-bold text-2xl tracking-tighter">BOOKING.COM</div>
          <div className="font-bold text-2xl tracking-tighter">EXPEDIA</div>
          <div className="font-bold text-2xl tracking-tighter">GUJARAT TOURISM</div>
        </div>
      </div>
    </section>
  </div>
);

export default About;
