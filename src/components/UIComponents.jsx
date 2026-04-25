import React, { useState, useEffect, useRef } from 'react';
import { Check } from 'lucide-react';

export const Button = ({ children, variant = 'primary', className = '', onClick, type = 'button' }) => {
  const baseStyles = 'inline-flex items-center justify-center px-6 py-3 rounded-sm font-medium transition-all duration-300 text-sm tracking-wider uppercase';
  const variants = {
    primary: 'bg-amber-700 text-white hover:bg-amber-800 shadow-lg hover:shadow-xl',
    outline: 'border-2 border-white text-white hover:bg-white hover:text-gray-900',
    dark: 'bg-gray-900 text-white hover:bg-gray-800',
    ghost: 'text-amber-700 hover:bg-amber-50',
  };
  
  return (
    <button type={type} onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

export const SectionHeading = ({ title, subtitle, centered = true, light = false }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <span className={`text-xs font-bold tracking-[0.3em] uppercase mb-3 block ${light ? 'text-amber-400' : 'text-amber-700'}`}>
      {subtitle}
    </span>
    <h2 className={`text-3xl md:text-4xl lg:text-5xl font-serif ${light ? 'text-white' : 'text-gray-900'}`}>
      {title}
    </h2>
    <div className={`h-1 w-20 mt-6 ${centered ? 'mx-auto' : ''} ${light ? 'bg-amber-400' : 'bg-amber-700'}`} />
  </div>
);

export const FadeIn = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export const PageHero = ({ title, subtitle, image }) => (
  <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
    <img 
      src={image} 
      className="absolute inset-0 w-full h-full object-cover"
      alt={title}
    />
    <div className="absolute inset-0 bg-black/50 z-10" />
    <div className="relative z-20 text-center px-4">
      <FadeIn>
        <h1 className="text-4xl md:text-6xl font-serif text-white mb-4">{title}</h1>
        <p className="text-amber-400 tracking-[0.3em] uppercase text-sm font-bold">{subtitle}</p>
      </FadeIn>
    </div>
  </section>
);

