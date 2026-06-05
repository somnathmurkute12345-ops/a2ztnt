'use client';
import React from 'react';
import Link from 'next/link';

export default function ServicesPage() {
  
  const servicesData = [
    {
      title: "Pilgrimage Tours",
      emoji: "🛕",
      desc: "Shirdi, Akkalkot, Ashtavinayak, Tirupati, Pandharpur, Nashik. Fixed weekly departures with hotel, meals & darshan included.",
      link: "/booking?service=pilgrimage"
    },
    {
      title: "Corporate Charter",
      emoji: "🏢",
      desc: "Dedicated fleet for IT parks, corporate campuses, airport transfers, team outings and annual events.",
      link: "/booking?service=corporate"
    },
    {
      title: "Weekend Getaways",
      emoji: "🏔️",
      desc: "Mahabaleshwar, Lonavala, Alibaug, Matheran. AC coaches with local guide and hotel booking assistance.",
      link: "/booking?service=getaways"
    },
    {
      title: "Airport Transfers",
      emoji: "✈️",
      desc: "Mumbai Airport to all Thane/Navi Mumbai destinations. Fixed pricing, on-time pickup guarantee.",
      link: "/booking?service=airport"
    },
    {
      title: "School & College Tours",
      emoji: "🎓",
      desc: "Comfortable, safe buses for educational excursions with female staff escort available on request.",
      link: "/booking?service=education"
    },
    {
      title: "Event Transportation",
      emoji: "🎉",
      desc: "Weddings, conferences, exhibitions. Decorated buses available with personalized service.",
      link: "/booking?service=events"
    },
    {
      title: "Employee Shuttles",
      emoji: "🚌",
      desc: "Reliable daily point-to-point office transit lines for corporates with real-time GPS tracking and route optimization.",
      link: "/booking?service=shuttles"
    },
    {
      title: "Marriage Logistics",
      emoji: "💑",
      desc: "Seamless full-day marriage party transport. Coordinate multi-location pickups for your guests flawlessly.",
      link: "/booking?service=marriage"
    }
  ];
  

  return (
    <main className="w-full min-h-screen bg-slate-50 flex flex-col font-dmSans text-slate-800">
      
      {/* Header Context Banner */}
      <div className="w-full bg-slate-900 text-white py-20 text-center px-4 relative">
        <h1 className="text-3xl md:text-5xl font-black font-sora tracking-tight max-w-3xl mx-auto text-white">
          Our Core Services
        </h1>
        <p className="text-slate-400 mt-3 text-xs md:text-sm max-w-xl mx-auto">
          Providing safe, reliable, and premium transportation solutions across Maharashtra since 1999.
        </p>
      </div>

      {/* Services Grid Layout tracking image_a1e8aa.png and image_a19708.png */}
      <div className="max-w-7xl mx-auto px-6 py-16 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
          {servicesData.map((service, idx) => (
            <div 
              key={idx} 
              className="bg-white rounded-2xl border-t-4 border-t-[#FF6B00] border-x border-b border-slate-200/80 p-6 flex flex-col justify-between shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 w-full min-w-0"
            >
              <div className="space-y-4">
                {/* Large Layout Emoji Matching Image Displays */}
                <div className="text-3xl shrink-0 pt-2">
                  {service.emoji}
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-black font-sora text-slate-900 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-medium">
                    {service.desc}
                  </p>
                </div>
              </div>

              {/* Action Enquire Button Vector Track */}
              <div className="pt-6">
                <Link 
                  href={service.link}
                  className="inline-block bg-[#FF6B00] hover:bg-orange-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition-colors shadow-xs"
                >
                  Enquire Now
                </Link>
              </div>

            </div>
          ))}
        </div>
      </div>

    </main>
  );
}