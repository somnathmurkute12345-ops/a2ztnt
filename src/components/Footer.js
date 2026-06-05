'use client';
import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { Instagram, Youtube, Facebook } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#111111] text-gray-300 border-t border-slate-800/60 pt-16 pb-8 font-dmSans">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-sm leading-relaxed">
        
        {/* LEFT SEGMENT: Brand Metadata & Columnar Social Stack (image_a27fc6.png) */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-black font-sora text-white tracking-tight">
              A2Z Tours And Travels
            </h3>
            <p className="text-gray-400 text-xs">
              Your trusted travel partner since 1999.
            </p>
            <p className="text-gray-400 text-xs">
              Serving Maharashtra with pride & dedication.
            </p>
          </div>

          {/* Social Media Handlers Column Stack (Requested Format) */}
          <div className="flex flex-col gap-3 pt-2 font-medium text-xs text-gray-400">
            <a 
              href="https://www.instagram.com/a2ztourzz" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2.5 hover:text-[#E1306C] transition-colors group w-fit"
            >
              <Instagram className="w-4 h-4 text-[#E1306C]" />
              <span>Instagram Profile</span>
            </a>
            
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2.5 hover:text-[#1877F2] transition-colors group w-fit"
            >
              <Facebook className="w-4 h-4 text-[#1877F2]" />
              <span>Facebook Page</span>
            </a>

            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2.5 hover:text-[#FF0000] transition-colors group w-fit"
            >
              <Youtube className="w-4 h-4 text-[#FF0000]" />
              <span>YouTube Channel</span>
            </a>
          </div>

          {/* Heritage Timeline Tag */}
          <div className="pt-2">
            <span className="text-[10px] text-gray-500 font-bold tracking-wider uppercase">
              📍 Since 1999 Heritage Badge
            </span>
          </div>
        </div>

        {/* MIDDLE SEGMENT: Quick Links Navigation Track (Left Unchanged) */}
        <div className="space-y-4">
          <h4 className="text-white font-extrabold uppercase tracking-wider text-xs border-b border-slate-800 pb-2 font-sora">
            Quick Links
          </h4>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs font-semibold text-gray-400">
            <Link href="/" className="hover:text-orange-500 transition-colors">Home</Link>
            <Link href="/about" className="hover:text-orange-500 transition-colors">About</Link>
            <Link href="/fleet" className="hover:text-orange-500 transition-colors">Fleet</Link>
            <Link href="/services" className="hover:text-orange-500 transition-colors">Services</Link>
            <Link href="/tours" className="hover:text-orange-500 transition-colors">Tours</Link>
            <Link href="/packages" className="hover:text-orange-500 transition-colors">Packages</Link>
            <Link href="/gallery" className="hover:text-orange-500 transition-colors">Gallery</Link>
            <Link href="/faq" className="hover:text-orange-500 transition-colors text-orange-500">FAQ</Link>
            <Link href="/contact" className="hover:text-orange-500 transition-colors">Contact</Link>
          </div>
        </div>

        {/* RIGHT SEGMENT: Central Hub Coordinates Roster (image_a2778e.png) */}
        <div className="space-y-4">
          <h4 className="text-white font-extrabold uppercase tracking-wider text-xs border-b border-slate-800 pb-2 font-sora">
            Contact Us
          </h4>
          
          <div className="space-y-3.5 text-xs font-semibold text-gray-300">
            {/* Location Line */}
            <div className="flex items-start gap-3">
              <span className="text-base shrink-0 mt-0.5">📍</span>
              <p className="text-gray-300">
                KL Colony Gandhi Nagar, Kopri, Thane East — 400603
              </p>
            </div>

            {/* Hotline Line */}
            <div className="flex items-center gap-3">
              <span className="text-base shrink-0">📞</span>
              <a href="tel:+919833809836" className="hover:text-orange-500 transition-colors">
                +91 9833809836
              </a>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-base shrink-0">📞</span>
              <a href="tel:+918591270375" className="hover:text-orange-500 transition-colors">
                +91 8591270375
              </a>
            </div>

            {/* Mail Line */}
            <div className="flex items-center gap-3">
              <span className="text-base shrink-0">✉️</span>
              <a href="mailto:info@a2ztours.in" className="hover:text-orange-500 transition-colors">
                info@a2ztours.in
              </a>
            </div>

            {/* Operating Times Line */}
            <div className="flex items-center gap-3 pt-1">
              <span className="text-base shrink-0">⏰</span>
              <p className="text-gray-400">
                Mon–Sat: 7AM–9PM | Sun: 8AM–6PM
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* FOOTER BOTTOM LEGAL BAND: (image_a2774e.png) */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-6 border-t border-slate-900 text-center text-xs text-gray-500 font-medium">
        &copy; 2026 A2Z Tours N Travels. All rights reserved. | Designed with <span className="text-red-600">❤️</span> By Sagar Murkute.
      </div>
    </footer>
  );
}