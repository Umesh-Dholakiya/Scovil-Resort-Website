import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronLeft, ChevronRight, Check, ArrowRight, Star
} from 'lucide-react';
import { Button, SectionHeading, FadeIn } from '../components/UIComponents';
import { ROOMS } from '../data/rooms';
import { MAIN_AMENITIES } from '../data/amenities';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80',
    title: 'Experience Comfort & Luxury',
    subtitle: 'Nestled in the heart of Surat, Scovil Hotel offers an unparalleled blend of traditional hospitality and modern elegance.',
  },
  {
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1920&q=80',
    title: 'A Sanctuary of Serenity',
    subtitle: 'Discover meticulously designed spaces that promise tranquility and rejuvenation during your stay.',
  },
  {
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80',
    title: 'Where Memories Are Made',
    subtitle: 'From intimate gatherings to grand celebrations, every moment at Scovil becomes a cherished memory.',
  },
];

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rajesh Patel',
    rating: 5,
    text: 'An absolutely magnificent stay! The staff went above and beyond to make our anniversary special.',
    date: 'March 2026',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    rating: 5,
    text: 'Best hotel experience in Surat. The attention to detail is remarkable.',
    date: 'February 2026',
  },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div className="overflow-x-hidden">
      {/* 1. Hero Slider */}
      <section className="relative h-screen w-full overflow-hidden">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
          </div>
        ))}

        <div className="relative z-20 h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <FadeIn>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 leading-tight">
                {HERO_SLIDES[currentSlide].title}
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                {HERO_SLIDES[currentSlide].subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button>Book Your Stay</Button>
                </Link>
                <Link to="/rooms">
                  <Button variant="outline">Explore Rooms</Button>
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>

        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full text-white transition-all">
          <ChevronLeft size={24} />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full text-white transition-all">
          <ChevronRight size={24} />
        </button>
      </section>

      {/* 2. About Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80" alt="About" className="rounded-sm shadow-2xl" />
                <div className="absolute -bottom-8 -right-8 bg-amber-700 text-white p-8 hidden md:block">
                  <span className="text-5xl font-serif font-bold">20+</span>
                  <p className="text-sm tracking-wider uppercase mt-2 font-bold">Years of Service</p>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={200}>
              <SectionHeading title="A Legacy of Hospitality" subtitle="Scovil Heritage" centered={false} />
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                Founded in 2004, Scovil Hotel & Guest House has established itself as Surat's premier destination for luxury and comfort. We blend timeless Gujarat elegance with contemporary global standards.
              </p>
              <Link to="/about">
                <Button variant="ghost" className="!px-0 !text-amber-700">Read Our Full Story <ArrowRight size={18} className="ml-2" /></Button>
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 3. Rooms Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Luxury Accommodations" subtitle="Featured Suites" />
          <div className="grid md:grid-cols-3 gap-8">
            {ROOMS.map((room, idx) => (
              <FadeIn key={room.id} delay={idx * 150}>
                <div className="bg-white group overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 rounded-sm">
                  <div className="h-64 overflow-hidden relative">
                    <img src={room.image} alt={room.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute top-4 right-4 bg-amber-700 text-white px-4 py-1 font-bold shadow-lg">₹{room.price}</div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-serif font-bold mb-4 text-gray-900">{room.name}</h3>
                    <div className="grid grid-cols-2 gap-3 mb-8 text-sm text-gray-500">
                      {room.features.slice(0, 4).map(f => <div key={f} className="flex items-center"><Check size={14} className="mr-2 text-amber-600" /> {f}</div>)}
                    </div>
                    <Link to="/rooms">
                      <Button className="w-full">Explore Room</Button>
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Amenities Preview */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Premium Amenities" subtitle="Guest Services" light />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {MAIN_AMENITIES.map((a, idx) => (
              <FadeIn key={idx} delay={idx * 100}>
                <div className="text-center p-10 border border-gray-800 hover:border-amber-600 transition-all group">
                  <a.icon className="w-12 h-12 text-amber-500 mx-auto mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="font-bold mb-3 text-lg">{a.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{a.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="text-center mt-16">
            <Link to="/amenities">
              <Button variant="outline" className="px-10">See All Facilities</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Statistics / Counter */}
      <section className="py-20 bg-amber-700 text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div><h4 className="text-5xl font-serif font-bold mb-2">50+</h4><p className="text-amber-100 uppercase tracking-widest text-xs font-bold">Premium Rooms</p></div>
          <div><h4 className="text-5xl font-serif font-bold mb-2">15k+</h4><p className="text-amber-100 uppercase tracking-widest text-xs font-bold">Happy Guests</p></div>
          <div><h4 className="text-5xl font-serif font-bold mb-2">4.9</h4><p className="text-amber-100 uppercase tracking-widest text-xs font-bold">TripAdvisor Rating</p></div>
          <div><h4 className="text-5xl font-serif font-bold mb-2">24/7</h4><p className="text-amber-100 uppercase tracking-widest text-xs font-bold">Guest Support</p></div>
        </div>
      </section>

      {/* 6. Testimonials Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="What Our Guests Say" subtitle="Testimonials" />
          <div className="grid md:grid-cols-2 gap-10">
            {TESTIMONIALS.map((t, idx) => (
              <FadeIn key={t.id} delay={idx * 150}>
                <div className="bg-gray-50 p-10 rounded-sm border border-gray-100 relative shadow-sm">
                  <div className="flex text-amber-500 mb-6">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                  </div>
                  <p className="text-gray-700 italic mb-8 text-lg leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                    <h4 className="font-bold text-gray-900 text-lg">{t.name}</h4>
                    <p className="text-sm text-gray-400 font-medium">{t.date}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Final Call to Action */}
      <section className="py-32 relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80" alt="CTA" className="absolute inset-0 w-full h-full object-cover scale-110" />
        <div className="absolute inset-0 bg-black/70 z-10" />
        <div className="relative z-20 max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-10 leading-tight">Ready for a Timeless Stay in Surat?</h2>
          <Link to="/contact">
            <Button className="!px-16 !py-6 text-xl shadow-2xl">Book Your Luxury Experience</Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
