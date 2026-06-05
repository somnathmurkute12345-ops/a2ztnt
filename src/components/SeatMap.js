'use client';
import React from 'react';
import { SteeringWheel } from 'lucide-react'; // Premium monochromatic SVG cockpit wheel asset

// Custom SVG Component perfectly recreating the geometry from image_d8049f.png
const BusSeatIcon = ({ className = 'w-7 h-7' }) => (
  <svg 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    {/* Main Backrest / Headrest Geometry */}
    <path 
      d="M25 25C25 19.4772 29.4772 15 35 15H65C70.5228 15 75 19.4772 75 25V60H25V25Z" 
      stroke="currentColor" 
      strokeWidth="6" 
      strokeLinejoin="round"
    />
    {/* Wrap-around Cushion & Armrest Container Layer */}
    <path 
      d="M15 45C15 39.4772 19.4772 35 25 35H30V65H25C19.4772 65 15 60.5228 15 55V45Z" 
      stroke="currentColor" 
      strokeWidth="6" 
      strokeLinejoin="round"
    />
    <path 
      d="M70 35H75C80.5228 35 85 39.4772 85 45V55C85 60.5228 80.5228 65 75 65H70V35Z" 
      stroke="currentColor" 
      strokeWidth="6" 
      strokeLinejoin="round"
    />
    <path 
      d="M20 65H80C85.5228 65 90 69.4772 90 75V80C90 82.7614 87.7614 85 85 85H15C12.2386 85 10 82.7614 10 80V75C10 69.4772 12.2386 65 15 65H20Z" 
      stroke="currentColor" 
      strokeWidth="6" 
      strokeLinejoin="round"
    />
  </svg>
);

// THE CRITICAL FIX: Destructure controlled properties directly from parent tours page route
export default function SeatMap({ layoutType, selectedSeats = [], onSeatClick }) {
  
  // Simulated database for booked seats on this current chassis run
  const bookedSeats = [3, 14, 27, 28, 42];

  // Generates 12 structural rows for a perfect 48 seat manifestation
  const totalRows = 12;

  return (
    <div className="w-full max-w-xl mx-auto bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm font-dmSans text-slate-700">
      
      {/* Front Dashboard Deck Indicator */}
      <div className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 mb-10 text-center text-[10px] font-black tracking-widest text-slate-400 uppercase flex items-center justify-between px-6">
        <span className="tracking-wider text-slate-500 font-bold">Driver Cockpit Console</span>
        <div className="flex items-center gap-1 text-[#FF6B00] animate-pulse">
          <span className="text-[9px] font-black tracking-widest">FRONT</span>
          <div className="w-5 h-5 rounded-full border border-slate-300 flex items-center justify-center font-bold text-slate-400">
            🛞
          </div>
        </div>
      </div>

      {/* The 48-Seat Layout Matrix */}
      <div className="space-y-4">
        {Array.from({ length: totalRows }).map((_, rowIndex) => {
          // Calculate explicit linear mapping indices for a 2x2 configuration per row
          const seatL1 = rowIndex * 4 + 1;
          const seatL2 = rowIndex * 4 + 2;
          const seatR1 = rowIndex * 4 + 3;
          const seatR2 = rowIndex * 4 + 4;

          return (
            <div key={rowIndex} className="flex items-center justify-between group">
              {/* Row Sequential Badge Indicator */}
              <span className="text-[10px] font-black text-slate-300 w-5 text-left group-hover:text-orange-500 transition-colors">
                {String(rowIndex + 1).padStart(2, '0')}
              </span>

              {/* LEFT COLUMN PAIR (2 Seats) */}
              <div className="flex gap-3">
                {[seatL1, seatL2].map((seatNum) => {
                  const isBooked = bookedSeats.includes(seatNum);
                  
                  // Normalize standard string element string lookup check
                  const isSelected = selectedSeats.includes(String(seatNum));

                  return (
                    <button
                      key={seatNum}
                      type="button"
                      disabled={isBooked}
                      // Pass clean raw parameter identifier integer safely up the wire
                      onClick={() => onSeatClick(seatNum)}
                      className={`relative p-1 rounded-xl transition-all transform active:scale-95 flex flex-col items-center justify-center group/seat cursor-pointer ${
                        isBooked ? 'text-slate-200 cursor-not-allowed' :
                        isSelected ? 'text-[#FF6B00] scale-105 drop-shadow-[0_4px_10px_rgba(255,107,0,0.2)]' : // Controlled selection orange transformation
                        'text-slate-500 hover:text-orange-500'
                      }`}
                    >
                      <BusSeatIcon className="w-8 h-8 md:w-9 md:h-9" />
                      <span className={`text-[9px] font-black mt-0.5 ${
                        isBooked ? 'text-slate-300' : isSelected ? 'text-orange-600' : 'text-slate-400'
                      }`}>
                        {seatNum}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* MIDDLE AISLE GAP LAYER — Custom space barrier separation row */}
              <div className="w-12 md:w-16 h-8 border-x border-dashed border-slate-200 flex items-center justify-center">
                <span className="text-[8px] tracking-widest text-slate-300 font-bold uppercase pointer-events-none hidden md:inline">
                  Aisle
                </span>
              </div>

              {/* RIGHT COLUMN PAIR (2 Seats) */}
              <div className="flex gap-3">
                {[seatR1, seatR2].map((seatNum) => {
                  const isBooked = bookedSeats.includes(seatNum);
                  const isSelected = selectedSeats.includes(String(seatNum));

                  return (
                    <button
                      key={seatNum}
                      type="button"
                      disabled={isBooked}
                      onClick={() => onSeatClick(seatNum)}
                      className={`relative p-1 rounded-xl transition-all transform active:scale-95 flex flex-col items-center justify-center group/seat cursor-pointer ${
                        isBooked ? 'text-slate-200 cursor-not-allowed' :
                        isSelected ? 'text-[#FF6B00] scale-105 drop-shadow-[0_4px_10px_rgba(255,107,0,0.2)]' : // Controlled selection orange transformation
                        'text-slate-500 hover:text-orange-500'
                      }`}
                    >
                      <BusSeatIcon className="w-8 h-8 md:w-9 md:h-9" />
                      <span className={`text-[9px] font-black mt-0.5 ${
                        isBooked ? 'text-slate-300' : isSelected ? 'text-orange-600' : 'text-slate-400'
                      }`}>
                        {seatNum}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Meta Legend Array */}
      <div className="mt-8 pt-5 border-t border-slate-100 grid grid-cols-3 text-[10px] font-black text-slate-400 tracking-wider text-center uppercase">
        <div className="flex flex-col items-center gap-1.5">
          <BusSeatIcon className="w-6 h-6 text-slate-400" />
          <span>Available</span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <BusSeatIcon className="w-6 h-6 text-slate-200" />
          <span>Booked</span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <BusSeatIcon className="w-6 h-6 text-[#FF6B00]" />
          <span className="text-[#FF6B00]">Selected ({selectedSeats.length})</span>
        </div>
      </div>
    </div>
  );
}