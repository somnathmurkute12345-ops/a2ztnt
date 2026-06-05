'use client';
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, User, Trash2 } from 'lucide-react';

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Namaskar! 🙏 Welcome to A2Z Tours & Travels. I'm SATHI, your smart AI travel companion. How can I help you plan your journey across Maharashtra today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Smooth layout scroll anchor management
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Clear chat logs functionality handler
  const handleClearChat = () => {
    if (confirm("Are you sure you want to reset your conversation logs with SATHI?")) {
      setMessages([
        {
          id: 1,
          sender: 'bot',
          text: "Logs cleared! I am ready for your next travel query. Where would you like to explore?"
        }
      ]);
    }
  };

  // HIGHLY CAPABLE EXTENDED INTELLIGENCE ROUTING ENGINE
  const generateBotResponse = (userInput) => {
    const query = userInput.toLowerCase().trim();

    // Greeting variations
    if (/^(hi|hello|hey|namaskar|hello sathi|hi sathi)/.test(query)) {
      return "Hello! I can help you check specific tour packages (Shirdi, Akkalkot, Ashtavinayak), explore our A/C vehicle fleet limits, find custom charter pricing, or locate our central hub office in Thane. What are you looking to do?";
    }

    // Shirdi Package Queries
    if (query.includes('shirdi') || query.includes('sai')) {
      return "🕌 **Shirdi Sai Devotional Yatra:**\n• **Departure:** Every Friday from Thane East.\n• **Pricing:** ₹1,500 per seat.\n• **Inclusions:** Premium multi-axle A/C coach transport, VIP fast-track darshan assistance, food packaging, and comfortable hotel arrangement. Should I help you open the direct booking form?";
    }

    // Akkalkot Package Queries
    if (query.includes('akkalkot') || query.includes('swami') || query.includes('tuljapur')) {
      return "🛕 **Akkalkot & Tuljapur Ring Yatra:**\n• **Departure:** Every Wednesday from Thane East.\n• **Pricing:** ₹2,000 per seat.\n• **Speciality:** Designed with scheduled rest breaks and dedicated assistance for elderly travelers. Let me know if you would like to reserve a window seat!";
    }

    // Ashtavinayak Package Queries
    if (query.includes('ashtavinayak') || query.includes('ganesha')) {
      return "🐘 **Ashtavinayak Holy Tour:** A comprehensive 3-day spiritual circuit covering all 8 historic Ganesha temples smoothly from Thane. Includes curated family lodging and on-board guides. Tap 'Book Now' on the header layout to lock in your seasonal group dates.";
    }

    // Specific Fleet Car/Bus Capability Matrix
    if (query.includes('fleet') || query.includes('car') || query.includes('bus') || query.includes('vehicle') || query.includes('capacity')) {
      if (query.includes('wagon r') || query.includes('wagonr')) {
        return "🚗 **Maruti Wagon R (A/C):** Cozy 5-seater option perfect for tight family sightseeing loops or budget transfers.";
      }
      if (query.includes('xcent')) {
        return "🚗 **Hyundai Xcent (A/C):** Smart 5-seater sedan layout with an extra-large isolated boot trunk to keep luggage stacks secure.";
      }
      if (query.includes('scorpio')) {
        return "🚙 **Mahindra Scorpio (A/C):** 7-seater rugged SUV format with dominant road visibility, built for rough routes.";
      }
      if (query.includes('eeco')) {
        return "🚐 **Maruti Eeco (A/C):** 7-seater multi-utility budget option for affordable drop-offs.";
      }
      if (query.includes('xylo')) {
        return "🚙 **Mahindra Xylo (A/C):** Generous 9-seater cabin containing maximum legroom room extensions for family frames.";
      }
      if (query.includes('tempo') || query.includes('traveller') || query.includes('21')) {
        return "🚌 **Force Tempo Traveller (A/C):** High-back premium 21-seater pushback configurations. (Note: We manage 2 identical units for double group capacity!)";
      }
      if (query.includes('minibus') || query.includes('30')) {
        return "🚌 **Eicher Minibus (A/C):** 30-seater medium-sized wide configuration coach tailored for corporate transport and wedding parties.";
      }
      if (query.includes('48') || query.includes('luxury liner') || query.includes('bharatbenz')) {
        return "🚎 **BharatBenz Luxury Coach (A/C):** High-tier 48-seater tour configuration featuring underneath heavy cargo holds and ambient individual cooling nodes.";
      }
      if (query.includes('sleeper') || query.includes('volvo') || query.includes('night')) {
        return "🛌 **Volvo Premium Sleeper Coach (A/C):** Luxury multi-berth sleeping layers fitted with privacy drop curtains and charging links for overnight long-distance transit loops.";
      }
      return "🚌 **A2Z 100% Air-Conditioned Fleet Availability:** We operate Wagon R (5 seats), Xcent (5 seats), Scorpio (7 seats), Eeco (7 seats), Xylo (9 seats), dual 21-seater Tempo Travellers, 30-seater minibuses, and luxury 48-seater/Sleeper long-distance liners. What size is your traveling party?";
    }

    // Location / Hub Queries
    if (query.includes('where') || query.includes('location') || query.includes('office') || query.includes('address') || query.includes('thane') || query.includes('kopri')) {
      return "📍 **Central Hub Coordinates:** Come visit our office at KL Colony, Gandhi Nagar, Kopri, Thane East, Maharashtra 400603. Our timings are Monday to Saturday: 7 AM – 9 PM, and Sundays: 8 AM – 6 PM.";
    }

    // Contact Coordinates
    if (query.includes('contact') || query.includes('phone') || query.includes('call') || query.includes('number') || query.includes('email')) {
      return "📞 **A2Z Contact Details:**\n• **Hotline:** +91 98765 43210\n• **Email Address:** info@a2ztours.in\n• **WhatsApp Support:** Reach us directly for quick scheduling coordination.";
    }

    // Fallback Context-aware Intelligent Route Prompt
    return "I am on it! To configure your custom pricing layout, tell me: Your departure date, destination city (e.g., Mahabaleshwar, Lonavala, Alibaug), and passenger head count so I can map out the ideal A/C vehicle model for your group quote!";
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: input.trim()
    };

    setMessages((prev) => [...prev, userMessage]);
    const userQuery = input;
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: generateBotResponse(userQuery)
        }
      ]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] font-dmSans selection:bg-orange-200">
      
      {/* 
        FLOATING ACTION TRIGGER BUBBLE
        - Shifted colors to dynamic amber-orange theme parameters
        - Implemented gradient patterns moving loop sequence animations
      */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-[size:200%_auto] animate-gradient-shift text-white font-black px-6 py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 border border-white/20 cursor-pointer"
        >
          {/* 4-Stem Star moving animation icon layer */}
          <Sparkles className="w-4 h-4 text-white animate-spin duration-[6s] shrink-0" />
          <span className="text-xs uppercase tracking-widest font-black">Ask SATHI</span>
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-400"></span>
          </span>
        </button>
      )}

      {/* CHAT WINDOW INTERFACE */}
      {isOpen && (
        <div className="w-[360px] sm:w-[410px] h-[520px] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-8 duration-300">
          
          {/* 
            UPGRADED CUSTOM THEME CHAT HEADER
            - Removed dark navy style from image_a1751e.png
            - Styled with site-consistent energetic brand layout patterns
          */}
          <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-[size:200%_auto] animate-gradient-shift p-4 flex items-center justify-between border-b border-orange-100 text-white">
            <div className="flex items-center gap-2.5">
              {/* Profile face replaced with an active 4-stem star icon mapping */}
              <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-inner">
                <Sparkles className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-black font-sora tracking-wide flex items-center gap-1.5 text-white">
                  SATHI Assistant
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse border border-white/20" />
                </h3>
                <p className="text-[10px] text-orange-50 font-bold uppercase tracking-wider">A2Z Automated Expert Guide</p>
              </div>
            </div>
            
            <div className="flex items-center gap-1">
              {/* Clean Chat Garbage Node Button */}
              <button 
                onClick={handleClearChat}
                title="Clear Chat History"
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* MESSAGE CHAT REGION */}
          <div className="flex-1 overflow-y-auto p-4 bg-slate-50/60 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {/* Dynamic Avatar Nodes */}
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-xs text-xs font-bold ${
                  msg.sender === 'user' ? 'bg-[#FF6B00] text-white' : 'bg-slate-900 text-white'
                }`}>
                  {msg.sender === 'user' ? (
                    <User className="w-3.5 h-3.5" />
                  ) : (
                    /* 4-Stem Moving Avatar Star instead of robot face icon */
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin duration-[8s]" />
                  )}
                </div>

                {/* Text Block Layer */}
                <div className={`p-3.5 rounded-2xl text-xs leading-relaxed font-medium whitespace-pre-line shadow-xs ${
                  msg.sender === 'user'
                    ? 'bg-[#FF6B00] text-white rounded-tr-none font-bold font-dmSans'
                    : 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-none font-dmSans'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {/* AI Calculation State Loading Dots */}
            {isTyping && (
              <div className="flex gap-2.5 max-w-[85%] mr-auto">
                <div className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs text-xs">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin duration-[8s]" />
                </div>
                <div className="bg-white border border-slate-200/60 px-4 py-3 rounded-2xl rounded-tl-none shadow-xs flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div className="h-1" ref={messagesEndRef} />
          </div>

          {/* INPUT FIELDS SECTION BAR */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-100 bg-white flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Shirdi routes, Wagon R availability..."
              className="flex-1 px-4 py-3 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500 focus:bg-white transition-all text-slate-800 font-semibold"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:opacity-30 text-white transition-all shadow-md shrink-0 cursor-pointer flex items-center justify-center"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
}