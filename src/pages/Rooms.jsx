import React from 'react';
import { Check, BedDouble, User, ArrowRight, Info, Coffee, Wifi } from 'lucide-react';
import { SectionHeading, FadeIn, Button, PageHero } from '../components/UIComponents';
import { Link } from 'react-router-dom';
import { ROOMS, POLICIES } from '../data/rooms';

const Rooms = () => (
  <div className="pt-20">
    <PageHero 
      title="World-Class Accommodations" 
      subtitle="Rooms & Suites" 
      image="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1920&q=80" 
    />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="space-y-32">
        {ROOMS.map((room, idx) => (
          <FadeIn key={room.id} delay={idx * 100}>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className={`${idx % 2 !== 0 ? 'lg:order-2' : ''}`}>
                <div className="relative group">
                  <img src={room.image} alt={room.name} className="w-full h-[500px] object-cover rounded-sm shadow-2xl transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all duration-500" />
                </div>
              </div>
              <div className={`${idx % 2 !== 0 ? 'lg:order-1' : ''}`}>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-amber-700 text-xs font-bold tracking-[0.2em] uppercase mb-2 block">Premium Experience</span>
                    <h3 className="text-4xl font-serif font-bold text-gray-900">{room.name}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-amber-700">₹{room.price}</div>
                    <div className="text-sm text-gray-500">per night</div>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-8 text-lg leading-relaxed">{room.desc}</p>
                
                <div className="grid grid-cols-2 gap-6 mb-10 border-t border-b border-gray-100 py-8">
                  <div className="flex items-center text-gray-700">
                    <BedDouble className="text-amber-600 mr-3" size={20} />
                    <span className="font-medium">{room.size} Space</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <User className="text-amber-600 mr-3" size={20} />
                    <span className="font-medium">Up to {room.guests} Guests</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Wifi className="text-amber-600 mr-3" size={20} />
                    <span className="font-medium">High-Speed WiFi</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Coffee className="text-amber-600 mr-3" size={20} />
                    <span className="font-medium">Breakfast Included</span>
                  </div>
                </div>

                <div className="mb-10">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Room Amenities</h4>
                  <div className="flex flex-wrap gap-3">
                    {room.features.map(f => (
                      <span key={f} className="bg-gray-100 px-4 py-2 text-sm text-gray-700 rounded-sm flex items-center">
                        <Check size={14} className="mr-2 text-amber-600" /> {f}
                      </span>
                    ))}
                  </div>
                </div>

                <Link to="/contact">
                  <Button className="w-full lg:w-auto">Book This Room <ArrowRight size={18} className="ml-2" /></Button>
                </Link>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>

    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading title="Compare Room Types" subtitle="At a Glance" />
        <div className="overflow-x-auto bg-white shadow-xl rounded-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="p-6 border-b border-gray-800 uppercase text-xs tracking-widest">Features</th>
                <th className="p-6 border-b border-gray-800 uppercase text-xs tracking-widest">Deluxe</th>
                <th className="p-6 border-b border-gray-800 uppercase text-xs tracking-widest">Super Deluxe</th>
                <th className="p-6 border-b border-gray-800 uppercase text-xs tracking-widest">Luxury Suite</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="border-b border-gray-100"><td className="p-6 font-medium">Room Size</td><td className="p-6">28 sqm</td><td className="p-6">38 sqm</td><td className="p-6">55 sqm</td></tr>
              <tr className="border-b border-gray-100"><td className="p-6 font-medium">Mini Bar</td><td className="p-6">Included</td><td className="p-6">Included</td><td className="p-6">Premium</td></tr>
              <tr className="border-b border-gray-100"><td className="p-6 font-medium">Bathtub</td><td className="p-6">—</td><td className="p-6">Included</td><td className="p-6">Jacuzzi</td></tr>
              <tr className="border-b border-gray-100"><td className="p-6 font-medium">View</td><td className="p-6">City</td><td className="p-6">Pool</td><td className="p-6">Panaromic</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {POLICIES.map((p, idx) => (
            <div key={idx} className="p-8 border border-gray-100 text-center hover:shadow-lg transition-shadow">
              <Info className="w-10 h-10 text-amber-700 mx-auto mb-6" />
              <h4 className="text-xl font-bold mb-2">{p.title}</h4>
              <div className="text-2xl font-serif font-bold text-amber-700 mb-4">{p.time}</div>
              <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Rooms;
