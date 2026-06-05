'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';
import AccountDrawer from './AccountDrawer';
import { Menu, X, User, Bus, ChevronDown, Globe } from 'lucide-react';

export default function Navbar() {
  const { lang, setLang } = useLanguage();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Simulated Active Session State
  const [currentUser, setCurrentUser] = useState({
    name: 'Sagar Murkute',
    role: 'customer', 
    redeemPoints: 450,
    bookingsCount: 6
  });

  const menuLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Fleet', path: '/fleet' },
    { name: 'Services', path: '/services' },
    { name: 'Tours', path: '/tours' },
    { name: 'Packages', path: '/packages' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Book Now', path: '/booking', isHighlight: true },
  ];

  const languages = [
    { code: 'EN', name: 'English' },
    { code: 'MR', name: 'मराठी' },
    { code: 'HI', name: 'हिंदी' }
  ];

  return (
    <nav className="sticky top-0 z-[1000] h-[75px] animated-nav-gradient text-white shadow-lg px-6 lg:px-8 flex items-center justify-between font-dmSans">
      
      {/* LEFT WING: Brand Logo Identity */}
      <Link href="/" className="flex items-center gap-2 group outline-none shrink-0 z-10">
        <div className="bg-white text-orange-600 w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-xl shadow-md transition-transform group-hover:rotate-6">
          <Bus className="w-5 h-5 text-[#FF6B00]" />
        </div>
        <div className="flex flex-col font-sora tracking-wide uppercase">
          <span className="font-black text-sm lg:text-base leading-none text-white">A2Z</span>
          <span className="text-[9px] text-orange-200 font-bold tracking-wider mt-0.5">Tours N Travels</span>
        </div>
      </Link>

      {/* CENTER WING: Strictly Centered & Navigation Links */}
      <div className="hidden lg:flex absolute inset-x-0 justify-center items-center pointer-events-none">
        <div className="flex items-center gap-6 font-semibold text-xs uppercase tracking-wider font-dmSans pointer-events-auto">
          {menuLinks.map((link) => {
            const isActive = pathname === link.path;
            
            if (link.isHighlight) {
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className="bg-white text-orange-600 hover:bg-orange-50 font-black px-4 py-2 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  {link.name}
                </Link>
              );
            }
            
            return (
              <Link
                key={link.name}
                href={link.path}
                className={`relative py-2 transition-all duration-300 ease-out transform hover:-translate-y-0.5 active:translate-y-0 flex flex-col items-center group ${
                  isActive ? 'text-orange-200 font-black' : 'text-white hover:text-orange-100'
                }`}
              >
                <span>{link.name}</span>
                <span className={`absolute bottom-0 h-[2px] bg-orange-200 rounded-full transition-all duration-300 ease-out ${
                  isActive ? 'w-full scale-100' : 'w-0 group-hover:w-full scale-0 group-hover:scale-100'
                }`} />
              </Link>
            );
          })}
        </div>
      </div>
      
      {/* RIGHT WING: Action Elements */}
      <div className="flex items-center gap-3 sm:gap-4 shrink-0 z-10">
        
        {/* Desktop Dropdown Language Selector Menu Node */}
        <div className="relative hidden lg:block">
          <button
            onClick={() => setShowLangDropdown(!showLangDropdown)}
            className="flex items-center gap-1.5 bg-slate-950/30 hover:bg-slate-950/50 border border-white/10 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-orange-200" />
            <span>{languages.find(l => l.code === lang)?.code || 'EN'}</span>
            <ChevronDown className={`w-3 h-3 text-slate-300 transition-transform ${showLangDropdown ? 'rotate-180' : ''}`} />
          </button>

          {showLangDropdown && (
            <div className="absolute right-0 mt-2 w-32 bg-white rounded-xl shadow-2xl border border-slate-100 text-slate-800 p-1.5 flex flex-col gap-0.5 animate-in fade-in slide-in-from-top-1 duration-150">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => { setLang(l.code); setShowLangDropdown(false); }}
                  className={`w-full text-left px-3 py-2 text-xs font-bold rounded-lg transition-colors ${
                    lang === l.code ? 'bg-orange-50 text-orange-600' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  {l.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Universal Profile Action Toggle Button */}
        <div className="relative">
          <button
            onClick={() => { setIsDrawerOpen(true); setShowLangDropdown(false); }}
            className="w-10 h-10 rounded-full bg-slate-950/40 hover:bg-slate-950/60 border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95 text-white"
            aria-label="Account Menu"
          >
            <User className="w-4 h-4 text-orange-200" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="lg:hidden p-2 text-white hover:text-orange-200 transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* MOBILE DRAWER OVERLAY PANEL */}
      <div className={`fixed inset-x-0 top-[75px] bg-slate-950/95 backdrop-blur-md p-6 space-y-6 lg:hidden transition-all duration-300 transform border-b border-slate-800 shadow-2xl h-[calc(100vh-75px)] overflow-y-auto ${
        isOpen ? 'translate-y-0 opacity-100 visible' : '-translate-y-10 opacity-0 invisible pointer-events-none'
      }`}>
        <div className="flex flex-col gap-2 font-semibold text-sm">
          {menuLinks.map((link) => {
            const isMobileActive = pathname === link.path;
            return (
              <Link 
                key={link.name} 
                href={link.path} 
                onClick={() => setIsOpen(false)} 
                className={`py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-bold transition-all ${
                  link.isHighlight 
                    ? 'bg-white text-orange-600 text-center mt-2 shadow-md font-black' 
                    : isMobileActive 
                      ? 'bg-slate-900 text-orange-400 font-black' 
                      : 'text-white hover:bg-slate-900/50 hover:text-orange-200'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Mobile Dedicated Inline Language Switcher */}
        <div className="pt-4 border-t border-slate-800">
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Select Language</label>
          <div className="grid grid-cols-3 gap-2">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => { setLang(l.code); setIsOpen(false); }}
                className={`py-2.5 text-xs font-black rounded-xl border transition-all ${
                  lang === l.code 
                    ? 'bg-white text-orange-600 border-white shadow-md' 
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                {l.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RENDER ACCOUNT MANAGEMENT SIDE DRAWER */}
      <AccountDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        currentUser={currentUser}
        onLoginSimulate={() => setCurrentUser({ name: 'Sagar Murkute', role: 'customer', redeemPoints: 450, bookingsCount: 6 })}
        onLogout={() => setCurrentUser(null)}
      />

    </nav>
  );
}