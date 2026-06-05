'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { Camera, Image as ImageIcon } from 'lucide-react';

export default function GalleryPage() {
  const [lightboxImg, setLightboxImg] = useState(null);

  const images = [
    { title: 'Premium Fleet Glider Line', url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=600' },
    { title: 'Shirdi Pilgrimage Run Excursion', url: 'https://images.unsplash.com/photo-1600100397608-f010e42ec97c?auto=format&fit=crop&q=80&w=600' },
    { title: 'Corporate Shuttle Launch Event', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600' },
    { title: 'Custom Family Getaway Loop', url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=600' }
  ];

  return (
    <div className="w-full bg-white font-dmSans py-12 animate-fade-in-up">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-xl mx-auto mb-12 space-y-1">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Our Visual Operational Logs</h1>
          <p className="text-gray-500 text-xs">Real unedited imagery detailing fleet configurations and customer travel blocks.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, idx) => (
            <div 
              key={idx} 
              onClick={() => setLightboxImg(img.url)}
              className="bg-slate-100 rounded-2xl overflow-hidden h-44 relative group cursor-pointer border border-slate-100 shadow-sm"
            >
              <img src={img.url} alt={img.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-slate-950/70 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="text-[10px] uppercase font-black text-orange-400 tracking-wider">Inspect View</span>
                <p className="text-xs font-bold tracking-tight mt-0.5">{img.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Standalone Absolute Boundary Lightbox Component Backdrop Layer */}
      {lightboxImg && (
        <div 
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 bg-black/90 z-[3000] flex items-center justify-center p-4 cursor-zoom-out animate-[fadeIn_0.2s_ease]"
        >
          <img src={lightboxImg} alt="Enlarged operational blueprint logs" className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl border border-white/10" />
          <button className="absolute top-6 right-6 text-white text-3xl font-bold font-sora outline-none">&times;</button>
        </div>
      )}
    </div>
  );
}