'use client';
import React from 'react';

export default function BoardingPass({ ticketData }) {
  if (!ticketData) return null;

  const { ticketId, name, seats, pickupNode, journeyDate, totalAmount } = ticketData;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 animate-[fadeIn_0.5s_ease]">
      {/* Dashboard Print Blueprint Shell Container */}
      <div className="bg-white rounded-3xl border-2 border-dashed border-orange-400 bg-orange-50/10 p-6 shadow-xl relative overflow-hidden print:border-solid print:shadow-none print:p-0">
        
        {/* Dynamic Watermark Indicator Ribbon */}
        <div className="absolute -top-6 -left-6 bg-[#FF6B00] text-white w-24 h-24 rounded-full flex items-center justify-center font-bold text-[10px] rotate-45 pt-8 print:hidden">
          CONFIRMED
        </div>
        
        <div className="flex justify-between items-start border-b border-dashed border-slate-200 pb-5 mb-5 ml-12 print:ml-0">
          <div>
            <h3 className="font-black text-slate-900 text-lg tracking-wide">A2Z-TOURS-AND-TRAVELS</h3>
            <span className="text-[10px] text-slate-400 block uppercase font-extrabold tracking-widest">Thane Commercial Boarding Voucher</span>
          </div>
          <div className="text-right">
            <span className="text-[9px] text-gray-400 block uppercase font-bold tracking-wider">Ticket Manifest ID</span>
            <span className="text-sm font-mono font-bold text-slate-800 tracking-tight">{ticketId || 'A2Z-9931-TK'}</span>
          </div>
        </div>

        {/* Meta Specification Variables Matrix Grid */}
        <div className="grid grid-cols-2 gap-y-5 gap-x-4 text-xs font-semibold text-slate-700 mb-6 border-b border-slate-100 pb-6">
          <div>
            <span className="text-[9px] text-gray-400 block uppercase font-bold mb-0.5">Primary Passenger</span>
            <span className="text-slate-900 font-extrabold text-sm">{name || '-'}</span>
          </div>
          <div>
            <span className="text-[9px] text-gray-400 block uppercase font-bold mb-0.5">Allocated Seat Profile</span>
            <span className="text-[#FF6B00] font-black text-sm tracking-wide">{seats?.join(', ') || '-'}</span>
          </div>
          <div>
            <span className="text-[9px] text-gray-400 block uppercase font-bold mb-0.5">Pickup Node Point</span>
            <span className="text-slate-900 font-bold">{pickupNode || '-'}</span>
          </div>
          <div>
            <span className="text-[9px] text-gray-400 block uppercase font-bold mb-0.5">Journey Target Date</span>
            <span className="text-slate-900 font-bold">{journeyDate || '-'}</span>
          </div>
        </div>

        {/* QR Core Module Authorization Layout Block */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm w-full sm:w-auto">
            {/* Square QR Emulation Blueprint */}
            <div className="w-16 h-16 bg-slate-900 flex-shrink-0 flex items-center justify-center text-white text-[9px] font-black p-2 text-center leading-none rounded-xl">
              A2Z VALID QR
            </div>
            <p className="text-[10px] text-slate-400 max-w-xs leading-relaxed font-medium">
              Present this structural layout pass directly to the pilot interface module upon boarding array execution sequence.
            </p>
          </div>
          
          <div className="text-right flex flex-col items-end w-full sm:w-auto">
            <span className="text-[9px] text-gray-400 block uppercase font-bold">Gross Consolidated Fare</span>
            <span className="text-xl font-black text-slate-900 mb-2">₹{totalAmount || '0'}</span>
            <button 
              onClick={() => window.print()} 
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs px-4 py-2.5 rounded-xl font-bold shadow-md transition-colors print:hidden flex items-center gap-1.5"
            >
              📥 Download Pass Blueprint
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}