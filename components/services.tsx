'use client';

import { Home, CheckCircle, ClipboardList, Shield } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Services() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      id: 1,
      title: 'Affordable Property Taxes',
      description:
        'We help you find a new home by offering a smart real estate experience.',
      icon: Home,
      highlighted: true,
    },
    {
      id: 2,
      title: 'Guaranteed Quality Homes',
      description:
        'We help you find a new home by offering a smart real estate experience.',
      icon: CheckCircle,
    },
    {
      id: 3,
      title: 'Fast and Easy Process',
      description:
        'We help you find a new home by offering a smart real estate experience.',
      icon: ClipboardList,
    },
    {
      id: 4,
      title: 'Property Insurance',
      description:
        'We help you find a new home by offering a smart real estate experience.',
      icon: Shield,
    },
  ];

  return (
    <section id="services" ref={sectionRef} className="py-24 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Enhance your property listing accuracy with informative text and engaging subtitles.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className={`transition-all ${
                  isVisible
                    ? idx % 2 === 0
                      ? 'animate-fade-left'
                      : 'animate-fade-right'
                    : 'opacity-0'
                }`}
                style={{ animationDelay: isVisible ? `${idx * 0.1}s` : '0s' }}
              >
                <div
                  className={`p-8 rounded-2xl transition-all hover:shadow-xl h-full ${
                    service.highlighted
                      ? 'bg-[#2d2f7b] text-white'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  <Icon
                    size={32}
                    className={`mb-4 ${service.highlighted ? 'text-white' : 'text-[#2d2f7b]'}`}
                  />
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p
                    className={`text-base leading-relaxed ${
                      service.highlighted ? 'text-gray-200' : 'text-gray-600'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Explore Button */}
        <div className={`flex justify-center ${isVisible ? 'animate-fade-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
          <button className="bg-[#2d2f7b] hover:bg-[#4a5cff] text-white px-8 py-3 rounded-xl font-semibold transition-all active:scale-95">
            Explore →
          </button>
        </div>
      </div>
    </section>
  );
}
