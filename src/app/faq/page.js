'use client';
import React, { useState } from 'react';
import { ChevronDown, HelpCircle, FileText, ShieldAlert } from 'lucide-react';

export default function FaqPage() {
  // Track opened accordion item IDs
  const [openId, setOpenId] = useState(null);

  const toggleFaq = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const faqData = [
    {
      category: "General",
      items: [
        {
          id: "gen-1",
          q: "How do I book a trip with A2Z Tours?",
          a: "For the booking process, simply visit our website or contact our customer support team. You can choose your desired route, select your vehicle type, and provide your travel details. We will then confirm your booking and provide you with all the necessary information for your trip."
        },
        {
          id: "gen-2",
          q: "What areas do you serve?",
          a: "We proudly operate premium routes covering Thane, Mumbai, and extensive commercial/pilgrimage loops across the entire state of Maharashtra."
        },
        {
          id: "gen-3",
          q: "Are your vehicles AC?",
          a: "Yes. Our entire fleet, ranging from 5-seater family options up to 50-seater passenger liners and overnight sleeper coaches, is 100% air-conditioned."
        }
      ]
    },
    {
      category: "Booking & Payment",
      items: [
        {
          id: "pay-1",
          q: "What payment methods do you accept?",
          a: "We accept all major credit/debit cards, UPI applications, Net Banking interfaces, and corporate payment gateways."
        },
        {
          id: "pay-2",
          q: "Is advance payment required?",
          a: "Yes, a partial token advance payment is required to lock in your vehicle assignment matrix. The remaining balance can be completed before departure."
        },
        {
          id: "pay-3",
          q: "Will I get a receipt/invoice?",
          a: "Absolutely. All transactions generate instant digital receipts, and we provide full GST-compliant invoices for business logistical structures."
        },
        {
          id: "pay-4",
          q: "What documents are essential for charter confirmation operations?",
          a: "Passengers require valid government-issued photo identity cards (Aadhaar Card, PAN Card, or Driving License) for checklist mapping before boarding."
        }
      ]
    },
    {
      category: "Cancellation Policy",
      items: [
        {
          id: "can-1",
          q: "What is the cancellation policy?",
          a: "Cancellations made 48 hours prior to departure qualify for a full refund framework. Cancellations within shorter intervals incur partial token retention fees."
        },
        {
          id: "can-2",
          q: "Can I reschedule my booking?",
          a: "Yes. Rescheduling requests are processed completely free of extra charges up to 24 hours before your trip, subject to fleet capacity slots."
        },
        {
          id: "can-3",
          q: "What is the absolute deadline framework for cancellation parameter returns?",
          a: "Refund actions are processed directly through our gateway clearing nodes and resolve back into your original banking layout within 5 to 7 working days."
        }
      ]
    }
  ];

  const termsConditions = [
    "A2Z Tours N Travels reserves the right to change routes, timings or vehicles in case of unforeseen circumstances.",
    "Passengers are required to be at the pickup point 15 minutes before departure.",
    "A2Z is not responsible for loss of personal belongings during travel.",
    "All disputes are subject to Thane jurisdiction.",
    "Prices are subject to change. Confirmed bookings at locked price."
  ];

  return (
    <main className="w-full min-h-screen bg-slate-50/70 py-16 px-4 font-dmSans text-slate-800 flex flex-col items-center justify-start selection:bg-orange-100">
      
      {/* Header Deck Area */}
      <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
        <div className="flex items-center justify-center gap-1 text-[#FF6B00] text-xs font-extrabold uppercase tracking-widest">
          <HelpCircle className="w-4 h-4" /> Help Terminal Hub
        </div>
        <h1 className="text-2xl md:text-4xl font-black font-sora text-slate-900 tracking-tight leading-tight">
          FAQs & Regulations
        </h1>
        <p className="text-slate-500 text-xs md:text-sm font-medium">
          Review our service guidelines, clear cancellation policies, and legal parameters.
        </p>
      </div>

      <div className="w-full max-w-4xl space-y-14">
        
        {/* LOOP ACCORDION CATEGORIES */}
        {faqData.map((cat, cIdx) => (
          <div key={cIdx} className="space-y-4">
            
            {/* Category Header with Orange Underline bar */}
            <div className="border-b-2 border-[#FF6B00] pb-2 text-left">
              <h2 className="text-xl font-black font-sora text-slate-900 tracking-tight">
                {cat.category}
              </h2>
            </div>

            {/* Individual Category Items Stack */}
            <div className="space-y-4">
              {cat.items.map((item) => {
                const isCurrentOpen = openId === item.id;
                
                return (
                  <div 
                    key={item.id}
                    className="w-full rounded-2xl border border-slate-200 bg-white transition-all duration-300 shadow-2xs overflow-hidden"
                  >
                    {/* 
                      TRIGGER BUTTON AREA:
                      - Changes instantly to solid vibrant orange bg-brandOrange (#FF6B00) when active.
                      - Text color switches cleanly to pure white as shown in image_33eaf7.png.
                    */}
                    <button
                      type="button"
                      onClick={() => toggleFaq(item.id)}
                      className={`w-full px-6 py-4.5 flex items-center justify-between text-left transition-all duration-300 cursor-pointer select-none ${
                        isCurrentOpen 
                          ? 'bg-[#FF6B00] text-white' 
                          : 'bg-white text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-xs md:text-sm font-bold tracking-wide leading-snug">
                        {item.q}
                      </span>
                      <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                        isCurrentOpen ? 'rotate-180 text-white' : 'text-slate-800'
                      }`} />
                    </button>

                    {/* 
                      ULTRA-SMOOTH ACCORDION TRANSITION:
                      - Uses a modern CSS Grid transition trick to scale height from auto to exact pixel bounding boxes smoothly.
                    */}
                    <div 
                      className={`grid transition-all duration-300 ease-in-out text-slate-600 ${
                        isCurrentOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="p-6 text-xs md:text-sm font-medium text-slate-600 leading-relaxed bg-white">
                          {item.a}
                        </div>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        ))}

        {/* TERMS & CONDITIONS DECK CONTAINER */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm text-left space-y-4 transition-all duration-300 hover:shadow-[0_10px_25px_-5px_rgba(255,107,0,0.15)]">
          <div className="flex items-center gap-2 pb-1 border-b border-slate-100">
            <FileText className="w-5 h-5 text-[#FF6B00]" />
            <h3 className="text-lg font-black font-sora text-slate-900 tracking-tight">
              Terms & Conditions
            </h3>
          </div>
          
          <ol className="space-y-3 text-xs md:text-sm text-slate-600 font-medium leading-relaxed list-none pl-0">
            {termsConditions.map((term, tIdx) => (
              <li key={tIdx} className="flex items-start gap-3">
                <span className="text-[#FF6B00] font-black shrink-0 mt-0.5">{tIdx + 1}.</span>
                <p>{term}</p>
              </li>
            ))}
          </ol>

          <div className="pt-2 flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            <ShieldAlert className="w-3.5 h-3.5 text-slate-400" />
            <span>Thane Jurisdiction Legal Regulatory Code Frame</span>
          </div>
        </div>

      </div>
    </main>
  );
}