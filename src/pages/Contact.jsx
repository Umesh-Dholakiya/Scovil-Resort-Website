import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Check, Send, PhoneCall, HelpCircle, Building } from 'lucide-react';
import { SectionHeading, FadeIn, Button, PageHero } from '../components/UIComponents';

const DEPARTMENTS = [
  { name: 'Reservations', phone: '+91 261 234 5678', email: 'book@scovilhotel.com' },
  { name: 'Events & Weddings', phone: '+91 261 234 5679', email: 'events@scovilhotel.com' },
  { name: 'Customer Support', phone: '+91 261 234 5680', email: 'care@scovilhotel.com' },
  { name: 'Corporate Sales', phone: '+91 261 234 5681', email: 'sales@scovilhotel.com' },
];

const FAQS = [
  { q: 'What is the check-in and check-out time?', a: 'Check-in is at 2:00 PM and Check-out is at 11:00 AM. Early check-in is subject to availability.' },
  { q: 'Do you offer airport transfers?', a: 'Yes, we offer premium airport pick-up and drop services for an additional fee. Please contact reception.' },
  { q: 'Is breakfast included in the stay?', a: 'Most of our premium room bookings include a complimentary gourmet breakfast buffet.' },
  { q: 'Is there parking available?', a: 'Yes, we have secure on-site parking available 24/7 for all our guests.' },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="pt-20">
      <PageHero 
        title="We're Here to Help" 
        subtitle="Contact Us" 
        image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1920&q=80" 
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-12">
              <FadeIn>
                <div className="bg-amber-700 text-white p-10 rounded-sm shadow-2xl relative overflow-hidden group">
                  <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform duration-700">
                    <PhoneCall size={200} />
                  </div>
                  <div className="relative z-10">
                    <span className="text-amber-300 text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Primary Contact</span>
                    <h3 className="text-4xl font-serif font-bold mb-8">Main Reception</h3>
                    <div className="space-y-6">
                      <div className="flex items-start space-x-4">
                        <MapPin className="text-amber-300 mt-1 flex-shrink-0" size={24} />
                        <p className="text-amber-50 text-lg">123 Ring Road, Near Railway Station,<br />Surat, Gujarat 395003, India</p>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
                        <div className="flex items-center space-x-4">
                          <Phone className="text-amber-300 flex-shrink-0" size={20} />
                          <p className="text-amber-50 font-medium">+91 261 234 5678</p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <Mail className="text-amber-300 flex-shrink-0" size={20} />
                          <p className="text-amber-50 font-medium">info@scovilhotel.com</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={200}>
                <div>
                  <h4 className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-8 pb-4 border-b border-gray-100">Other Departments</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {DEPARTMENTS.map((dept, idx) => (
                      <div key={idx} className="p-6 bg-gray-50 border-l-4 border-amber-700 hover:bg-white hover:shadow-xl transition-all rounded-sm group">
                        <h4 className="font-bold text-gray-900 mb-4 group-hover:text-amber-700 transition-colors">{dept.name}</h4>
                        <div className="space-y-2">
                          <p className="text-sm text-gray-600 flex items-center"><Phone size={14} className="mr-2 text-amber-600" /> {dept.phone}</p>
                          <p className="text-sm text-gray-600 flex items-center"><Mail size={14} className="mr-2 text-amber-600" /> {dept.email}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-6">

              <FadeIn delay={300}>
                <div className="bg-white p-8 md:p-12 shadow-2xl border border-gray-100 rounded-sm">
                  {submitted ? (
                    <div className="text-center py-20 animate-fade-in">
                      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check size={40} />
                      </div>
                      <h3 className="text-3xl font-serif font-bold mb-4">Message Sent!</h3>
                      <p className="text-gray-600 text-lg">Thank you for reaching out. We will get back to you shortly.</p>
                      <Button onClick={() => setSubmitted(false)} className="mt-8 px-10">Send Another</Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid md:grid-cols-2 gap-8">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Your Name</label>
                          <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-4 bg-gray-50 border border-gray-100 focus:border-amber-700 focus:bg-white outline-none transition-all" placeholder="John Doe" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Email Address</label>
                          <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-4 bg-gray-50 border border-gray-100 focus:border-amber-700 focus:bg-white outline-none transition-all" placeholder="john@example.com" />
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-8">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Phone Number</label>
                          <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-4 bg-gray-50 border border-gray-100 focus:border-amber-700 focus:bg-white outline-none transition-all" placeholder="+91 98765 43210" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Subject</label>
                          <select value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full px-4 py-4 bg-gray-50 border border-gray-100 focus:border-amber-700 focus:bg-white outline-none transition-all">
                            <option value="">Select Topic</option>
                            <option value="Booking Help">Booking Help</option>
                            <option value="Events">Events</option>
                            <option value="Feedback">Feedback</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Your Message</label>
                        <textarea required rows="5" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-4 bg-gray-50 border border-gray-100 focus:border-amber-700 focus:bg-white outline-none transition-all resize-none" placeholder="How can we help?"></textarea>
                      </div>
                      <Button type="submit" className="w-full py-5 text-base flex space-x-2">
                        <span>Send Message</span>
                        <Send size={18} />
                      </Button>
                    </form>
                  )}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <section className="h-[500px] w-full relative">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.0!2d72.831!3d21.1702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDEwJzEyLjciTiA3MsKwNDknNTEuNiJF!5e0!3m2!1sen!2sin!4v1609459200000!5m2!1sen!2sin" 
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" title="Scovil Map"
        ></iframe>
        <div className="absolute top-10 left-10 bg-white p-6 shadow-2xl rounded-sm hidden md:block max-w-xs border border-gray-100">
          <div className="flex items-center space-x-2 text-amber-700 mb-4 font-bold uppercase text-xs tracking-widest">
            <Building size={20} />
            <span>Our Location</span>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            Centrally located in Surat, just 5 minutes from the railway station.
          </p>
          <a href="#" className="text-amber-700 font-bold text-xs uppercase tracking-widest hover:underline">Get Directions</a>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <SectionHeading title="Common Questions" subtitle="FAQ Center" />
          <div className="space-y-6 mt-12">
            {FAQS.map((faq, idx) => (
              <FadeIn key={idx} delay={idx * 100}>
                <div className="bg-white p-8 shadow-sm border border-gray-100 rounded-sm">
                  <div className="flex items-start space-x-4">
                    <HelpCircle className="text-amber-700 mt-1 flex-shrink-0" size={24} />
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-3">{faq.q}</h4>
                      <p className="text-gray-600 leading-relaxed font-light">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
