'use client';
import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, CheckCircle, Settings, Shield, ShieldAlert } from 'lucide-react';

export default function FleetDetailPage() {
  const params = useParams();
  const capacitySize = params.size || '5';

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 font-dmSans animate-fade-in-up">
      <Link href="/fleet" className="text-xs font-bold text-[#FF6B00] mb-6 flex items-center gap-1 hover:underline">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Fleet Overview
      </Link>
      
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8 space-y-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-black font-sora text-slate-900 uppercase tracking-tight">
            {capacitySize}-Seater Specification Profile[cite: 2]
          </h1>
          <span className="bg-orange-100 text-[#FF6B00] text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider inline-block mt-2">
            Class Segment Capacity: {capacitySize} Passengers[cite: 1, 2]
          </span>
        </div>

        {/* 3-Part Image Grid Template Placeholders */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-200 h-40 rounded-xl flex items-center justify-center text-slate-400 font-mono text-[10px]">Exterior Blueprint Profile</div>
          <div className="bg-slate-200 h-40 rounded-xl flex items-center justify-center text-slate-400 font-mono text-[10px]">Interior Seating Layout</div>
          <div className="bg-slate-200 h-40 rounded-xl flex items-center justify-center text-slate-400 font-mono text-[10px]">Luggage Hold Matrix</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
          {/* Specs Table Column */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="font-black text-base font-sora border-b pb-1.5 text-slate-900 flex items-center gap-1">
              <Settings className="w-4 h-4 text-[#FF6B00]" /> Technical Specifications[cite: 2]
            </h3>
            <table className="w-full text-xs text-left border-collapse">
              <tbody>
                <tr className="border-b border-slate-100"><th className="py-3 font-bold text-slate-400 uppercase tracking-wider">Configuration Layout</th><td className="py-3 font-bold text-slate-800 text-right">Premium Air-Conditioned Configuration[cite: 1, 2]</td></tr>
                <tr className="border-b border-slate-100"><th className="py-3 font-bold text-slate-400 uppercase tracking-wider">Suspension Array</th><td className="py-3 font-bold text-slate-800 text-right">Heavy Duty Hydraulic/Air Suspension Gliders[cite: 1, 2]</td></tr>
                <tr className="border-b border-slate-100"><th className="py-3 font-bold text-slate-400 uppercase tracking-wider">Permit Compliance</th><td className="py-3 font-bold text-slate-800 text-right">All-Maharashtra State Commercial Registered[cite: 1, 2]</td></tr>
                <tr className="border-b border-slate-100"><th className="py-3 font-bold text-slate-400 uppercase tracking-wider">Safety Equipment</th><td className="py-3 font-bold text-slate-800 text-right">GPS Tracking, Speed Governors, First-Aid Hold[cite: 1, 2]</td></tr>
              </tbody>
            </table>
          </div>

          {/* Local Inquiry Prompt Column */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 h-fit">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-900 mb-4 flex items-center gap-1">
              <Shield className="w-4 h-4 text-[#FF6B00]" /> Inquire For This Class[cite: 2]
            </h4>
            <form onSubmit={e => { e.preventDefault(); alert("Class selection inquiry logged successfully!"); }} className="space-y-3">
              <input type="text" placeholder="Your Name" required className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-[#FF6B00]" />
              <input type="tel" placeholder="Your Phone" required className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-[#FF6B00]" />
              <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-md">
                Submit Class Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}