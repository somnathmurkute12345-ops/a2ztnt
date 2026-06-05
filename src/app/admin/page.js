'use client';
import React, { useState } from 'react';
import { Shield, LayoutDashboard, ClipboardList, Database } from 'lucide-react';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [tokenInput, setTokenInput] = useState('');

  const executeAuthCheck = (e) => {
    e.preventDefault();
    if (tokenInput === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert("Invalid configuration authorization secret credentials.");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-sm mx-auto my-24 bg-white p-6 rounded-3xl border border-slate-200 shadow-xl text-center space-y-4 font-dmSans animate-fade-in-up">
        <div className="w-12 h-12 rounded-full bg-orange-50 text-[#FF6B00] flex items-center justify-center mx-auto"><Shield className="w-6 h-6" /></div>
        <h3 className="font-extrabold text-slate-900 font-sora text-base">Admin Security Authorization</h3>
        <p className="text-[11px] text-slate-400 px-1">Provide password validation keys to append logs directly to external synchronized frames.</p>
        <form onSubmit={executeAuthCheck} className="space-y-3">
          <input 
            type="password" 
            placeholder="Enter authorization credentials" 
            value={tokenInput}
            onChange={(e) => setTokenInput(e.target.value)}
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-center text-xs font-bold outline-none focus:border-[#FF6B00]" 
          />
          <button type="submit" className="w-full bg-[#FF6B00] text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer">Unlock Secure Workspace</button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 font-dmSans animate-[fadeIn_0.3s_ease]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-lg gap-4">
        <div>
          <h2 className="text-xl font-black font-sora">System Management Workspace</h2>
          <span className="text-[10px] font-mono text-green-400 bg-green-950/50 px-2 py-0.5 rounded border border-green-900 mt-1 inline-block">Cloud Linked Synchronization Active</span>
        </div>
        <button onClick={() => { setIsAuthenticated(false); setTokenInput(''); }} className="bg-slate-800 hover:bg-slate-700 text-xs font-bold px-4 py-2 rounded-xl border border-slate-700 tracking-wider">Terminate Session</button>
      </div>

      {/* Kanban Pipeline Lead Management Component Grid */}
      <div className="space-y-3">
        <h3 className="font-extrabold text-xs uppercase tracking-widest text-slate-400 flex items-center gap-1"><ClipboardList className="w-4 h-4 text-[#FF6B00]" /> Charter Lead Pipeline Kanban Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold">
          <div className="bg-slate-100 p-4 rounded-2xl border border-slate-200/60 min-h-[140px] space-y-2">
            <span className="text-[10px] uppercase font-black text-slate-400 block border-b pb-1">New Inquiries (1)</span>
            <div className="bg-white p-3 rounded-xl border border-slate-200/40 shadow-sm"><span className="text-[#FF6B00] font-bold block text-[10px]">TCS Thane Team Shuttle</span>50-Seater Glider specification requested.</div>
          </div>
          <div className="bg-slate-100 p-4 rounded-2xl border border-slate-200/60 min-h-[140px] space-y-2">
            <span className="text-[10px] uppercase font-black text-slate-400 block border-b pb-1">Quotes Dispatched (1)</span>
            <div className="bg-white p-3 rounded-xl border border-slate-200/40 shadow-sm"><span className="text-blue-600 font-bold block text-[10px]">Kulkarni Marriage Loop</span>Rate matrix generated via email link loops.</div>
          </div>
          <div className="bg-slate-100 p-4 rounded-2xl border border-slate-200/60 min-h-[140px] space-y-2">
            <span className="text-[10px] uppercase font-black text-slate-400 block border-b pb-1">Advance Cleared (1)</span>
            <div className="bg-green-50/60 border border-green-200 p-3 rounded-xl shadow-sm"><span className="text-green-600 font-bold block text-[10px]">Sai Mandir Mandal Trust</span>Token allocation synchronized cleanly.</div>
          </div>
        </div>
      </div>

      {/* Real-time Google Sheets Append Row Database Interface Simulation Table */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-900 flex items-center gap-1"><Database className="w-4 h-4 text-[#FF6B00]" /> Google Sheets Transaction Sync Log Console</h4>
          <span className="text-[10px] font-bold text-green-600 bg-green-50 border border-green-200 rounded px-2 py-0.5 uppercase tracking-wider">Live Active Link</span>
        </div>
        <div className="overflow-x-auto text-xs font-medium">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 uppercase text-[10px] tracking-wider"><th className="p-3">Timestamp Link</th><th className="p-3">Customer Name</th><th className="p-3">Allocated Class</th><th className="p-3">Financial Total</th><th className="p-3">Channel Path</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              <tr className="hover:bg-slate-50/50"><td className="p-3 font-mono text-slate-500">2026-06-03 14:22</td><td className="p-3 font-bold text-slate-900">Ramesh G. Joshi</td><td className="p-3">Shirdi Fixed Loop</td><td className="p-3 font-black text-slate-900">₹998</td><td className="p-3"><span className="bg-purple-100 text-purple-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full">UPI Gateway</span></td></tr>
              <tr className="hover:bg-slate-50/50"><td className="p-3 font-mono text-slate-500">2026-06-03 11:05</td><td className="p-3 font-bold text-slate-900">Nitin Diagnostics Lab</td><td className="p-3">7-Seater Family Custom</td><td className="p-3 font-black text-slate-900">₹8,400</td><td className="p-3"><span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full">B2B Invoice</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}