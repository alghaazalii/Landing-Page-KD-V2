'use client';

import { useEffect, useRef, useState } from 'react';
import { Phone, Mail } from 'lucide-react';

export default function CTA() {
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

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 bg-gradient-to-r from-[#2d2f7b] via-[#4a5cff] to-[#5a5f8f] relative overflow-hidden px-4 sm:px-6 lg:px-8"
    >
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={isVisible ? 'animate-fade-left' : 'opacity-0'}>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Interested In Finding Your Perfect Home?
            </h2>

            <p className="text-lg text-gray-100 mb-8 leading-relaxed max-w-lg">
              Discover your perfect property match with our comprehensive search and listing platform today.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-white">
                <Phone size={24} className="flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-200">Phone Number</p>
                  <p className="text-lg font-semibold">+380 1234 567 010</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-white">
                <Mail size={24} className="flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-200">Email Address</p>
                  <p className="text-lg font-semibold">info@realestate.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className={isVisible ? 'animate-fade-right' : 'opacity-0'}>
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Us Today</h3>

              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#2d2f7b]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#2d2f7b]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    placeholder="Your message here..."
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#2d2f7b] resize-none"
                  />
                </div>

                <button className="w-full bg-[#2d2f7b] hover:bg-[#4a5cff] text-white font-semibold py-3 rounded-lg transition-all active:scale-95">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
