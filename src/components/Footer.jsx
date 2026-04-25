import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Rooms', href: '/rooms' },
  { name: 'Amenities', href: '/amenities' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
];

const Footer = () => (
  <footer className="bg-gray-900 text-white pt-20 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <h3 className="text-2xl font-serif font-bold mb-6">SCOVIL<span className="text-amber-500">.</span></h3>
          <p className="text-gray-400 leading-relaxed mb-6">
            Surat's premier destination for luxury accommodation. Experience unmatched hospitality and timeless elegance in the heart of the city.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link to={link.href} className="text-gray-400 hover:text-amber-500 transition-colors">{link.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-6">Services</h4>
          <ul className="space-y-3 text-gray-400">
            <li>Room Service</li>
            <li>Conference Hall</li>
            <li>Wedding Venues</li>
            <li>Restaurant & Bar</li>
            <li>Airport Transfer</li>
            <li>Laundry Service</li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-6">Newsletter</h4>
          <p className="text-gray-400 mb-4">Subscribe for exclusive offers and updates.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Your email" 
              className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-l-sm focus:outline-none focus:border-amber-500 text-sm"
            />
            <button className="px-4 py-3 bg-amber-700 hover:bg-amber-800 rounded-r-sm transition-colors">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-500 text-sm">© 2026 Scovil Hotel & Guest House. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0 text-sm text-gray-500">
          <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
