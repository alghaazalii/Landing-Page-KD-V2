'use client';

import { useEffect, useRef, useState } from 'react';
import { Bed, Bath, Ruler, MapPin } from 'lucide-react';
import { getPropertyImage } from '@/lib/utils/image-handler';

export default function Portfolio() {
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

  const properties = [
    {
      id: 1,
      title: 'Skyper Pool Apartment',
      location: 'Road 52, Dreamlandia, USA',
      price: '₹14,50,000',
      oldPrice: '₹14,00,000',
      beds: 4,
      baths: 2,
      area: '2800 sq.ft',
      image: getPropertyImage(1),
    },
    {
      id: 2,
      title: 'Cedar Residence',
      location: 'Road 21, Downtown, UAE',
      price: '₹12,00,000',
      beds: 3,
      baths: 2,
      area: '2300 sq.ft',
      image: getPropertyImage(2),
    },
    {
      id: 3,
      title: 'Lakeside Apartment',
      location: 'Road 52, Dreamlandia, USA',
      price: '₹13,50,000',
      oldPrice: '₹14,50,000',
      beds: 3,
      baths: 2,
      area: '2500 sq.ft',
      image: getPropertyImage(3),
    },
    {
      id: 4,
      title: 'Modern Tower',
      location: 'Downtown, Metropolitan',
      beds: 5,
      baths: 3,
      area: '3200 sq.ft',
      image: getPropertyImage(4),
      isFeature: true,
    },
  ];

  return (
    <section id="properties" ref={sectionRef} className="py-24 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Discover Your Perfect Property Match
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Find Your Property I've put together more than 50 examples of automated real estate text message scripts to use in your first text messaging campaign.
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {properties.map((property, idx) => (
            <div
              key={property.id}
              className={`transition-all ${
                isVisible
                  ? idx % 2 === 0
                    ? 'animate-fade-left'
                    : 'animate-fade-right'
                  : 'opacity-0'
              }`}
              style={{ animationDelay: isVisible ? `${idx * 0.1}s` : '0s' }}
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group cursor-pointer h-full border border-gray-100">
                {/* Image Container */}
                <div className="relative h-80 overflow-hidden bg-gray-200">
                  <img
                    src={property.image || "/placeholder.svg"}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {property.isFeature && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-20 h-20 bg-[#2d2f7b] rounded-full flex items-center justify-center text-white font-bold text-xl">
                        ⭐
                      </div>
                    </div>
                  )}

                  {property.price && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg font-bold">
                      HOT
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-[#2d2f7b] transition-colors">
                        {property.title}
                      </h3>
                    </div>
                    {property.location && (
                      <div className="flex items-center gap-2 text-gray-600 text-sm mb-4">
                        <MapPin size={16} />
                        <span>{property.location}</span>
                      </div>
                    )}
                  </div>

                  {/* Price */}
                  {property.price && (
                    <div className="mb-6 flex items-center gap-3">
                      <span className="text-3xl font-bold text-gray-900">{property.price}</span>
                      {property.oldPrice && (
                        <span className="text-lg text-gray-400 line-through">{property.oldPrice}</span>
                      )}
                    </div>
                  )}

                  {/* Features */}
                  <div className="flex gap-4 py-4 border-t border-gray-200">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Bed size={18} />
                      <span className="text-sm">{property.beds}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Bath size={18} />
                      <span className="text-sm">{property.baths}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Ruler size={18} />
                      <span className="text-sm">{property.area}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
