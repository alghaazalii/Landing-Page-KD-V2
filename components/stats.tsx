'use client';

import { useEffect, useRef, useState } from 'react';
import CounterStat from './counter-stat';
import { getImageUrl } from '@/lib/utils/image-handler';

export default function Stats() {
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

  const stats = [
    { target: 30, label: 'Satisfied Customer', suffix: '+' },
    { target: 5000, label: 'Award winning', suffix: '+', highlighted: true },
    { target: 7, label: 'Years of Experience', suffix: '+' },
    { target: 33, label: 'Projects Delivered', suffix: '+' },
  ];

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          {/* Left Content */}
          <div className={`lg:col-span-1 ${isVisible ? 'animate-fade-left' : 'opacity-0'}`}>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Your Trusted Real Estate Advisors
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Find Your Property I've put together more than 50 examples of automated real estate text message scripts to use in your first text messaging campaign.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className={`transition-all ${
                  isVisible
                    ? idx % 2 === 0
                      ? 'animate-fade-left'
                      : 'animate-fade-right'
                    : 'opacity-0'
                }`}
                style={{ animationDelay: isVisible ? `${idx * 0.1}s` : '0s' }}
              >
                <CounterStat
                  target={stat.target}
                  label={stat.label}
                  suffix={stat.suffix}
                  highlighted={stat.highlighted}
                  isVisible={isVisible}
                  delay={idx * 150}
                  duration={2500}
                />
              </div>
            ))}

            {/* Image Section */}
            <div
              className={`col-span-2 rounded-3xl overflow-hidden shadow-xl transition-all ${
                isVisible ? 'animate-slide-scale' : 'opacity-0'
              }`}
              style={{ animationDelay: isVisible ? '0.4s' : '0s' }}
            >
              <img
                src={getImageUrl('teamImage') || "/placeholder.svg"}
                alt="Team with client"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
