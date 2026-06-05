'use client';
import React, { useState, useEffect } from 'react';

export default function OTPModal({ isOpen, onClose, onVerify }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes session hold validation runtime clock

  useEffect(() => {
    if (!isOpen) return;
    if (timeLeft === 0) {
      alert("Verification window trace has expired. Releasing locked assets.");
      onClose();
      return;
    }

    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [isOpen, timeLeft]);

  const handleInputChange = (element, index) => {
    if (isNaN(element.value)) return;

    let updatedOtp = [...otp];
    updatedOtp[index] = element.value;
    setOtp(updatedOtp);

    // Auto-focus next input field on active digit insertion array
    if (element.value !== '' && element.nextSibling) {
      element.nextSibling.focus();
    }
  };

  const formatTimer = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-[2000] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 space-y-4 animate-[fadeInUp_0.3s_ease]">
        <div className="text-center space-y-1">
          <span className="text-3xl block">🔒</span>
          <h4 className="font-extrabold text-lg text-slate-900">Security Verification Code</h4>
          <p className="text-gray-400 text-xs px-2">A temporary transaction authentication code was dispatched to your recorded mobile line.</p>
        </div>

        {/* 6-Digit Granular Input Collection Block */}
        <div className="flex justify-center gap-2">
          {otp.map((data, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={data}
              onChange={e => handleInputChange(e.target, index)}
              onFocus={e => e.target.select()}
              className="w-11 h-12 text-center text-lg font-bold border border-slate-200 bg-slate-50 rounded-xl focus:outline-none focus:border-[#FF6B00] focus:bg-white transition-all outline-none"
            />
          ))}
        </div>

        <button 
          onClick={() => onVerify(otp.join(''))}
          className="w-full bg-[#FF6B00] hover:bg-orange-700 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider shadow-md transition-colors"
        >
          Complete Ticket Auth
        </button>

        <div className="text-center text-[11px] font-semibold text-orange-600 bg-orange-50/70 border border-orange-100 p-2 rounded-xl">
          ⏳ Seats held strictly for <span className="font-mono text-xs">{formatTimer()}</span> minutes.
        </div>
      </div>
    </div>
  );
}