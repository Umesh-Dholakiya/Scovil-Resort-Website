import { Wifi, Car, Coffee, Wind, UtensilsCrossed, Dumbbell, HeartPulse, Briefcase } from 'lucide-react';

export const MAIN_AMENITIES = [
  { icon: Wifi, title: 'High-Speed WiFi', desc: 'Stay connected with gigabit-speed internet available in all rooms and public areas.' },
  { icon: Car, title: 'Secure Parking', desc: '24/7 monitored valet and self-parking for your vehicles.' },
  { icon: Coffee, title: 'Gourmet Dining', desc: 'Indulge in a variety of local and international cuisines at our multi-cuisine restaurant.' },
  { icon: Wind, title: 'Climate Control', desc: 'Individual air conditioning controls to maintain your perfect temperature.' },
];

export const DINING_EXPERIENCES = [
  { title: 'The Scovil Grill', time: '7:00 AM - 11:00 PM', desc: 'Our signature restaurant serving artisanal Indian and Continental dishes.', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80' },
  { title: 'The Sky Bar', time: '5:00 PM - 12:00 AM', desc: 'Experience Surat\'s skyline with premium beverages and light bites.', image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80' },
];

export const SPECIAL_SERVICES = [
  { icon: UtensilsCrossed, title: '24/7 Room Service', desc: 'Gourmet menu delivered to your door any time.' },
  { icon: Dumbbell, title: 'Fitness Center', desc: 'State-of-the-art gym with professional trainers.' },
  { icon: HeartPulse, title: 'Wellness Spa', desc: 'Revitalizing treatments and traditional massages.' },
  { icon: Briefcase, title: 'Business Center', desc: 'Meeting rooms and workspace with all facilities.' },
];
