'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Service', href: '#services' },
    { label: 'Property', href: '#properties' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur shadow-xl'
          : 'bg-gradient-to-b from-black/20 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-[#2d2f7b] rounded-lg flex items-center justify-center font-bold text-white group-hover:shadow-lg transition-all">
              KD
            </div>
            <span
              className={`font-bold text-lg hidden sm:block transition-colors ${
                scrolled ? 'text-slate-800' : 'text-white'
              }`}
            >
              Karya Dekoratif
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`transition-colors hover:text-[#4a5cff] font-medium text-sm ${
                  scrolled ? 'text-slate-700' : 'text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <button className="hidden sm:flex items-center gap-2 bg-[#2d2f7b] hover:bg-[#1a1c5c] text-white px-6 py-2.5 rounded-lg transition-all hover:shadow-lg font-medium active:scale-95">
            <Phone size={16} />
            <span className="hidden sm:inline">Call Now</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled
                ? 'text-slate-700 hover:bg-gray-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            className="md:hidden bg-white/95 backdrop-blur border-t border-gray-200 animate-fade-up"
            style={{ animationDuration: '0.3s' }}
          >
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block text-slate-700 hover:text-[#2d2f7b] py-2 transition-colors font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <button className="w-full mt-4 bg-[#2d2f7b] hover:bg-[#1a1c5c] text-white px-4 py-2.5 rounded-lg transition-all font-medium">
                Call Now
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
