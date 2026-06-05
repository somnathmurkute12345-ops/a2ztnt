'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Shield, Snowflake, Users, Luggage, CheckCircle2 } from 'lucide-react';

export default function FleetPage() {
  
  const fleetCategories = [
    {
      title: "SUVs, MUVs & Hatchbacks",
      desc: "Perfect for family pilgrimage tours, local sightseeings, and compact group excursions.",
      vehicles: [
        {
          name: "Maruti Wagon R",
          capacity: "5 Seater",
          luggage: "2 Bags",
          type: "Hatchback",
          img: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80",
          desc: "Compact and pocket-friendly option for small families navigating city routes and quick gate tours."
        },
        {
          name: "Hyundai Xcent",
          capacity: "5 Seater",
          luggage: "3 Bags",
          type: "Sedan",
          img: "https://images.unsplash.com/photo-1617469767053-d3b503a0b1e9?auto=format&fit=crop&w=600&q=80",
          desc: "Premium sedan build quality with an isolated spacious boot for safe luggage stacking on mid-range journeys."
        },
        {
          name: "Mahindra Scorpio",
          capacity: "7 Seater",
          luggage: "4 Bags",
          type: "Rugged SUV",
          img: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80",
          desc: "An absolute powerhouse machine featuring supreme road presence and high ground clearance for rough terrains."
        },
        {
          name: "Maruti Suzuki Eeco",
          capacity: "7 Seater",
          luggage: "2 Bags",
          type: "Utility Van",
          img: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=600&q=80",
          desc: "Highly efficient utility multi-passenger vehicle ideal for highly affordable family devotional drop points."
        },
        {
          name: "Mahindra Xylo",
          capacity: "9 Seater",
          luggage: "5 Bags",
          type: "Spacious MUV",
          img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80",
          desc: "Extra legroom configuration cabin space designed to keep extended families comfortable across long distances."
        }
      ]
    },
    {
      title: "Executive Group Travellers",
      desc: "Medium group travel solutions fitted with customized pushback seats and entertainment systems.",
      vehicles: [
        {
          name: "Force Tempo Traveller",
          capacity: "21 Seater",
          luggage: "12 Bags",
          type: "Group Cruiser",
          note: "2 identical vehicles active in our active fleet",
          img: "https://images.unsplash.com/photo-1532581291347-9c39cf10a73c?auto=format&fit=crop&w=600&q=80",
          desc: "Fitted with professional high-back luxury pushback frames. Ideal for corporate outings and community tours."
        },
        {
          name: "Eicher Executive Minibus",
          capacity: "30 Seater",
          luggage: "18 Bags",
          type: "Medium Coach",
          img: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=600&q=80",
          desc: "Spacious wide-body corridor design offering an extremely stable cruise control setup for extended marriage parties."
        }
      ]
    },
    {
      title: "Grand Luxury Passenger Liners",
      desc: "Heavy passenger heavy-duty fleets crafted for seamless long-distance interstate operations.",
      vehicles: [
        {
          name: "BharatBenz Luxury Coach",
          capacity: "48 Seater",
          luggage: "30 Bags",
          type: "Grand Passenger Liner",
          img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80",
          desc: "State-of-the-art multi-axle frame layout with deep underlying luggage bays, overhead reading arrays, and air-suspensions."
        },
        {
          name: "Volvo Premium Sleeper Coach",
          capacity: "Multi-Berth Sleeper",
          luggage: "Full Underbelly Cargo",
          type: "Interstate Cruiser",
          img: "https://images.unsplash.com/photo-1626225928561-a770487020b8?auto=format&fit=crop&w=600&q=80",
          desc: "Premium air-conditioned sleeping berths fitted with individual charging nodes, privacy curtains, and soft bed frames for overnight routes."
        }
      ]
    }
  ];

  return (
    <main className="w-full min-h-screen bg-slate-50 flex flex-col font-dmSans text-slate-800">
      
      {/* HEADER TRACK: Context Banner */}
      <div className="w-full bg-slate-900 text-white py-20 text-center px-4 relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ff6b00_1px,transparent_1px)] [background-size:16px_16px]" />
        <h1 className="text-3xl md:text-5xl font-black font-sora tracking-tight max-w-3xl mx-auto text-white">
          Our Premium Fleet Matrix
        </h1>
        <p className="text-slate-400 mt-3 text-xs md:text-sm max-w-xl mx-auto">
          From compact hatchbacks to ultra-luxury long-distance multi-axle sleepers, we have the ideal ride for your group layout size.
        </p>
      </div>

      {/* CORE HIGHLIGHT INFO STRIP: All A/C Assurance */}
      <div className="bg-[#FF6B00] text-white py-4 px-6 shadow-md z-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 text-center text-xs md:text-sm font-black uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <Snowflake className="w-5 h-5 animate-spin duration-[8s]" />
            <span>100% Air-Conditioned Fleet (All Vehicles A/C Guaranteed)</span>
          </div>
          <div className="hidden sm:block text-orange-300">|</div>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            <span>Verified Commercial Pilots & GPS Real-Time Tracked</span>
          </div>
        </div>
      </div>

      {/* RENDER CATEGORIES FLEX LOOP */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-20 w-full">
        {fleetCategories.map((category, idx) => (
          <div key={idx} className="space-y-8">
            
            {/* Category Segment Headers */}
            <div className="border-b border-slate-200 pb-4 max-w-2xl">
              <h2 className="text-xl md:text-2xl font-black font-sora text-slate-900 tracking-tight">
                {category.title}
              </h2>
              <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                {category.desc}
              </p>
            </div>

            {/* Grid Box Container */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
              {category.vehicles.map((car, cIdx) => (
                <div 
                  key={cIdx} 
                  className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group w-full min-w-0"
                >
                  <div>
                    {/* Frame Photo Layout */}
                    <div className="relative h-48 w-full bg-slate-100">
                      <Image 
                        src={car.img} 
                        alt={car.name} 
                        fill 
                        sizes="(max-w-7xl) 33vw"
                        className="object-cover group-hover:scale-102 transition-transform duration-500"
                      />
                      {/* Premium All AC Sticky Badge on image */}
                      <span className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md text-white text-[9px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider flex items-center gap-1 border border-white/10">
                        <Snowflake className="w-3 h-3 text-cyan-300 shrink-0" /> A/C
                      </span>
                      {car.note && (
                        <span className="absolute bottom-4 left-4 bg-orange-600 text-white text-[9px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider shadow-md animate-pulse">
                          {car.note}
                        </span>
                      )}
                    </div>

                    {/* Metadata Specs Track */}
                    <div className="p-6 space-y-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-black text-[#FF6B00] uppercase tracking-wider block">
                            {car.type}
                          </span>
                          <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                            {car.name}
                          </h3>
                        </div>
                      </div>

                      <p className="text-slate-500 text-xs leading-relaxed">
                        {car.desc}
                      </p>

                      {/* Icon Spec Counters */}
                      <div className="pt-2 flex items-center gap-4 text-xs font-bold text-slate-600 border-t border-slate-50">
                        <div className="flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>{car.capacity}</span>
                        </div>
                        <div className="w-1 h-1 rounded-full bg-slate-300" />
                        <div className="flex items-center gap-1.5">
                          <Luggage className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>{car.luggage}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Operational Interactive Actions Row */}
                  <div className="px-6 pb-6 pt-2">
                    <Link 
                      href={`/booking?vehicle=${encodeURIComponent(car.name.toLowerCase())}`} 
                      className="w-full block text-center bg-white border border-orange-100 text-[#FF6B00] hover:bg-orange-50 font-black py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors shadow-xs"
                    >
                      Request Charter Quote
                    </Link>
                  </div>

                </div>
              ))}
            </div>

          </div>
        ))}
      </div>

      {/* LOWER AMENITY BAR SECTION */}
      <div className="w-full bg-slate-900 text-white py-12 mt-12 border-t border-slate-800 shrink-0">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
          {[
            "24/7 Mechanical Breakdown Backup Support",
            "Zero Carrier Surcharges or Hidden Permit Fees",
            "Deep Sanitization After Every Drop Routine",
            "Integrated Audio-Video Entertainment Systems"
          ].map((inf, iIdx) => (
            <div key={iIdx} className="flex items-center gap-3 bg-slate-800/40 border border-slate-800 p-4 rounded-xl">
              <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mx-auto sm:mx-0" />
              <p className="text-xs font-bold text-slate-300 leading-normal">{inf}</p>
            </div>
          ))}
        </div>
      </div>

    </main>
  );
}