'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';

const TRANSLATIONS = {
  EN: {
    home: "Home Base", about: "About History", fleet: "Fleet Matrix", services: "Core Systems", tours: "Weekly Seat Maps", packages: "Maharashtra Loops", gallery: "Visual Logs", faq: "FAQ Regulations", contact: "Contact Us", admin: "Admin", driver: "Driver",
    hero_sub1: "SINCE 1999 • TRUSTED CHARTER VALUE", hero_title1: "Explore India Comfortably with Premium Bus Charters", hero_desc1: "From luxury corporate transfers to grand 50-seater family pilgrimage excursions across Maharashtra.",
    book_title: "Instant Fleet Quote & Vehicle Booking", lbl_name: "Full Name", lbl_phone: "Phone Number", lbl_from: "From Location", lbl_to: "To Destination", lbl_date: "Journey Date", lbl_vtype: "Vehicle Capacity Needed", lbl_ttype: "Trip Type", lbl_passengers: "Total Passengers", btn_quote: "Get Free Quote & Call Details",
    fixed_sub: "No Charter Needed? Book Individual Seats", fixed_title: "Weekly Fixed Devotional Departures From Thane", btn_book_seat: "Book Your Seat",
    why_sub: "Our Foundation of Quality", why_title: "Why Choose A2Z Tours N Travels?", why_1: "Serving families and enterprises from Thane since 1999 with an unblemished record of safety and promptness.",
    pop_sub: "Top Chosen Expeditions", pop_title: "Popular Routes & Fixed Packages"
  },
  MR: {
    home: "मुखपृष्ठ", about: "आमच्याबद्दल", fleet: "वाहने", services: "सेवा", tours: "टूर", packages: "पॅकेज", gallery: "गॅलरी", faq: "प्रश्न", contact: "संपर्क", admin: "अ‍ॅडमिन", driver: "ड्रायव्हर",
    hero_sub1: "१९९९ पासून • विश्वसनीय चार्टर सेवा", hero_title1: "प्रीमियम बस चार्टर्ससह आरामात भारत प्रवास करा", hero_desc1: "लक्झरी कॉर्पोरेट ट्रान्सफरपासून ते संपूर्ण महाराष्ट्रात ५० आसनी कौटुंबिक तीर्थयात्रांपर्यंत.",
    book_title: "झटपट कोट आणि वाहन बुकिंग", lbl_name: "पूर्ण नाव", lbl_phone: "फोन नंबर", lbl_from: "कुठून (प्रारंभ स्थान)", lbl_to: "कुठे (गंतव्य स्थान)", lbl_date: "प्रवासाची तारीख", lbl_vtype: "वाहनाची क्षमता", lbl_ttype: "प्रवासाचा प्रकार", lbl_passengers: "एकूण प्रवासी", btn_quote: "मोफत कोट मिळवा",
    fixed_sub: "चार्टर नको आहे? वैयक्तिक जागा बुक करा", fixed_title: "ठाण्यातून साप्ताहिक निश्चित धार्मिक सहली", btn_book_seat: "तुमची जागा बुक करा",
    why_sub: "आमची गुणवत्तेची पायाभरणी", why_title: "A2Z टूर्स अँड ट्रॅव्हल्स का निवडावे?", why_1: "१९९९ पासून ठाण्यातील कुटुंबे आणि उद्योगांना सुरक्षित आणि तत्पर सेवा देत आहोत.",
    pop_sub: "टॉप निवडक सहली", pop_title: "लोकप्रिय मार्ग आणि निश्चित पॅकेजेस"
  },
  HI: {
    home: "होम", about: "हमारे बारे में", fleet: "वाहन", services: "सेवाएं", tours: "टूर", packages: "पैकेज", gallery: "गैलरी", faq: "प्रश्न", contact: "संपर्क", admin: "एडमिन", driver: "ड्राइवर",
    hero_sub1: "1999 से • विश्वसनीय चार्टर सेवा", hero_title1: "प्रीमियम बस चार्टर्स के साथ आराम से भारत की यात्रा करें", hero_desc1: "लक्जरी कॉर्पोरेट ट्रांसफर से लेकर पूरे महाराष्ट्र में 50-सीटर पारिवारिक तीर्थयात्राओं तक.",
    book_title: "त्वरित कोट और वाहन बुकिंग", lbl_name: "पूरा नाम", lbl_phone: "फोन नंबर", lbl_from: "कहाँ से (प्रारंभ स्थान)", lbl_to: "कहाँ तक (गंतव्य स्थान)", lbl_date: "यात्रा की तिथि", lbl_vtype: "वाहन की क्षमता", lbl_ttype: "यात्रा का प्रकार", lbl_passengers: "कुल यात्री", btn_quote: "मुफ़्त कोट प्राप्त करें",
    fixed_sub: "चार्टर नहीं चाहिए? व्यक्तिगत सीट बुक करें", fixed_title: "ठाणे से साप्ताहिक निश्चित भक्ति प्रस्थान", btn_book_seat: "अपनी सीट बुक करें",
    why_sub: "हमारी गुणवत्ता की नींव", why_title: "A2Z टूर्स एंड ट्रैवल्स क्यों चुनें?", why_1: "1999 से ठाणे के परिवारों और उद्यमों को सुरक्षित और त्वरित सेवा दे रहे हैं.",
    pop_sub: "टॉप चुनिंदा यात्राएं", pop_title: "लोकप्रिय मार्ग और निश्चित पैकेज"
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('EN');

  const t = (key) => {
    return TRANSLATIONS[lang]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);