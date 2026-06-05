'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '../../context/LanguageContext';
import { Award, Shield, CheckCircle, MapPin, Phone, Mail, Check, Calendar } from 'lucide-react';

export default function AboutPage() {
  const { t } = useLanguage();

  // Historical roadmap milestones mapped directly onto the image_3e058b.png blueprint
  const milestones = [
    { year: '1999', title: 'Company Founded', desc: 'Launched operations with a single utility traveler in Kopri, Thane East, focusing on core family travel requirements.' },
    { year: '2005', title: 'Fleet Expansion', desc: 'Integrated premium multi-size setups ranging from nimble 5-seater SUVs to heavy 50-seater commercial layouts.' },
    { year: '2015', title: 'Pilgrimage Systems Launch', desc: 'Incepted the weekly fixed departure lines direct to Shirdi, Akkalkot, and Ashtavinayak setups.' },
    { year: '2024', title: 'Digital Transformation', desc: 'Upgraded to full dynamic seat selection and real-time inventory tracking configurations.' }
  ];

  return (
    <div className="w-full bg-white font-dmSans animate-fade-in-up overflow-x-hidden selection:bg-orange-100">
      
      {/* SECTION 1: Banner Header Layout */}
      <div className="bg-slate-900 text-white py-16 border-b border-orange-500/20 relative">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-3">
          <span className="text-[#FF6B00] text-xs font-extrabold uppercase tracking-widest block">
            Our Legacy Layout
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-sora max-w-3xl mx-auto leading-tight">
            25 Years of Trust, Comfort & Excellence
          </h1>
          <div className="text-xs text-slate-400 flex items-center justify-center gap-2 pt-2">
            <Link href="/" className="hover:text-[#FF6B00] transition-colors">Home Base</Link>
            <span className="text-slate-600">/</span>
            <span className="text-white">About History</span>
          </div>
        </div>
      </div>

      {/* SECTION 2: Metric Badges Counter Bar */}
      <div className="bg-slate-950 text-white py-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="p-2">
            <span className="text-3xl md:text-4xl font-black text-[#FF6B00] block mb-1">25+</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Years of Legacy</span>
          </div>
          <div className="p-2">
            <span className="text-3xl md:text-4xl font-black text-[#FF6B00] block mb-1">10,000+</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Happy Customers</span>
          </div>
          <div className="p-2">
            <span className="text-3xl md:text-4xl font-black text-[#FF6B00] block mb-1">500+</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Successful Trips</span>
          </div>
          <div className="p-2">
            <span className="text-3xl md:text-4xl font-black text-[#FF6B00] block mb-1">8</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Vehicle Types Array</span>
          </div>
        </div>
      </div>

      {/* SECTION 3: The Wave Journey Timeline (Inspired by image_3e058b.png) */}
      <div className="w-full py-24 bg-slate-50/50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <span className="text-[#FF6B00] text-xs font-extrabold uppercase tracking-widest block">Our Milestones</span>
            <h2 className="text-2xl md:text-3xl font-black font-sora text-slate-900 tracking-tight">The Journey Since 1999</h2>
          </div>

          {/* DESKTOP DRAW WINDOW: Precise Curved SVG Path Node Mapping */}
          <div className="hidden lg:block relative w-full h-[400px] mt-12">
            
            {/* The background Bezier Curve Line layout matching the slide canvas */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M 50 300 C 200 100, 300 100, 430 200 C 560 300, 680 300, 810 240 C 940 180, 1050 50, 1150 70"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M 50 300 C 200 100, 300 100, 430 200 C 560 300, 680 300, 810 240 C 940 180, 1050 50, 1150 70"
                fill="none"
                stroke="#FF6B00"
                strokeWidth="4"
                strokeLinecap="round"
                className="opacity-95"
              />
            </svg>

            {/* Start Node Indicator Badge */}
            <div className="absolute left-[35px] top-[280px] flex flex-col items-center z-10">
              <div className="w-10 h-10 rounded-full bg-[#FF6B00] text-white flex items-center justify-center border-4 border-white shadow-lg shadow-orange-500/20 font-black text-sm">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
              <span className="text-[10px] font-black uppercase text-[#FF6B00] tracking-wider mt-2 bg-white px-2 py-0.5 rounded-md border border-slate-100 shadow-xs">Start</span>
            </div>

            {/* Success Node Indicator Badge */}
            <div className="absolute left-[1130px] top-[50px] flex flex-col items-center z-10">
              <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center border-4 border-white shadow-lg shadow-emerald-500/20 font-black text-sm">
                <Check className="w-4 h-4 stroke-[3]" />
              </div>
              <span className="text-[10px] font-black uppercase text-emerald-600 tracking-wider mt-2 bg-white px-2 py-0.5 rounded-md border border-slate-100 shadow-xs">Success</span>
            </div>

            {/* Alternating Text Blocks (Top and Bottom Node Projections) */}
            {/* 1999 Card */}
            <div className="absolute left-[12%] top-[330px] w-64 text-left space-y-1.5 bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-[0_10px_25px_-5px_rgba(255,107,0,0.18)] transition-all duration-300">
              <div className="text-xs font-black text-[#FF6B00] tracking-wide flex items-center gap-1"><Calendar className="w-3 h-3" /> {milestones[0].year}</div>
              <h4 className="text-sm font-bold text-slate-900">{milestones[0].title}</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">{milestones[0].desc}</p>
            </div>

            {/* 2005 Card */}
            <div className="absolute left-[33%] top-[20px] w-64 text-left space-y-1.5 bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-[0_10px_25px_-5px_rgba(255,107,0,0.18)] transition-all duration-300">
              <div className="text-xs font-black text-[#FF6B00] tracking-wide flex items-center gap-1"><Calendar className="w-3 h-3" /> {milestones[1].year}</div>
              <h4 className="text-sm font-bold text-slate-900">{milestones[1].title}</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">{milestones[1].desc}</p>
              <div className="absolute left-10 bottom-[-24px] w-[2px] h-6 border-l-2 border-dashed border-slate-200" />
              <div className="absolute left-[37px] bottom-[-30px] w-2 h-2 rounded-full bg-[#FF6B00]" />
            </div>

            {/* 2015 Card */}
            <div className="absolute left-[65%] top-[280px] w-64 text-left space-y-1.5 bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-[0_10px_25px_-5px_rgba(255,107,0,0.18)] transition-all duration-300">
              <div className="text-xs font-black text-[#FF6B00] tracking-wide flex items-center gap-1"><Calendar className="w-3 h-3" /> {milestones[2].year}</div>
              <h4 className="text-sm font-bold text-slate-900">{milestones[2].title}</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">{milestones[2].desc}</p>
              <div className="absolute left-10 top-[-24px] w-[2px] h-6 border-l-2 border-dashed border-slate-200" />
              <div className="absolute left-[37px] top-[-30px] w-2 h-2 rounded-full bg-[#FF6B00]" />
            </div>

            {/* 2024 Card */}
            <div className="absolute left-[82%] top-[80px] w-64 text-left space-y-1.5 bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-[0_10px_25px_-5px_rgba(255,107,0,0.18)] transition-all duration-300">
              <div className="text-xs font-black text-[#FF6B00] tracking-wide flex items-center gap-1"><Calendar className="w-3 h-3" /> {milestones[3].year}</div>
              <h4 className="text-sm font-bold text-slate-900">{milestones[3].title}</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">{milestones[3].desc}</p>
              <div className="absolute left-10 bottom-[-24px] w-[2px] h-6 border-l-2 border-dashed border-slate-200" />
              <div className="absolute left-[37px] bottom-[-30px] w-2 h-2 rounded-full bg-[#FF6B00]" />
            </div>

          </div>

          {/* MOBILE RESPONSIVE SIDE-BAR FALLBACK TIMELINE TRACK */}
          <div className="lg:hidden space-y-8 relative before:absolute before:inset-y-0 before:left-4 before:w-1 before:bg-slate-200">
            {milestones.map((m, idx) => (
              <div key={idx} className="relative pl-10 space-y-2">
                <div className="absolute left-1.5 top-1.5 w-6 h-6 rounded-full bg-[#FF6B00] text-white flex items-center justify-center border-2 border-white shadow-md text-xs font-black">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-xs hover:shadow-[0_10px_25px_-5px_rgba(255,107,0,0.15)] transition-all">
                  <span className="text-xs font-black text-[#FF6B00] block">{m.year} — {m.title}</span>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* SECTION 4: Founder Statement Block */}
      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-1/3 flex justify-center">
            <div className="w-64 h-80 rounded-2xl border-4 border-[#FF6B00] bg-slate-800 flex items-center justify-center relative group overflow-hidden shadow-2xl">
              <span className="text-7xl font-black text-slate-700 select-none tracking-widest font-sora">VRS</span>
              <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 backdrop-blur-sm border border-slate-800 p-3 rounded-xl text-center">
                <span className="text-[10px] text-orange-400 font-bold block uppercase tracking-widest">A2Z Leadership</span>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-2/3 space-y-5">
            <span className="bg-orange-600/20 text-[#FF6B00] text-xs font-bold px-3 py-1.5 rounded-full border border-orange-500/20 inline-block uppercase tracking-wider">
              Meet the Founder
            </span>
            <h2 className="text-3xl font-black font-sora text-white tracking-tight">Vikas Ramchandra Shelar</h2>
            <span className="text-orange-500 font-bold text-sm block -mt-3">Founder & Managing Director</span>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed max-w-2xl">
              &ldquo;For over two decades, our core operational priority has remained unchanged: delivering safe, clean, and highly structured travel frameworks across Thane. We don&apos;t just supply vehicles; we orchestrate family legacy journeys and business critical operational logistics with uncompromised dedication.&rdquo;
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-[11px] font-semibold text-slate-200">
              <span className="bg-slate-800 px-3.5 py-2 rounded-xl border border-slate-700">🏆 25+ Years Industrial Authority</span>
              <span className="bg-slate-800 px-3.5 py-2 rounded-xl border border-slate-700">👥 10K+ Local Clients Handled</span>
              <span className="bg-slate-800 px-3.5 py-2 rounded-xl border border-slate-700">📍 Thane Native Operations Since 1999</span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 5: Compliance Indicators */}
      <div className="bg-white py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12 space-y-1">
            <span className="text-[#FF6B00] text-xs font-bold uppercase tracking-wider block">Fully Compliant</span>
            <h2 className="text-2xl font-black font-sora text-slate-900">Government Registered Business Compliance</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-semibold">
            <div className="border-l-4 border-[#FF6B00] bg-slate-50 p-4 rounded-r-xl flex items-center justify-between">
              <div>
                <h4 className="font-bold text-slate-900">Maharashtra RTO Registered</h4>
                <span className="text-[10px] text-slate-400 block uppercase font-medium mt-0.5">Commercial Fleet Permits</span>
              </div>
              <span className="text-green-600 text-lg">✓</span>
            </div>
            <div className="border-l-4 border-[#FF6B00] bg-slate-50 p-4 rounded-r-xl flex items-center justify-between">
              <div>
                <h4 className="font-bold text-slate-900">Commercial All-India License</h4>
                <span className="text-[10px] text-slate-400 block uppercase font-medium mt-0.5">Valid Interstate Permits</span>
              </div>
              <span className="text-green-600 text-lg">✓</span>
            </div>
            <div className="border-l-4 border-[#FF6B00] bg-slate-50 p-4 rounded-r-xl flex items-center justify-between">
              <div>
                <h4 className="font-bold text-slate-900">GST Registered Business</h4>
                <span className="text-[10px] text-slate-400 block uppercase font-medium mt-0.5">Corporate Invoicing Compliant</span>
              </div>
              <span className="text-green-600 text-lg">✓</span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 6: Office Location Information */}
      <div className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h3 className="text-2xl font-black font-sora text-slate-900">Visit Our Thane Headquarters</h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              Walk into our primary operational hub for detailed itinerary planning, offline custom pricing matrices, or manual fleet visual inspections.
            </p>
            <div className="bg-white p-4 rounded-xl border-l-4 border-[#FF6B00] shadow-sm space-y-1">
              <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#FF6B00]" /> Registered Address
              </span>
              <span className="text-xs font-bold text-slate-800">KL Colony, Gandhi Nagar, Kopri, Thane East, Maharashtra 400603</span>
            </div>
            <div className="bg-white p-4 rounded-xl border-l-4 border-[#FF6B00] shadow-sm space-y-1">
              <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider flex items-center gap-1">
                <Phone className="w-3 h-3 text-[#FF6B00]" /> Phone Support
              </span>
              <span className="text-xs font-bold text-slate-800">+91 98765 43210 / +91 022 2543 2109</span>
            </div>
            <div className="bg-white p-4 rounded-xl border-l-4 border-[#FF6B00] shadow-sm space-y-1">
              <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider flex items-center gap-1">
                <Mail className="w-3 h-3 text-[#FF6B00]" /> Email Inquiries
              </span>
              <span className="text-xs font-bold text-slate-800">bookings@a2ztours.com / support@a2ztours.com</span>
            </div>
          </div>
          <div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-white p-2 h-[320px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.234382890989!2d72.9774646!3d19.1849646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b91448b375b1%3s0x3be7b91448b375b1!2sKopri%2C%20Thane%20East%2C%20Thane%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                shadow-sm
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}