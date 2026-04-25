import React, { useState } from 'react';
import { X, Play, Camera } from 'lucide-react';
import { SectionHeading, FadeIn, Button, PageHero } from '../components/UIComponents';
import { GALLERY_IMAGES } from '../data/siteData';

const CATEGORIES = ['All', 'Rooms', 'Dining', 'Wellness', 'Events'];

const Gallery = () => {
  const [lightbox, setLightbox] = useState(null);
  const [activeCat, setActiveCat] = useState('All');

  const filteredImages = activeCat === 'All' 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.cat === activeCat);

  return (
    <div className="pt-20">
      <PageHero 
        title="A Glimpse of Luxury" 
        subtitle="Our Visual Gallery" 
        image="https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=1920&q=80" 
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${activeCat === cat ? 'bg-amber-700 text-white shadow-lg' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((img, index) => (
              <FadeIn key={index} delay={index * 50}>
                <div 
                  className="relative group overflow-hidden rounded-sm cursor-pointer aspect-[4/3] shadow-lg"
                  onClick={() => setLightbox(img.url)}
                >
                  <img 
                    src={img.url} 
                    alt={img.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                    <span className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-2">{img.cat}</span>
                    <h4 className="text-white text-xl font-serif">{img.title}</h4>
                    <div className="mt-4 w-10 h-1 bg-amber-600 transition-all group-hover:w-20" />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="relative group rounded-sm overflow-hidden shadow-2xl aspect-video cursor-pointer">
                <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80" alt="Video Placeholder" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-all">
                  <div className="w-20 h-20 bg-amber-700 rounded-full flex items-center justify-center border-4 border-white/20 group-hover:scale-110 transition-transform">
                    <Play fill="white" size={32} className="text-white ml-1" />
                  </div>
                </div>
              </div>
            </FadeIn>
            <div>
              <SectionHeading title="A Cinematic Escape" subtitle="Virtual Video Tour" centered={false} light />
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Take a virtual journey through the Scovil Hotel. See our staff in action, our chefs at work, and the tranquil atmosphere that awaits you.
              </p>
              <div className="flex space-x-12">
                <div><h5 className="text-3xl font-serif font-bold text-amber-500">4K</h5><p className="text-xs uppercase tracking-widest text-gray-500 mt-1">Resolution</p></div>
                <div><h5 className="text-3xl font-serif font-bold text-amber-500">360°</h5><p className="text-xs uppercase tracking-widest text-gray-500 mt-1">Virtual Experience</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Camera className="w-16 h-16 text-amber-700 mx-auto mb-8" />
          <h2 className="text-3xl md:text-5xl font-serif mb-6 text-gray-900 uppercase tracking-tight">Share Your Scovil Moments</h2>
          <p className="text-gray-600 mb-10 text-lg">Follow us on social media and use <span className="text-amber-700 font-bold">#ScovilLuxury</span> to be featured.</p>
          <div className="flex justify-center space-x-4">
            <Button variant="dark" className="px-10">Follow Us</Button>
            <Button variant="outline" className="!border-gray-900 !text-gray-900 px-10">View Feed</Button>
          </div>
        </div>
      </section>

      {lightbox && (
        <div className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4 animate-fade-in" onClick={() => setLightbox(null)}>
          <button className="absolute top-6 right-6 text-white hover:text-amber-400 z-[210]">
            <X size={40} />
          </button>
          <img src={lightbox} alt="Gallery Full" className="max-w-full max-h-[90vh] object-contain rounded-sm" />
        </div>
      )}
    </div>
  );
};

export default Gallery;
