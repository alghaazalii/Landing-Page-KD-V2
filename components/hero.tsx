'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { getImageUrl } from '@/lib/utils/image-handler';

export default function Hero() {
  const [searchValue, setSearchValue] = useState('');
  const heroBackground = getImageUrl('heroBackground');

  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center pt-20 pb-32 overflow-hidden">
      {/* Full Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBackground || "/placeholder.svg"}
          alt="Karya Dekoratif Background"
          className="w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(45,47,123,0.85)] via-[rgba(45,47,123,0.75)] to-[rgba(58,63,92,0.85)]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center text-center space-y-10">
          {/* Heading */}
          <div className="space-y-6 animate-fade-up">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight text-balance">
              Temukan Dekorasi Impian Anda
            </h1>
            <p className="text-lg sm:text-xl text-gray-100 max-w-2xl mx-auto leading-relaxed">
              Karya Dekoratif menghadirkan solusi desain interior dan dekorasi profesional untuk mengubah ruang Anda menjadi istimewa
            </p>
          </div>

          {/* Search Bar - Centered */}
          <div className="w-full max-w-2xl animate-fade-up delay-100">
            <div className="bg-white rounded-full p-2 flex items-center gap-3 shadow-2xl hover:shadow-3xl transition-all">
              <input
                type="text"
                placeholder="Cari Gaya Dekorasi..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="flex-1 px-6 py-4 bg-transparent text-gray-800 placeholder-gray-500 focus:outline-none text-base sm:text-lg"
              />
              <button className="bg-[#2d2f7b] hover:bg-[#4a5cff] text-white rounded-full p-4 transition-all active:scale-95 flex-shrink-0">
                <Search size={24} />
              </button>
            </div>
          </div>

          {/* Categories Below Hero */}
          <div className="w-full mt-16 animate-fade-up delay-200">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mx-auto">
              {[
                { title: 'Duplex & Triplex', emoji: '🏢' },
                { title: 'Apartment & Units', emoji: '🏢' },
                { title: 'Multistory Buildings', emoji: '🏗️' },
                { title: 'Modern Architecture', emoji: '🏛️' },
              ].map((cat, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-4 sm:p-6 text-center hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer"
                  style={{ animationDelay: `${(idx + 3) * 100}ms` }}
                >
                  <div className="text-3xl sm:text-4xl mb-2">{cat.emoji}</div>
                  <p className="text-gray-800 font-semibold text-xs sm:text-sm">{cat.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
