'use client';
import React from 'react';

export default function WhatsAppButton() {
  // Direct channel pointer utilizing encoded operational query strings
  const whatsappUrl = "https://wa.me/919876543210?text=Hi%20A2Z%20Tours,%20I%20want%20to%20inquire%20about%20a%20booking.";

  return (
    <a 
      href={whatsappUrl}
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-2xl z-[999] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center text-2xl"
      aria-label="Chat on WhatsApp"
    >
      {/* Inline SVGs used directly for pure standalone control without package leaks */}
      <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.734-1.455L0 24zm6.59-4.846c1.66.986 3.296 1.503 5.352 1.504 5.586 0 10.126-4.517 10.13-10.075.002-2.693-1.04-5.224-2.937-7.124-1.897-1.899-4.423-2.942-7.114-2.943-5.594 0-10.13 4.517-10.134 10.074-.001 2.053.535 4.05 1.554 5.794L1.879 21.574l5.768-1.512z"/>
      </svg>
    </a>
  );
}