'use client';
import React, { useState } from 'react';
import { Bus, UserCheck, PhoneCall } from 'lucide-react';

export default function DriverPage() {
  const [isLogged, setIsLogged] = useState(false);
  const [pin, setPin] = useState('');
  const [checklist, setChecklist] = useState([
    { id: 1, name: 'Ramesh Joshi', seat: '4', stop: 'Kopri Thane East Central', status: 'pending' },
    { id: 2, name: 'Anjali Patil', seat: '12', stop: 'Teen Hath Naka Junction', status: 'pending' }
  ]);

  const processBoardingState = (id, targetStatus) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, status: targetStatus } : item));
  };

  if (!isLogged) {
    return (
      <div className="max-w-sm mx-auto my-24 bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 text-center space-y-4 font-dmSans shadow-2xl animate-fade-in-up">
        <div className="w-12 h-12 rounded-full bg-slate-800 text-[#FF6B00] flex items-center justify-center mx-auto"><Bus className="w-6 h-6" /></div>
        <h3 className="font-extrabold text-base font-sora">Pilot Fleet Identity Gate</h3>
        <p className="text-[11px] text-slate-400">Provide localized pilot PIN tokens to populate active deployment manifests.</p>
        <form onSubmit={(e) => { e.preventDefault(); if(pin === 'driver123') { setIsLogged(true); } else { alert("Wrong verification token configuration."); } }} className="space-y-3">
          <input 
            type="password" 
            placeholder="Enter Pilot PIN code (driver123)" 
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            className="w-full p-3 bg-slate-800 border border-slate-700 text-center font-bold text-white rounded-xl text-xs outline-none focus:border-[#FF6B00]" 
          />
          <button type="submit" className="w-full bg-[#FF6B00] hover:bg-orange-700 text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-md transition-colors cursor-pointer">Authorize Operational Duty</button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 font-dmSans space-y-6 animate-fade-in-up">
      <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 text-white flex justify-between items-center shadow-md">
        <div>
          <span className="text-[10px] text-orange-400 font-bold uppercase tracking-wider block">Active Unit Alignment</span>
          <h2 className="font-black font-sora text-base">MH-04-GP-8831 (38-Seater Glider)</h2>
          <span className="text-xs text-slate-400">Circuit Sector: Shirdi Friday Run</span>
        </div>
        <button onClick={() => { setIsLogged(false); setPin(''); }} className="text-xs font-bold bg-slate-900 px-3.5 py-2 border border-slate-700 text-slate-400 rounded-xl hover:text-white transition-colors">Exit Workspace</button>
      </div>

      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase text-slate-400 tracking-widest flex items-center gap-1"><UserCheck className="w-4 h-4 text-[#FF6B00]" /> Passenger manifest check-off pipeline</h4>
        
        {checklist.map(p => (
          <div 
            key={p.id} 
            className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 ${p.status === 'boarded' ? 'bg-green-50/80 border-green-200 shadow-inner' : p.status === 'noshow' ? 'bg-red-50/80 border-red-200' : 'bg-white border-slate-200 shadow-sm'}`}
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-orange-600 font-black">SEAT {p.seat}</span>
                <h5 className="font-extrabold text-sm text-slate-900">{p.name}</h5>
              </div>
              <span className="text-xs text-slate-400 block mt-1 font-medium">📍 Node Stop Terminal: {p.stop}</span>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <a href="tel:+919876543210" className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center justify-center text-slate-700 transition-colors" title="Call Line"><PhoneCall className="w-3.5 h-3.5" /></a>
              {p.status === 'pending' ? (
                <>
                  <button onClick={() => processBoardingState(p.id, 'boarded')} className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-sm transition-colors cursor-pointer">Board</button>
                  <button onClick={() => processBoardingState(p.id, 'noshow')} className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer">No Show</button>
                </>
              ) : (
                <span className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border ${p.status === 'boarded' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-100 text-red-700 border-red-200'}`}>{p.status}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}