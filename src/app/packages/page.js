'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Compass, Filter, MapPin } from 'lucide-react';

export default function PackagesPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const packages = [
    { title: 'Shirdi Premium Weekend Stay', category: 'Pilgrimage', duration: '2 Days / 1 Night', details: 'Fast-track Special Entry Darshan Passes coordinated manually, AC luxury transport.', price: '₹2,499' },
    { title: 'Akkalkot & Tuljapur Ring Yatra', category: 'Pilgrimage', duration: '3 Days Complete Loop', details: 'Dual temple loop configuration optimized across comfortable travelers.', price: '₹3,199' },
    { title: 'Mahabaleshwar Strawberry Getaway', category: 'Weekend', duration: '3 Days / 2 Nights', details: 'Point-to-point sightseeing access passes included directly to Mapro farms.', price: '₹4,500' }
  ];

  const filteredPkgs = activeFilter === 'All' ? packages : packages.filter(p => p.category === activeFilter);

  return (
    <div className="w-full bg-white font-dmSans py-12 animate-fade-in-up">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <h1 className="text-3xl font-black font-sora text-slate-900">Structured Maharashtra Holiday Packages</h1>
          <p className="text-gray-500 text-xs">Filter explicit fixed-pricing itineraries calibrated for family and corporate groupings.</p>
          
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {['All', 'Pilgrimage', 'Weekend'].map(f => (
              <button 
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`text-xs font-bold px-4 py-2 rounded-full transition-all border ${activeFilter === f ? 'bg-[#FF6B00] border-orange-600 text-white shadow-sm' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'}`}
              >
                {f === 'All' ? 'All Expeditions' : `${f} Loops`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPkgs.map((p, idx) => (
            <div key={idx} className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm flex flex-col justify-between card-hover-perspective">
              <div className="p-6 space-y-4">
                <span className="bg-orange-50 text-[#FF6B00] text-[9px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider w-fit block">{p.category}</span>
                <h3 className="font-extrabold text-base text-slate-900 tracking-tight">{p.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{p.details}</p>
                <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">⏱ Duration: {p.duration}</div>
              </div>
              <div className="p-5 border-t border-slate-50 bg-slate-50/50 flex items-center justify-between">
                <span className="text-base font-black text-slate-900">{p.price}<span className="text-[10px] text-slate-400 font-medium">/head</span></span>
                <Link href="/tours" className="bg-[#FF6B00] hover:bg-orange-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors shadow-sm">Book Core Seats</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}