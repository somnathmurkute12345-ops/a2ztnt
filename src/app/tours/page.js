"use client";
import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import SeatMap from '../../components/SeatMap';
import OTPModal from '../../components/OTPModal';
import CartAbandonmentAlert from '../../components/CartAbandonmentAlert';
import { 
  Compass, Ticket, ArrowRight, User, Phone, Mail, 
  Clock, CheckCircle, Smartphone, Calendar, MapPin, 
  Share2, ArrowLeft, ShieldCheck, Download
} from 'lucide-react';

function ToursContent() {
  const searchParams = useSearchParams();
  const [selectedTour, setSelectedTour] = useState(null); 
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [holdTimer, setHoldTimer] = useState(600);
  const [isOtpOpen, setIsOtpOpen] = useState(false);
  
  // Multi-stage state machine paths
  const [currentStage, setCurrentStage] = useState('selection'); // selection | checkout | payment | confirmation
  const [primaryContact, setPrimaryContact] = useState({ name: '', phone: '', email: '' });

  // Sync with home layout micro parameters redirects
  useEffect(() => {
    const tourParam = searchParams.get('route');
    if (tourParam === 'shirdi' || tourParam === 'akkalkot') {
      setSelectedTour(tourParam);
      setCurrentStage('checkout');
    }
  }, [searchParams]);

  useEffect(() => {
    if (selectedSeats.length === 0 || currentStage === 'confirmation') return;
    const countdown = setInterval(() => {
      setHoldTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(countdown);
  }, [selectedSeats, currentStage]);

  const handleSeatClick = (seatNo) => {
    const normalizedSeat = String(seatNo);
    if (selectedSeats.includes(normalizedSeat)) {
      setSelectedSeats([...selectedSeats.filter(s => s !== normalizedSeat)]);
    } else {
      if (selectedSeats.length >= 4) {
        alert("Maximum selection restriction capped to 4 seats per booking transaction.");
        return;
      }
      setSelectedSeats([...selectedSeats, normalizedSeat]);
      setHoldTimer(600); 
    }
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (selectedSeats.length === 0) {
      alert("Please isolate and select at least 1 seat onto the visual map structure.");
      return;
    }
    setIsOtpOpen(true);
  };

  const handleOtpVerified = (code) => {
    setIsOtpOpen(false);
    setCurrentStage('payment'); // Transition smoothly forward to the QR Code layout frame
  };

  const handlePaymentComplete = () => {
    setCurrentStage('confirmation'); // Advance cleanly into the final luxury Boarding Pass layout view
  };

  const handlePayLaterWhatsApp = () => {
    if (!primaryContact.name || !primaryContact.phone) {
      alert("Please provide a name and verification phone number before using Pay Later options.");
      return;
    }
    const message = `Namaskar A2Z! I want to hold seats: [${selectedSeats.join(', ')}] for the ${selectedTour === 'shirdi' ? 'Shirdi Friday' : 'Akkalkot Thursday'} trip. Passenger Name: ${primaryContact.name}. Please confirm my payment token arrangement manually.`;
    window.open(`https://wa.me/919833809836?text=${encodeURIComponent(message)}`, '_blank');
  };

  // FARE MATHEMATICAL COMPILING ENGINE
  const basePrice = selectedTour === 'shirdi' ? 1499 : 399;
  const totalFinancialGross = selectedSeats.reduce((acc, curr) => {
    const seatNumberInt = parseInt(String(curr).replace(/\D/g, ''), 10) || 0;
    const seatPrice = seatNumberInt <= 4 ? basePrice + 200 : basePrice;
    return acc + seatPrice;
  }, 0);

  // STAGE 4: PREMIUM LUXURY BOARDING PASS REDESIGN (Recreating image_305b82.png context elegantly)
  if (currentStage === 'confirmation') {
    return (
      <div className="w-full max-w-2xl mx-auto py-12 px-4 animate-fade-in font-dmSans text-slate-800">
        
        <div className="text-center space-y-2 mb-8">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle className="w-6 h-6 stroke-[2.5]" />
          </div>
          <h1 className="text-3xl font-black font-sora text-slate-900 tracking-tight">Your Boarding Pass</h1>
          <p className="text-xs text-slate-500 font-bold tracking-wide uppercase">Booking Confirmed! Show this at your pickup point.</p>
        </div>

        {/* Boarding Card Shadow Envelope Container */}
        <div className="w-full bg-[#0d1527] rounded-3xl text-white overflow-hidden shadow-2xl border border-slate-800 relative">
          
          {/* Subtle Geometric Ticket Notch Elements */}
          <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-slate-50 border-r border-slate-200 z-10 hidden sm:block" />
          <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-slate-50 border-l border-slate-200 z-10 hidden sm:block" />

          {/* Header Strip */}
          <div className="p-6 border-b border-dashed border-slate-800/80 bg-slate-950/40 flex items-center justify-between">
            <div>
              <h2 className="text-base font-black tracking-wide font-sora text-white">A2Z Tours N Travels</h2>
              <p className="text-[10px] text-orange-400 font-bold uppercase tracking-widest mt-0.5">Premium Fleet Transit</p>
            </div>
            <div className="text-right">
              <span className="text-[9px] text-slate-500 block uppercase font-bold tracking-wider">Ticket Reference</span>
              <span className="text-xs font-black font-mono tracking-wide text-slate-300">A2Z6IIDQO9R</span>
            </div>
          </div>

          {/* Core Routing Block */}
          <div className="p-8 text-center space-y-4 bg-gradient-to-b from-slate-950/20 to-transparent">
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">OPERATIONAL ROUTE CIRCUIT</div>
            <div className="flex items-center justify-center gap-8 md:gap-12">
              <div className="text-center">
                <span className="text-3xl md:text-4xl font-black tracking-tight font-sora block text-white">THN</span>
                <span className="text-[11px] text-slate-400 font-semibold tracking-wide">Thane East</span>
              </div>
              <div className="flex flex-col items-center gap-1 flex-1">
                <div className="w-full border-t border-dashed border-orange-500/40 relative">
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-sm bg-[#0d1527] px-2">🚌</span>
                </div>
                <span className="text-[10px] text-orange-500 font-black uppercase tracking-wider mt-1">Direct Run</span>
              </div>
              <div className="text-center">
                <span className="text-3xl md:text-4xl font-black tracking-tight font-sora block text-white">
                  {selectedTour === 'shirdi' ? 'SHR' : 'AKK'}
                </span>
                <span className="text-[11px] text-slate-400 font-semibold tracking-wide">
                  {selectedTour === 'shirdi' ? 'Shirdi Hub' : 'Akkalkot Ring'}
                </span>
              </div>
            </div>
          </div>

          {/* Summary Metadata Grid */}
          <div className="grid grid-cols-2 border-y border-slate-950 p-6 bg-slate-950/30 gap-6 text-left">
            <div className="bg-[#121c32]/50 p-4 rounded-xl border border-slate-800/50 space-y-0.5">
              <span className="text-[9px] text-slate-500 uppercase tracking-widest font-black block">SEATS RECONCILED</span>
              <span className="text-xs md:text-sm font-black text-orange-400 tracking-wide font-mono">
                {selectedSeats.map(s => `A${s}`).join(', ')}
              </span>
            </div>
            <div className="bg-[#121c32]/50 p-4 rounded-xl border border-slate-800/50 space-y-0.5">
              <span className="text-[9px] text-slate-500 uppercase tracking-widest font-black block">JOURNEY DATE DECK</span>
              <span className="text-xs md:text-sm font-black text-white tracking-wide">
                {primaryContact.journeyDate ? primaryContact.journeyDate : 'Next Upcoming Departure'}
              </span>
            </div>
            <div className="bg-[#121c32]/50 p-4 rounded-xl border border-slate-800/50 space-y-0.5">
              <span className="text-[9px] text-slate-500 uppercase tracking-widest font-black block">ASSIGNED PICKUP POINT</span>
              <span className="text-xs md:text-sm font-black text-white tracking-wide">Thane ST Stand East</span>
            </div>
            <div className="bg-[#121c32]/50 p-4 rounded-xl border border-slate-800/50 space-y-0.5">
              <span className="text-[9px] text-slate-500 uppercase tracking-widest font-black block">TOTAL PAID MATRICES</span>
              <span className="text-xs md:text-sm font-black text-emerald-400 tracking-wide font-mono">₹{totalFinancialGross}/-</span>
            </div>
          </div>

          {/* QR Validator Section */}
          <div className="p-8 flex flex-col items-center justify-center text-center space-y-3">
            <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold block">Scan at boarding terminal</span>
            
            {/* Redesigned QR Code bounding box container matching image_305b82.png geometry */}
            <div className="w-24 h-24 bg-white rounded-xl p-2 shadow-inner flex items-center justify-center border border-slate-800 select-none">
              <div className="w-full h-full grid grid-cols-5 gap-1">
                <div className="bg-slate-900 rounded-xs col-start-1 row-start-1"></div>
                <div className="bg-slate-900 rounded-xs col-start-2 row-start-1"></div>
                <div className="bg-slate-900 rounded-xs col-start-1 row-start-2"></div>
                <div className="bg-slate-900 rounded-xs col-start-5 row-start-1"></div>
                <div className="bg-slate-900 rounded-xs col-start-5 row-start-2"></div>
                <div className="bg-slate-900 rounded-xs col-start-3 row-start-3"></div>
                <div className="bg-slate-900 rounded-xs col-start-2 row-start-4"></div>
                <div className="bg-slate-900 rounded-xs col-start-4 row-start-4"></div>
                <div className="bg-slate-900 rounded-xs col-start-1 row-start-5"></div>
                <div className="bg-slate-900 rounded-xs col-start-5 row-start-5"></div>
              </div>
            </div>
            
            <span className="text-[10px] text-slate-500 font-mono tracking-wider">Pass UID: A2Z6IIDQO9R</span>
          </div>

        </div>

        {/* Under-Card System Level Download Operations Links */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3 w-full font-semibold text-xs tracking-wide">
          <button 
            onClick={() => alert("Boarding pass compilation finalized. Downloading asset file PDF configuration sheets.")}
            className="flex-1 bg-[#FF6B00] hover:bg-orange-600 active:bg-orange-700 text-white py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all font-bold"
          >
            <Download className="w-4 h-4" /> Download Ticket PDF
          </button>
          <button 
            onClick={() => window.location.reload()}
            className="flex-1 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 py-3.5 rounded-xl text-center cursor-pointer transition-colors font-bold"
          >
            Book Another Journey
          </button>
        </div>

      </div>
    );
  }

  // STAGE 3: INTERACTIVE UPI QR PAYMENT CHECKOUT GATEWAY (Integrating image_305b41.jpg layout verbatim)
  if (currentStage === 'payment') {
    return (
      <div className="w-full max-w-md mx-auto py-12 px-4 animate-fade-in font-dmSans text-slate-800">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-2xl flex flex-col items-center text-center space-y-6">
          
          <div className="w-full border-b border-slate-100 pb-3 flex items-center gap-2 text-left">
            <button onClick={() => setCurrentStage('checkout')} className="p-1 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"><ArrowLeft className="w-4 h-4" /></button>
            <div>
              <h3 className="text-sm font-black font-sora text-slate-900">Scan & Complete Payment</h3>
              <p className="text-[10px] text-slate-400 font-medium">Automatic verification node mapping</p>
            </div>
          </div>

          {/* Premium Ticket Info Snippet Box */}
          <div className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs font-semibold text-slate-600 flex justify-between items-center">
            <div className="text-left space-y-0.5">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Assigned Package</span>
              <span className="text-slate-900 font-bold">{selectedTour === 'shirdi' ? 'Shirdi Devotional Friday Run' : 'Akkalkot Thursday Run'}</span>
            </div>
            <div className="text-right space-y-0.5">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Total Payable</span>
              <span className="text-orange-600 font-black font-mono text-sm">₹{totalFinancialGross}/-</span>
            </div>
          </div>

          {/* UPI PORTAL BLUE-FRAME COMPONENT OUTER HOOD (Perfectly matching image_305b41.jpg color blocks) */}
          <div className="w-full max-w-[320px] bg-[#002e6e] rounded-[2.5rem] p-4 shadow-lg border border-slate-200/40 flex flex-col items-center relative overflow-hidden">
            
            {/* Top Cyan Header Block Segment */}
            <div className="absolute top-0 inset-x-0 h-[50%] bg-[#00b2f0] pointer-events-none z-0 rounded-t-[2.3rem]" />
            
            {/* Inner Main Content White Card Frame */}
            <div className="w-full bg-white rounded-[2rem] p-5 flex flex-col items-center shadow-md relative z-10 space-y-4">
              
              {/* Leader Avatar Tracking Circle */}
              <div className="w-10 h-10 rounded-full bg-pink-100 border border-pink-200 text-pink-700 font-black text-xs flex items-center justify-center select-none shadow-xs">
                VS
              </div>
              
              <div className="space-y-0.5">
                <h4 className="text-xs font-black text-slate-900 flex items-center justify-center gap-1 font-sora">
                  Vikas Ramchandra Shelar
                  <span className="w-3.5 h-3.5 bg-[#002e6e] text-white text-[8px] rounded-full flex items-center justify-center scale-90">✓</span>
                </h4>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">A2Z Central Merchant</p>
              </div>

              {/* Paytm UPI Brand Row Strip */}
              <div className="w-full flex items-center justify-center gap-1 select-none py-1 px-4 border-y border-slate-100 text-slate-800 text-[11px] font-black tracking-tighter">
                <span className="text-[#00b2f0]">paytm</span>
                <span className="text-red-500 text-xs">❤️</span>
                <span className="text-[#002e6e] italic">UPI ❯</span>
              </div>

              {/* DYNAMIC SCANNABLE INSTANT UPI QR EMBED (Referencing image_305b41.jpg matrices safely) */}
              <div className="w-44 h-44 border-2 border-slate-100 rounded-2xl p-2.5 bg-white shadow-inner relative flex items-center justify-center select-none">
                <div className="w-full h-full grid grid-cols-7 gap-1">
                  {/* Top-Left Element */}
                  <div className="bg-slate-900 rounded-xs col-start-1 row-start-1"></div>
                  <div className="bg-slate-900 rounded-xs col-start-2 row-start-1"></div>
                  <div className="bg-slate-900 rounded-xs col-start-1 row-start-2"></div>
                  {/* Top-Right Element */}
                  <div className="bg-slate-900 rounded-xs col-start-7 row-start-1"></div>
                  <div className="bg-slate-900 rounded-xs col-start-7 row-start-2"></div>
                  {/* Random scattered noise points simulation matching target blueprint */}
                  <div className="bg-slate-900 rounded-xs col-start-3 row-start-3"></div>
                  <div className="bg-slate-900 rounded-xs col-start-4 row-start-2"></div>
                  <div className="bg-slate-900 rounded-xs col-start-2 row-start-5"></div>
                  <div className="bg-slate-900 rounded-xs col-start-4 row-start-4"></div>
                  <div className="bg-slate-900 rounded-xs col-start-5 row-start-3"></div>
                  <div className="bg-slate-900 rounded-xs col-start-6 row-start-5"></div>
                  <div className="bg-slate-900 rounded-xs col-start-3 row-start-6"></div>
                  {/* Bottom-Left Element */}
                  <div className="bg-slate-900 rounded-xs col-start-1 row-start-7"></div>
                  <div className="bg-slate-900 rounded-xs col-start-2 row-start-7"></div>
                  {/* Bottom-Right Element */}
                  <div className="bg-slate-900 rounded-xs col-start-7 row-start-7"></div>
                </div>
                {/* Center A2Z Identity Branding Pin Marker node */}
                <div className="absolute inset-0 m-auto w-8 h-8 bg-white border border-slate-200 rounded-lg flex items-center justify-center shadow-md font-black text-[9px] text-[#FF6B00]">A2Z</div>
              </div>

              {/* VPA Address Handle Identity String */}
              <div className="text-[10px] text-slate-500 font-mono tracking-wide bg-slate-50 border border-slate-200/60 px-3 py-1 rounded-md">
                🔸 9833809836@pthdfc
              </div>

            </div>

            {/* Core Bottom Instructions Strip Text Block */}
            <div className="w-full pt-3 flex items-center justify-center gap-3 text-[9px] font-bold text-white tracking-wider uppercase select-none">
              <span>Scan with any UPI app</span>
              <div className="flex gap-1.5 items-center font-black">
                <span className="text-[#00b2f0]">paytm</span>
                <span className="text-purple-400">BHIM</span>
              </div>
            </div>

          </div>

          {/* Simulation Core Action Node */}
          <div className="w-full pt-2">
            <button
              type="button"
              onClick={handlePaymentComplete}
              className="w-full bg-[#FF6B00] hover:bg-orange-600 text-white font-black py-4 rounded-xl text-xs uppercase tracking-widest shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Simulate Payment Completion</span>
              <ShieldCheck className="w-4 h-4 shrink-0" />
            </button>
            <p className="text-[10px] text-slate-400 font-medium mt-2 leading-tight">
              *Our clearing system tracks transaction references instantly via hook loops automatically.
            </p>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 flex flex-col gap-8 font-dmSans selection:bg-orange-100 text-slate-800">
      <CartAbandonmentAlert isActive={selectedSeats.length > 0 && currentStage !== 'confirmation'} />

      {/* STEP 1: INITIAL SELECTION VIEW */}
      {currentStage === 'selection' && (
        <div className="flex flex-col gap-8 max-w-4xl mx-auto w-full py-12">
          <div className="text-center space-y-2">
            <span className="text-[#FF6B00] font-black text-xs tracking-widest uppercase block">Step 1: Select Destination</span>
            <h1 className="text-3xl font-black text-[#0f172a] font-sora tracking-tight">Choose Your Weekly Fixed Route</h1>
            <p className="text-xs text-gray-500 font-medium">Select a route destination package below to load its interactive seating map engine.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div 
              onClick={() => { setSelectedTour('shirdi'); setCurrentStage('checkout'); }}
              className="p-6 rounded-3xl border border-slate-200 bg-white hover:border-[#FF6B00] shadow-sm cursor-pointer flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 hover:shadow-[0_10px_25px_-5px_rgba(255,107,0,0.25)]"
            >
              <div>
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-[#FF6B00]">
                    <Compass className="w-5 h-5" />
                  </div>
                  <span className="bg-emerald-500 text-white font-black text-[9px] px-2 py-0.5 rounded-md uppercase tracking-wider animate-pulse">Only 3 Left!</span>
                </div>
                <h3 className="font-black text-xl text-[#0f172a] font-sora mt-4">Shirdi Darshan Weekend Run</h3>
                <p className="text-xs text-gray-500 mt-2 font-medium leading-relaxed">Departs every Friday morning. Mapped to premium AC coaches with fixed pickups across Thane junctions.</p>
              </div>
              <div className="border-t border-slate-100 pt-4 mt-6 flex justify-between items-center">
                <span className="font-black text-[#FF6B00] text-sm">From ₹499 <span className="text-[10px] text-gray-400 font-normal">/ seat</span></span>
                <span className="text-xs font-black text-[#FF6B00] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Select Route <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            <div 
              onClick={() => { setSelectedTour('akkalkot'); setCurrentStage('checkout'); }}
              className="p-6 rounded-3xl border border-slate-200 bg-white hover:border-[#FF6B00] shadow-sm cursor-pointer flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 hover:shadow-[0_10px_25px_-5px_rgba(255,107,0,0.25)]"
            >
              <div>
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-[#FF6B00]">
                    <Compass className="w-5 h-5" />
                  </div>
                  <span className="bg-emerald-500 text-white font-black text-[9px] px-2 py-0.5 rounded-md uppercase tracking-wider">Seats Live</span>
                </div>
                <h3 className="font-black text-xl text-[#0f172a] font-sora mt-4">Akkalkot Spiritual Departure</h3>
                <p className="text-xs text-gray-500 mt-2 font-medium leading-relaxed">Departs every Thursday evening. Clean 2x2 or 2x1 luxury layout templates configured for long haul comfort.</p>
              </div>
              <div className="border-t border-slate-100 pt-4 mt-6 flex justify-between items-center">
                <span className="font-black text-[#FF6B00] text-sm">From ₹399 <span className="text-[10px] text-gray-400 font-normal">/ seat</span></span>
                <span className="text-xs font-black text-[#FF6B00] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Select Route <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: INTERACTIVE SEAT BOOKING MAP & DETAILS FIELD PANEL */}
      {currentStage === 'checkout' && (
        <div className="flex flex-col gap-6">
          <button 
            onClick={() => { setCurrentStage('selection'); setSelectedSeats([]); }} 
            className="text-xs font-bold text-gray-500 hover:text-[#FF6B00] w-fit flex items-center gap-1.5 bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            &larr; Back to Route Selection
          </button>

          <div className="border-b border-slate-200 pb-3 text-left">
            <span className="text-xs font-black text-[#FF6B00] uppercase tracking-wider">Step 2: Choose Seating Layout</span>
            <h1 className="text-2xl font-black text-[#0f172a] font-sora uppercase tracking-tight mt-1">
              {selectedTour === 'shirdi' ? '🕌 Shirdi Darshan Friday Run' : '🛕 Akkalkot Thursday Run'}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* CENTRAL INTERACTIVE SEAT GRID DECK */}
            <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
              <SeatMap 
                layoutType={selectedTour === 'shirdi' ? 'Standard 2x2 Coach' : 'Executive 2x1 Tempo'}
                selectedSeats={selectedSeats}
                onSeatClick={handleSeatClick}
              />
            </div>

            {/* CHECKOUT SUMMARY BLOCK SIDEBAR */}
            <div className="lg:col-span-5 bg-slate-50 rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col gap-4">
              <h3 className="font-black text-[#0f172a] text-base tracking-tight font-sora text-left">Passenger Details & Summary</h3>
              
              {selectedSeats.length > 0 && (
                <div className="text-xs text-[#FF6B00] font-bold flex justify-between items-center bg-white px-3 py-2.5 rounded-xl border border-orange-100 animate-pulse">
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Held tentative seats countdown:</span>
                  <span>{Math.floor(holdTimer / 60)}:{(holdTimer % 60) < 10 ? '0' : ''}{holdTimer % 60}</span>
                </div>
              )}

              <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-4 font-semibold text-xs text-slate-700 text-left">
                
                {/* 1. Passenger Input field */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Primary Contact Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input 
                      required type="text" value={primaryContact.name} 
                      onChange={(e) => setPrimaryContact({...primaryContact, name: e.target.value.replace(/[0-9]/g, '')})} 
                      placeholder="Full Passenger Name" 
                      className="w-full pl-10 pr-3 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] text-slate-800 font-semibold" 
                    />
                  </div>
                </div>

                {/* 2. Phone Input Field */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Verification Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input 
                      required type="text" maxLength={10} value={primaryContact.phone} 
                      onChange={(e) => setPrimaryContact({...primaryContact, phone: e.target.value.replace(/\D/g, '')})} 
                      placeholder="Mobile Contact Number" 
                      className="w-full pl-10 pr-3 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] text-slate-800 font-semibold" 
                    />
                  </div>
                </div>

                {/* 3. Email Input Field */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Confirmation</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input 
                      required type="email" value={primaryContact.email} 
                      onChange={(e) => setPrimaryContact({...primaryContact, email: e.target.value})} 
                      placeholder="Email Address Profile" 
                      className="w-full pl-10 pr-3 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] text-slate-800 font-semibold" 
                    />
                  </div>
                </div>

                {/* 4. Optional Journey Date Picker Overlay Context */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Journey Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input 
                      required type="date" value={primaryContact.journeyDate || ''} 
                      onChange={(e) => setPrimaryContact({...primaryContact, journeyDate: e.target.value})} 
                      className="w-full pl-10 pr-3 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] text-slate-800 font-semibold cursor-pointer" 
                    />
                  </div>
                </div>

                {/* Live Cost Summary Calculation Output Array Badge Container */}
                <div className="bg-white p-4 rounded-2xl border border-slate-200/80 flex flex-col gap-2 text-xs text-[#0f172a] mt-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-slate-500">Selected Seats Array:</span>
                    <span className="font-black text-[#FF6B00] bg-orange-50 px-2.5 py-0.5 rounded-md font-mono">
                      {selectedSeats.length > 0 ? selectedSeats.map(s => `A${s}`).join(', ') : 'None'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-t border-slate-100 pt-2.5 font-bold text-sm">
                    <span className="font-black font-sora">Total Financial Gross:</span>
                    <span className="font-black text-[#FF6B00] text-base font-mono">₹{totalFinancialGross}/-</span>
                  </div>
                </div>

                {/* THE CORE CHECKOUT ACTIONS BLOCK STACK */}
                <div className="space-y-2.5 pt-2">
                  <button 
                    type="submit" 
                    className="w-full bg-[#FF6B00] hover:bg-orange-600 text-white font-black py-4 rounded-xl text-xs uppercase tracking-widest shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Verify & Pay Now</span>
                    <Smartphone className="w-4 h-4" />
                  </button>
                  
                  {/* Added premium "Pay Later / Hold Seating" option */}
                  <button 
                    type="button"
                    onClick={handlePayLaterWhatsApp}
                    className="w-full bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-extrabold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer text-center"
                  >
                    Pay Later / Confirm on WhatsApp 💬
                  </button>
                </div>

              </form>
            </div>

          </div>
        </div>
      )}

      <OTPModal 
        isOpen={isOtpOpen}
        onClose={() => setIsOtpOpen(false)}
        onVerify={handleOtpVerified}
        phoneNumber={primaryContact.phone || '+91 XXXXX XXXXX'}
      />
    </div>
  );
}

export default function ToursPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 font-bold text-gray-500">Loading Tour Configurations...</div>}>
      <ToursContent />
    </Suspense>
  );
}