'use client';
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  const [isSending, setIsSending] = useState(false);

  return (
    <div className="w-full bg-white font-dmSans py-12 animate-fade-in-up">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Isolated Input Capture Validation Form Component */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <div>
            <h2 className="text-2xl font-black font-sora text-slate-900 tracking-tight">Drop Us A Direct Operational Inquiry Line</h2>
            <p className="text-gray-400 text-xs mt-0.5">Our dynamic logistics agents monitor server query loops 24/7/365.</p>
          </div>

          <form 
            onSubmit={(e) => { e.preventDefault(); setIsSending(true); setTimeout(() => { alert("Message broadcasted! System token ticket logged."); setIsSending(false); e.target.reset(); }, 1000); }}
            className="space-y-4 text-xs font-semibold text-slate-700"
          >
            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Your Full Name</label>
              <input type="text" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white text-slate-800" placeholder="Vikas Shelar" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Phone Link Line</label>
                <input type="tel" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white text-slate-800" placeholder="9876543210" />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Email Coordinates</label>
                <input type="email" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white text-slate-800" placeholder="support@a2z.com" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Elaborate Message Scope</label>
              <textarea rows="4" required className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white text-slate-800 font-medium" placeholder="Specify your layout constraints details..."></textarea>
            </div>
            <button 
              type="submit" 
              disabled={isSending}
              className="w-full bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold py-3.5 rounded-xl uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" /> {isSending ? 'Dispatching Document Payload...' : 'Dispatch Document Message'}
            </button>
          </form>
        </div>

        {/* Central Operations Coordinate Meta Cards & Mapping Framework */}
        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 space-y-4 shadow-xl">
            <h4 className="font-extrabold text-xs text-[#FF6B00] uppercase tracking-widest flex items-center gap-1"><MapPin className="w-4 h-4" /> Thane Operational Central Hub</h4>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">KL Colony, Gandhi Nagar, Kopri, Thane East, Maharashtra 400603</p>
            <div className="pt-2 text-xs space-y-2 text-slate-400 border-t border-slate-800/80 font-mono">
              <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-[#FF6B00]" /> Direct Hotlines: +91 98765 43210</div>
              <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-[#FF6B00]" /> Technical Matrix: support@a2ztours.com</div>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-inner border border-slate-200 h-64 bg-slate-100 p-1 bg-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.234382890989!2d72.9774646!3d19.1849646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b91448b375b1%3s0x3be7b91448b375b1!2sKopri%2C%20Thane%20East%2C%20Thane%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy"
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
}