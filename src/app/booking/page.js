'use client';
import React, { useState } from 'react';
import { User, Phone, Mail, MapPin, Navigation, Calendar, Bus, Users, MessageSquare, Sparkles, ShieldCheck } from 'lucide-react';

export default function BookingPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    fromLocation: '',
    toDestination: '',
    journeyDate: '',
    vehicleType: '',
    tripType: 'oneway',
    totalPassengers: '',
    specialRequirements: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    try {
      await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      alert("Quotation parameters compiled! An A2Z representative will contact you within 15 minutes.");
      setIsSubmitted(false);
      setFormData({
        fullName: '', phoneNumber: '', email: '', fromLocation: '',
        toDestination: '', journeyDate: '', vehicleType: '',
        tripType: 'oneway', totalPassengers: '', specialRequirements: ''
      });
    } catch (err) {
      console.error("Failed to route quote data payload.");
      setIsSubmitted(false);
    }
  };

  return (
    <main className="w-full min-h-screen bg-slate-50 py-16 px-4 font-dmSans text-slate-800 flex flex-col items-center justify-center selection:bg-orange-100">
      
      {/* Header Context Deck (Styled exactly like your Homepage headers) */}
      <div className="text-center max-w-xl mx-auto mb-10 space-y-2 animate-fade-in">
        <div className="flex items-center justify-center gap-1.5 text-[#FF6B00] text-xs font-extrabold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" /> Premium Group Charter
        </div>
        <h1 className="text-2xl md:text-4xl font-black font-sora text-slate-900 tracking-tight leading-tight">
          Get A Free Journey Quote
        </h1>
        <p className="text-slate-500 text-xs md:text-sm font-medium">
          Fill out your group metrics below. SATHI intelligence will organize your vehicle layout configuration parameters instantly.
        </p>
      </div>
      
      {/* HOMEPAGE THEMED CONTAINER FORM DECK */}
      <div className="w-full max-w-[700px] bg-white rounded-3xl border border-slate-200/60 p-6 md:p-10 shadow-2xl transition-all duration-500 hover:shadow-[0_10px_25px_-5px_rgba(255,107,0,0.25)] hover:-translate-y-0.5">
        
        <form onSubmit={handleFormSubmit} className="space-y-5 text-left">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* 1. Full Name Block */}
            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold text-slate-900 tracking-wide">Full Name</label>
              <div className="relative">
                <User className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${focusedField === 'fullName' ? 'text-[#FF6B00]' : 'text-slate-400'}`} />
                {/* Input restriction validation: Numbers blocked */}
                <input 
                  type="text" required onFocus={() => setFocusedField('fullName')} onBlur={() => setFocusedField(null)}
                  value={formData.fullName} onChange={(e) => handleInputChange('fullName', e.target.value.replace(/[0-9]/g, ''))}
                  placeholder="Your name"
                  className="w-full pl-11 pr-4 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 placeholder-slate-400"
                />
              </div>
            </div>

            {/* 2. Phone Number Block */}
            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold text-slate-900 tracking-wide">Phone Number</label>
              <div className="relative">
                <Phone className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${focusedField === 'phoneNumber' ? 'text-[#FF6B00]' : 'text-slate-400'}`} />
                {/* Input restriction validation: Letters blocked */}
                <input 
                  type="text" maxLength={10} required onFocus={() => setFocusedField('phoneNumber')} onBlur={() => setFocusedField(null)}
                  value={formData.phoneNumber} onChange={(e) => handleInputChange('phoneNumber', e.target.value.replace(/\D/g, ''))}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full pl-11 pr-4 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 placeholder-slate-400"
                />
              </div>
            </div>
          </div>

          {/* 3. Email Field Block */}
          <div className="space-y-1.5">
            <label className="block text-xs font-extrabold text-slate-900 tracking-wide">Email Address</label>
            <div className="relative">
              <Mail className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${focusedField === 'email' ? 'text-[#FF6B00]' : 'text-slate-400'}`} />
              <input 
                type="email" required onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField(null)}
                value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="your@email.com"
                className="w-full pl-11 pr-4 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 placeholder-slate-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* 4. From Location Block */}
            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold text-slate-900 tracking-wide">From Location</label>
              <div className="relative">
                <MapPin className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${focusedField === 'fromLocation' ? 'text-[#FF6B00]' : 'text-slate-400'}`} />
                <input 
                  type="text" required onFocus={() => setFocusedField('fromLocation')} onBlur={() => setFocusedField(null)}
                  value={formData.fromLocation} onChange={(e) => handleInputChange('fromLocation', e.target.value)}
                  placeholder="Pickup location"
                  className="w-full pl-11 pr-4 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 placeholder-slate-400"
                />
              </div>
            </div>

            {/* 5. To Destination Block */}
            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold text-slate-900 tracking-wide">To Destination</label>
              <div className="relative">
                <Navigation className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${focusedField === 'toDestination' ? 'text-[#FF6B00]' : 'text-slate-400'}`} />
                <input 
                  type="text" required onFocus={() => setFocusedField('toDestination')} onBlur={() => setFocusedField(null)}
                  value={formData.toDestination} onChange={(e) => handleInputChange('toDestination', e.target.value)}
                  placeholder="Destination"
                  className="w-full pl-11 pr-4 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 placeholder-slate-400"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* 6. Journey Date Block */}
            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold text-slate-900 tracking-wide">Journey Date</label>
              <div className="relative">
                <Calendar className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${focusedField === 'journeyDate' ? 'text-[#FF6B00]' : 'text-slate-400'}`} />
                <input 
                  type="date" required onFocus={() => setFocusedField('journeyDate')} onBlur={() => setFocusedField(null)}
                  value={formData.journeyDate} onChange={(e) => handleInputChange('journeyDate', e.target.value)}
                  className="w-full pl-11 pr-4 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 cursor-pointer"
                />
              </div>
            </div>

            {/* 7. No. of Passengers */}
            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold text-slate-900 tracking-wide">No. of Passengers</label>
              <div className="relative">
                <Users className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${focusedField === 'totalPassengers' ? 'text-[#FF6B00]' : 'text-slate-400'}`} />
                <input 
                  type="number" min="1" required onFocus={() => setFocusedField('totalPassengers')} onBlur={() => setFocusedField(null)}
                  value={formData.totalPassengers} onChange={(e) => handleInputChange('totalPassengers', e.target.value)}
                  placeholder="Number of passengers"
                  className="w-full pl-11 pr-4 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 placeholder-slate-400"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* 8. Vehicle Type Dropdown */}
            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold text-slate-900 tracking-wide">Vehicle Type</label>
              <div className="relative">
                <Bus className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${focusedField === 'vehicleType' ? 'text-[#FF6B00]' : 'text-slate-400'}`} />
                <select 
                  required onFocus={() => setFocusedField('vehicleType')} onBlur={() => setFocusedField(null)}
                  value={formData.vehicleType} onChange={(e) => handleInputChange('vehicleType', e.target.value)}
                  className="w-full pl-11 pr-10 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 appearance-none cursor-pointer"
                >
                  <option value="" disabled>Select vehicle type</option>
                  <option value="wagonr">Maruti Wagon R (5 Seater)</option>
                  <option value="xcent">Hyundai Xcent (5 Seater)</option>
                  <option value="scorpio">Mahindra Scorpio (7 Seater)</option>
                  <option value="eeco">Maruti Suzuki Eeco (7 Seater)</option>
                  <option value="xylo">Mahindra Xylo (9 Seater)</option>
                  <option value="traveller">Force Tempo Traveller (21 Seater)</option>
                  <option value="minibus">Executive Minibus (30 Seater)</option>
                  <option value="bus48">BharatBenz Coach (48 Seater)</option>
                  <option value="sleeper">Volvo Luxury Sleeper Coach</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none w-1.5 h-1.5 border-r-2 border-b-2 border-slate-400 transform rotate-45" />
              </div>
            </div>

            {/* 9. Trip Type Dropdown */}
            <div className="space-y-1.5">
              <label className="block text-xs font-extrabold text-slate-900 tracking-wide">Trip Type</label>
              <div className="relative">
                <Navigation className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${focusedField === 'tripType' ? 'text-[#FF6B00]' : 'text-slate-400'}`} />
                <select 
                  onFocus={() => setFocusedField('tripType')} onBlur={() => setFocusedField(null)}
                  value={formData.tripType} onChange={(e) => handleInputChange('tripType', e.target.value)}
                  className="w-full pl-11 pr-10 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 appearance-none cursor-pointer"
                >
                  <option value="oneway">One Way</option>
                  <option value="round">Round Trip</option>
                  <option value="multiday">Multi-Day Custom</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none w-1.5 h-1.5 border-r-2 border-b-2 border-slate-400 transform rotate-45" />
              </div>
            </div>
          </div>

          {/* 10. Special Requirements */}
          <div className="space-y-1.5">
            <label className="block text-xs font-extrabold text-slate-900 tracking-wide">Special Requirements</label>
            <div className="relative">
              <MessageSquare className={`absolute left-3.5 top-4 w-4 h-4 transition-colors duration-300 ${focusedField === 'specialRequirements' ? 'text-[#FF6B00]' : 'text-slate-400'}`} />
              <textarea 
                rows={4} onFocus={() => setFocusedField('specialRequirements')} onBlur={() => setFocusedField(null)}
                value={formData.specialRequirements} onChange={(e) => handleInputChange('specialRequirements', e.target.value)}
                placeholder="Any special requirements? (e.g. wheelchair access, A/C layout, specific package choices)"
                className="w-full pl-11 pr-4 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 placeholder-slate-400 resize-y min-h-[90px]"
              />
            </div>
          </div>

          {/* Submit Action Button Block */}
          <div className="pt-4">
            <button
              type="submit" disabled={isSubmitted}
              className="w-full bg-[#FF6B00] hover:bg-orange-600 active:bg-orange-700 disabled:opacity-50 text-white py-4 rounded-xl text-xs font-bold uppercase tracking-wider shadow-lg shadow-orange-600/10 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
            >
              {isSubmitted ? (
                <span>Processing System Gateway...</span>
              ) : (
                <>
                  <span>Get Free Quote</span>
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                </>
              )}
            </button>
          </div>

        </form>
      </div>

    </main>
  );
}