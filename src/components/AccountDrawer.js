'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link'; // Added this line to resolve the compiler crash
import { X, Ticket, ArrowRight, UserCheck, Bell, HelpCircle, RefreshCw, Search, Lock } from 'lucide-react';

export default function AccountDrawer({ isOpen, onClose }) {
  // Session Authentication & View Engine Layout States
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  
  // Input Verification States
  const [phoneInput, setPhoneInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [isSigningUp, setIsSigningUp] = useState(false);
  
  // OTP Verification Mode Matrix State
  const [isOtpStage, setIsOtpStage] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Read existing session strings locally on setup launch
  useEffect(() => {
    const savedUser = localStorage.getItem('a2z_user_session');
    if (savedUser) {
      setUserData(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
  }, []);

  // Step 1: Request OTP handler
  const handleRequestOtp = (e) => {
    e.preventDefault();
    if (phoneInput.length !== 10) {
      alert('Please enter a valid 10-digit Indian mobile number string.');
      return;
    }
    setIsProcessing(true);
    
    // Simulate API dispatch latency sequence safely
    setTimeout(() => {
      setIsProcessing(false);
      setIsOtpStage(true);
      alert(`Security Code: 4983 dispatched to +91 ${phoneInput} successfully.`);
    }, 800);
  };

  // Step 2: Verify OTP and save local data session cleanly
  const handleVerifyOtpSubmit = (e) => {
    e.preventDefault();
    if (otpInput !== '4983') {
      alert('Invalid code configuration parameter. Please supply the correct pin.');
      return;
    }

    const completedProfile = {
      name: isSigningUp ? nameInput || 'Valued Passenger' : 'Sagar Murkute',
      phone: phoneInput,
      role: 'customer',
      sessionToken: 'a2z_secure_jwt_token_node'
    };

    localStorage.setItem('a2z_user_session', JSON.stringify(completedProfile));
    setUserData(completedProfile);
    setIsLoggedIn(true);
    
    // Reset core input states cleanly
    setPhoneInput('');
    setNameInput('');
    setOtpInput('');
    setIsOtpStage(false);
    alert('OTP Successfully Verified. Security token pinned safely.');
  };

  // Terminate data stream sequence safely
  const handleLogout = () => {
    localStorage.removeItem('a2z_user_session');
    setIsLoggedIn(false);
    setUserData(null);
    onClose();
  };

  return (
    <>
      {/* 1. LAYER DEPTH MATTE BACKDROP PANEL */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-slate-950/40 backdrop-blur-xs transition-opacity duration-300 z-[2000] ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      />

      {/* 2. DYNAMIC SLIDING CONTROL DRAWER ENGINE */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-[2050] transition-transform duration-300 ease-in-out transform font-dmSans flex flex-col justify-between ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* TOP BOUND CONTAINER HEADER ACTION */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-slate-900 font-extrabold text-base tracking-tight font-sora">
            Account
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* COMPONENT BODY FLOW MODULE TRACK */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {!isLoggedIn ? (
            /* ================= VIEW AXIS A: ACCESS AUTHORIZATION GATEWAY ================= */
            <div className="space-y-6">
              
              {!isOtpStage ? (
                /* PART 1: REQUEST VERIFICATION MATRIX HOVER GRID */
                <div className="space-y-6">
                  <h4 className="text-xl font-black font-sora text-slate-900 tracking-tight leading-tight">
                    Log in to manage your <span className="text-[#FF6B00]">bookings</span>
                  </h4>

                  <form onSubmit={handleRequestOtp} className="space-y-4">
                    {isSigningUp && (
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
                        <input
                          type="text"
                          required
                          value={nameInput}
                          onChange={(e) => setNameInput(e.target.value)}
                          placeholder="Enter your name"
                          className="w-full px-3 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] transition-colors text-slate-800"
                        />
                      </div>
                    )}

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mobile Number</label>
                      <div className="relative flex border border-slate-200 rounded-xl overflow-hidden bg-slate-50 focus-within:border-[#FF6B00] transition-colors">
                        {/* pointer-events-none completely resolves mobile layout target locking issues */}
                        <span className="pointer-events-none flex items-center justify-center bg-slate-100/80 px-3 border-r border-slate-200 text-xs font-bold text-slate-500 select-none">
                          +91
                        </span>
                        <input
                          type="tel"
                          maxLength={10}
                          required
                          value={phoneInput}
                          onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ''))}
                          placeholder="Enter Mobile number"
                          className="flex-1 bg-transparent px-3 py-3 text-xs font-semibold outline-none text-slate-800 z-10 relative"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full bg-[#FF6B00] hover:bg-orange-600 disabled:opacity-50 text-white font-black text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-md mt-2 cursor-pointer"
                    >
                      {isProcessing ? 'Generating Key...' : 'Log in'}
                    </button>
                  </form>

                  <div className="text-center">
                    <button
                      onClick={() => setIsSigningUp(!isSigningUp)}
                      className="text-[11px] text-slate-500 font-bold hover:underline"
                    >
                      {isSigningUp ? "Don't have an account? Sign Up" : "Don't have an account? Sign Up"}
                    </button>
                  </div>
                </div>
              ) : (
                /* PART 2: THE SECURE OTP VALIDATION GATE */
                <form onSubmit={handleVerifyOtpSubmit} className="space-y-4 animate-in fade-in duration-200">
                  <div className="space-y-1">
                    <h4 className="text-lg font-black font-sora text-slate-900 uppercase">Verify OTP</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">Please insert the 4-digit code token sent securely to your endpoint line network setup.</p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Verification OTP Pin</label>
                    <div className="relative flex border border-slate-200 rounded-xl overflow-hidden bg-slate-50 focus-within:border-[#FF6B00] transition-colors">
                      <span className="pointer-events-none flex items-center justify-center bg-slate-100/80 px-3 border-r border-slate-200 text-[#FF6B00]">
                        <Lock className="w-3.5 h-3.5" />
                      </span>
                      <input
                        type="tel"
                        maxLength={4}
                        required
                        value={otpInput}
                        onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                        placeholder="Enter 4-Digit OTP"
                        className="flex-1 bg-transparent px-3 py-3 text-xs font-semibold outline-none text-slate-800 z-10 relative tracking-widest"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => setIsOtpStage(false)}
                      className="w-full border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-xs uppercase tracking-wider py-3 rounded-xl transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider py-3 rounded-xl transition-all shadow-md"
                    >
                      Confirm Code
                    </button>
                  </div>
                </form>
              )}

            </div>
          ) : (
            /* ================= VIEW AXIS B: TARGET REPLICA FOR Account.png LAYOUT ================= */
            <div className="space-y-6 animate-in fade-in duration-200 font-dmSans">
              
              {/* Row Category 1: Account Bookings Section */}
              <div className="space-y-2">
                <span className="text-slate-900 font-black text-sm block tracking-tight">Your Bookings and Personal Information</span>
                <div className="flex flex-col border-b border-t border-slate-100">
                  <button className="flex items-center justify-between py-4 hover:bg-slate-50 transition-colors text-left w-full border-b border-slate-100">
                    <span className="text-sm font-semibold text-slate-800">Bookings</span>
                    <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center text-[#FF6B00]"><ArrowRight className="w-3 h-3 stroke-[3]" /></div>
                  </button>
                  <button className="flex items-center justify-between py-4 hover:bg-slate-50 transition-colors text-left w-full">
                    <span className="text-sm font-semibold text-slate-800">Personal Information</span>
                    <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center text-[#FF6B00]"><ArrowRight className="w-3 h-3 stroke-[3]" /></div>
                  </button>
                </div>
              </div>

              {/* Row Category 2: Utility Action Directories */}
              <div className="space-y-2 pt-2">
                <span className="text-slate-900 font-black text-sm block tracking-tight">More</span>
                <div className="flex flex-col border-t border-slate-100 text-sm font-semibold text-slate-800">
                 
<Link href="/about" onClick={onClose} className="py-3.5 border-b border-slate-100 hover:text-[#FF6B00] transition-colors block">
  Know about A2Z Tours And Travels
</Link>
                  <button className="py-3.5 border-b border-slate-100 hover:text-[#FF6B00] transition-colors text-left w-full">
                    Reschedule ticket
                  </button>
                  <button className="py-3.5 border-b border-slate-100 hover:text-[#FF6B00] transition-colors text-left w-full">
                    Search ticket
                  </button>
                  <button className="py-3.5 border-b border-slate-100 hover:text-[#FF6B00] transition-colors text-left w-full flex justify-between items-center">
                    <span>Notifications</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-1" />
                  </button>
                </div>
              </div>

            </div>
          )}
        </div>

        {/* DISCONNECTED LOGOUT FOOTER COMPONENT VIEW */}
        {isLoggedIn && (
          <div className="p-6 border-t border-slate-100 bg-slate-50">
            <button
              onClick={handleLogout}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-black uppercase tracking-wider py-3.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              Log Out Account
            </button>
          </div>
        )}
      </div>
    </>
  );
}