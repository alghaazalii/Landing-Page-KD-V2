'use client';

import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#2d2f7b] text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-bold text-[#2d2f7b]">
                KD
              </div>
              <span className="text-2xl font-bold">Karya Dekoratif</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Partner terpercaya Anda dalam menciptakan interior dan dekorasi yang sempurna untuk rumah dan bisnis impian Anda.
            </p>
            <div className="flex gap-4 mt-6">
              <Facebook size={20} className="cursor-pointer hover:text-[#4a5cff] transition-colors" />
              <Twitter size={20} className="cursor-pointer hover:text-[#4a5cff] transition-colors" />
              <Linkedin size={20} className="cursor-pointer hover:text-[#4a5cff] transition-colors" />
              <Instagram size={20} className="cursor-pointer hover:text-[#4a5cff] transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#properties" className="hover:text-white transition-colors">Properties</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Layanan Kami</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#services" className="hover:text-white transition-colors">Desain Interior</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Furniture Custom</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Dekorasi Ruangan</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Konsultasi Gratis</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Project Management</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Hubungi Kami</h4>
            <div className="space-y-4 text-sm text-gray-300">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="flex-shrink-0 mt-0.5" />
                <p>Jl. Desain Interior No. 123<br />Jakarta, Indonesia</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={20} />
                <a href="tel:+62812345678" className="hover:text-white transition-colors">+62 812 3456 7890</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={20} />
                <a href="mailto:info@karyadekoratif.com" className="hover:text-white transition-colors">
                  info@karyadekoratif.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-300">
          <p>&copy; 2024 Karya Dekoratif. Semua hak cipta dilindungi.</p>
          <div className="flex gap-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
