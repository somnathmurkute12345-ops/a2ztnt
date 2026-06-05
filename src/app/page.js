'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { useLanguage } from '../context/LanguageContext';
import { 
  User, 
  Phone, 
  MapPin, 
  Navigation, 
  Calendar, 
  Bus, 
  Users, 
  ChevronLeft, 
  ChevronRight, 
  Smartphone,
  Trophy,
  PhoneCall,
  Star,
  Sparkles,
  Compass,
  X,
  MapPinned,
  ArrowRight,
  Zap,
  QrCode
} from 'lucide-react';

export default function HomePage() {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [appMobileNumber, setAppMobileNumber] = useState('');
  // Add this next to your animationSectionRef definition
const bookingFormRef = useRef(null);

  // Interactive UI State Controllers
  const [expandedGalleryItem, setExpandedGalleryItem] = useState(null);
  const [activeRouteInfo, setActiveRouteInfo] = useState(null);

  // Scroll Parallax Animation Progress States
  const [scrollProgress, setScrollProgress] = useState(0);
  const animationSectionRef = useRef(null);

  // Structural Core Dynamic Slide Deck Elements
  const slides = [
    {
      img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1600&h=600",
      sub: "PREMIUM CHARTER HIRE",
      title: "15 Years of Trust, Comfort & Excellence",
      desc: "Maharashtra's most reliable bus charter and premium pilgrimage travel infrastructure network since 2011."
    },
    {
      img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1600&h=600",
      sub: "WEEKLY DEVOTIONAL JOURNEYS",
      title: "Weekly Shirdi & Akkalkot Fixed Departure Packages",
      desc: "VIP Darshan coordinates, pristine hotel stays, and traditional multi-lingual premium tour guides."
    },
    {
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1600&h=600",
      sub: "CORPORATE LOGISTICS PARTNER",
      title: "Reliable Corporate Employee Shuttles & Airport Transfers",
      desc: "GST Invoicing, backup vehicles guaranteed, and pristine real-time route optimization software."
    }
  ];

  // Charter Form State
  const [charterForm, setCharterForm] = useState({
    fullName: '',
    phoneNumber: '',
    fromLocation: '',
    toDestination: '',
    journeyDate: '',
    vehicleCapacity: '50',
    tripType: 'round',
    totalPassengers: ''
  });

  // Deep Structural Comprehensive Location Datasets Mapped Directly From Specifications
  const galleryData = {
    "picnic places in thane": [
      { name: "Upvan Lake", desc: "Serene recreational lake layout framed beautifully by the Yeoor Hills landscape loop." },
      { name: "Suraj Water Park", desc: "Acclaimed local water amusement deck famous for wave pools and family excursions." },
      { name: "Tikuji-ni-Wadi", desc: "Classic resort cluster featuring theme amusement environments and dynamic rides." },
      { name: "Kolshet Creek", desc: "Scenic waterfront vista providing soothing sunset views and green walking trails." },
      { name: "Kelva Beach", desc: "Expansive shoreline escape surrounded by dense suru trees, ideal for family day trips." }
    ],
    "places to visit in mumbai": [
      {
        category: "Historical & Architectural Landmarks",
        spots: [
          { name: "Gateway of India", desc: "An unmatched specimen of history and architecture, this grand monument built on the seafront is the defining identity of Mumbai. Viewing the historic Taj Mahal Palace Hotel located right across from it is also a deeply special experience." },
          { name: "Chhatrapati Shivaji Maharaj Terminus (CSMT)", desc: "Included in the UNESCO World Heritage Site list, this is India's busiest railway station. It is world-renowned for its magnificent Victorian Gothic Revival architecture." },
          { name: "Chhatrapati Shivaji Maharaj Vastu Sangrahalaya", desc: "The ultimate destination for history buffs, this museum houses an exquisite and premier collection of ancient Indian history, art, and culture." }
        ]
      },
      {
        category: "Beaches & Scenic Vistas",
        spots: [
          { name: "Marine Drive", desc: "Popularly known as the 'Queen's Necklace' because its streetlights gleam like a string of pearls at night. Spending an evening here is a deeply serene and soothing experience." },
          { name: "Juhu Beach", desc: "Mumbai's most famous beach, where you can indulge in delicious local street food (like Pav Bhaji and Bhelpuri) while watching a spectacular sunset." },
          { name: "Bandra-Worli Sea Link", desc: "Built over the Arabian Sea, this modern 8-lane cable-stayed bridge perfectly showcases Mumbai's advanced engineering and beautiful skyline." }
        ]
      },
      {
        category: "Prominent Religious Sites",
        spots: [
          { name: "Shree Siddhivinayak Temple", desc: "Dedicated to Lord Ganesha, this is Mumbai's most revered and prestigious temple, drawing devotees from all over the country and the world." },
          { name: "Haji Ali Dargah", desc: "Situated on a small islet in the middle of the sea near the Worli coast, this historic mosque and tomb is a brilliant example of Indo-Islamic architecture." },
          { name: "Mahalaxmi Temple", desc: "Dedicated to Goddess Lakshmi, this ancient temple is a major center of faith and devotion for lakhs of believers." }
        ]
      }
    ],
    "week end waterparks": [
      { name: "Wet n Joy", desc: "Massive high-speed water slide loops and wave configurations based near Lonavala." },
      { name: "Imagicaa Water Park", desc: "Premium Mykonos-themed high-speed loop slides located off the Khopoli highway path." },
      { name: "Water Kingdom", desc: "Asia's largest themed water theme park structure based cleanly in Gorai." },
      { name: "The Great Escape Water Park", desc: "Scenic family leisure park nestled amidst the picturesque Pelhar mountains in Virar." },
      { name: "Shangrila Resort", desc: "Perfect family retreat cluster located on the close豪 Bhiwandi-Kalyan junction." }
    ],
    "beaches in maharshtra": [
      {
        category: "Best for Scuba Diving & Water Sports (South Konkan)",
        spots: [
          { name: "Tarkarli Beach (Sindhudurg)", desc: "Famous for its panoramic views, white coral sand, and transparent waters. It is the premier hub for scuba diving and snorkeling in Maharashtra, offering excellent underwater visibility." },
          { name: "Malvan Beach (Sindhudurg)", desc: "Located right next to Tarkarli, this beach serves as the launch point for boats heading to the historic Sindhudurg Fort, which sits inside the Arabian Sea." },
          { name: "Bhogwe Beach (Sindhudurg)", desc: "A secluded, pristine beach where the Karli river meets the Arabian sea. It is a certified Blue Flag beach, recognized globally for its eco-tourism standards and cleanliness." }
        ]
      },
      {
        category: "Best for Quick Weekend Trips (Near Mumbai & Pune)",
        spots: [
          { name: "Alibaug Beaches (Raigad)", desc: "A highly popular weekend getaway accessible via an easy 1-hour M2M Ferries ride from Bhaucha Dhakka (Mumbai) to Mandwa. Alibaug features multiple beaches like Varsoli, Nagaon (famous for banana rides and jet skis), and the main Alibaug beach facing the Kolaba Fort." },
          { name: "Kashid Beach (Raigad)", desc: "Located 30 km past Alibaug, Kashid is widely considered the most beautiful beach in the North Konkan region. It offers a 3 km stretch of clean, white sand nestled between two rocky hillocks." },
          { name: "Diveagar Beach (Raigad)", desc: "A quiet, 6 km long beach surrounded by dense coconut and beetle nut plantations. It is highly favored by families looking for a peaceful weekend drive." }
        ]
      },
      {
        category: "Best for Spirituality & Serene Views (Central Konkan)",
        spots: [
          { name: "Ganpatipule Beach (Ratnagiri)", desc: "Unique because of the 400-year-old Swayambhu Ganpati Temple located right on the beach sands. The shoreline is exceptionally scenic with lush green hills meeting the blue sea." },
          { name: "Harihareshwar Beach (Raigad)", desc: "Surrounded by four holy hills (Harihareshwar, Harshinachal, Bramhadri, and Harihar), this beach features a dramatic rocky coastline and a prominent Shiva temple. It is often referred to as the 'House of God'." },
          { name: "Guhagar Beach (Ratnagiri)", desc: "One of the longest and cleanest sandy beaches in Maharashtra. It is perfect for long, uninterrupted evening walks and trying authentic, home-cooked Konkani vegetarian meals." }
        ]
      }
    ],
    "hill stations in maharashtra": [
      {
        category: "The Premium & Popular Escapes (South Maharashtra)",
        spots: [
          { name: "Mahabaleshwar (Satara)", desc: "The undisputed king of Maharashtra's hill stations. It is famous for its vast strawberry farms, historic colonial architecture, boating on Venna Lake, and dramatic viewpoints like Arthur's Seat and Elephant's Head Point." },
          { name: "Panchgani (Satara)", desc: "Located just 20 minutes before Mahabaleshwar, it is famous for its boarding schools, the massive Table Land (the second-longest mountain plateau in Asia), and Mapro Garden where you can enjoy fresh strawberry cream." }
        ]
      },
      {
        category: "The Vehicle-Free & Eco-Friendly Getaway",
        spots: [
          { name: "Matheran (Raigad)", desc: "Asia's only automobile-free hill station. No vehicles are allowed inside the town boundaries, meaning you must travel by the iconic Matheran Toy Train, on horseback, or on foot. The air is completely pollution-free." }
        ]
      },
      {
        category: "Best for Quick Weekends & Monsoons (Near Mumbai & Pune)",
        spots: [
          { name: "Lonavala & Khandala (Pune)", desc: "The twin hill stations located right on the Mumbai-Pune Expressway. They are incredibly popular for quick 1-2 day trips, especially during the monsoon season when the hills come alive with waterfalls. Key attractions include Bhushi Dam and Tiger's Point." },
          { name: "Igatpuri (Nashik)", desc: "Located along the Mumbai-Nashik highway, this misty hill station is surrounded by the highest peaks of the Sahyadri range. It is a major hub for trekking (Kalsubai Peak) and home to the global Vipassana Academy." }
        ]
      }
    ],
    "forts in maharashtra": [
      {
        category: "Hill Forts (Best for History & Trekking)",
        spots: [
          { name: "Raigad Fort (Raigad)", desc: "The capital of the Maratha Empire. Located at an altitude of 2,700 feet, featuring the massive Nagarkhana, the main courtyard, and the royal throne site of Chhatrapati Shivaji Maharaj." },
          { name: "Pratapgad Fort (Satara)", desc: "Famous for the historic battle between Chhatrapati Shivaji Maharaj and Afzal Khan. Offers stunning views of the dense Konkan valleys and a massive 17-foot bronze statue of the King." },
          { name: "Sinhagad Fort (Pune)", desc: "Famously known for the Battle of Sinhagad fought by Tanaji Malusare. Highly popular among weekend trekkers for local Pithla Bhakri and Kanda Bhajji." }
        ]
      },
      {
        category: "Sea Forts (Marine Architecture Marvels)",
        spots: [
          { name: "Sindhudurg Fort (Malvan)", desc: "A powerful fortress built completely on a rocky island. Constructed using tonnes of lead in its foundation to withstand fierce ocean waves, holding the only temple dedicated to Chhatrapati Shivaji Maharaj." },
          { name: "Murud Janjira Fort (Raigad)", desc: "An absolute marine architectural wonder standing undefeated off the coast of Murud. Features 26 intact bastions and giant, historical iron cannons accessible via sailboat." },
          { name: "Vijaydurg Fort (Sindhudurg)", desc: "One of the oldest sea forts on the Konkan coast, surrounded by sea on three sides. It served as a primary naval base for the Maratha Navy with a hidden 200-meter underwater stone wall." }
        ]
      },
      {
        category: "Difficult & Adventurous Trekking Forts",
        spots: [
          { name: "Harihar Fort (Nashik)", desc: "Globally famous for its near-vertical, 80-degree rock-cut steps. Climbing this fort requires immense caution and is a top bucket-list item for thrill-seekers." },
          { name: "Rajmachi Fort (Lonavala)", desc: "Situated on two twin peaks (Shrivardhan and Manaranjan), this fort is a popular overnight trekking destination from Lonavala, especially during the monsoon for its waterfalls." },
          { name: "Torna Fort (Pune)", desc: "The very first fort captured by Chhatrapati Shivaji Maharaj at the young age of 16. It is the highest fort in Pune district and offers a challenging trek with steep cliffs." }
        ]
      }
    ],
    "maharashtras hidden gems": [
      {
        category: "Secluded Paradises in South Konkan (Sindhudurg District)",
        spots: [
          { name: "Bhogwe Beach (Vengurla)", desc: "Located where the Karli River seamlessly meets the Arabian Sea. This highly pristine beach has earned a Blue Flag certification for its ultimate cleanliness and isolation from mass tourism." },
          { name: "Nivati Beach (Vengurla)", desc: "Famous for its stunning white sand shoreline and the nearby historic Nivati Fort. The waters here are remarkably calm, and you can often spot dolphins close to the rocky outcrops." },
          { name: "Kondura Beach (Vengurla)", desc: "A tiny, hidden horseshoe-shaped beach surrounded by dense greenery. It features a small, mystical cave facing the ocean, making it a dream spot for photographers." }
        ]
      },
      {
        category: "Untouched Gems in Central Konkan (Ratnagiri District)",
        spots: [
          { name: "Devghali Beach (Kasheli)", desc: "Tucked away inside the small village of Kasheli, this beach is a geological marvel. It is a small cove completely enclosed by massive laterite cliffs." },
          { name: "Ganeshgule Beach", desc: "Located a few kilometers ahead of Pawas, this is a stunning 1 km stretch of soft sand completely blocked by mountains on both sides. Features highly transparent water." },
          { name: "Bhandarpule Beach", desc: "Situated just 5 km away from Ganpatipule, this beach remains beautifully untouched with a long stretch of golden sand flanked by a hillock." }
        ]
      },
      {
        category: "Quaint Coastal Escapes in North Konkan (Dapoli & Raigad)",
        spots: [
          { name: "Anjarle Beach (Dapoli)", desc: "A breathtaking, secluded cove where the sand glisteningly shifts in the sun. Edged with towering palm trees, it serves as a nesting ground for Olive Ridley turtles." },
          { name: "Kolthare Beach (Dapoli)", desc: "One of the cleanest, completely non-commercialized stretches of sand in Maharashtra. A small freshwater stream flows into the sea right at the beach." },
          { name: "Kelshi Beach", desc: "Stretches across 2.5 km and is famous for a massive, natural sand dune formed centuries ago. Highly recommended for a slow-paced Konkan village lifestyle." }
        ]
      }
    ],
    "gujarat": [
      { name: "Rann of Kutch", desc: "The world's largest salt desert. Visit between November and February to experience the famous Rann Utsav cultural festival under a full moon." },
      { name: "Statue of Unity (Kevadia)", desc: "The tallest statue in the world (182 meters) dedicated to Sardar Vallabhbhai Patel, featuring a viewing gallery and laser light show." },
      { name: "Gir National Park", desc: "The only natural habitat in the world where you can spot the majestic Asiatic Lions in the wild." },
      { name: "Somnath & Dwarka", desc: "Highly sacred coastal pilgrimage sites. Dwarka is the ancient kingdom of Lord Krishna, and Somnath houses the beachfront Jyotirlinga temple." },
      { name: "Ahmedabad", desc: "India’s first UNESCO World Heritage City, famous for the Sabarmati Ashram, Adalaj Stepwell, and incredible street food." }
    ],
    "madhya pradesh": [
      { name: "Khajuraho Temples", desc: "A UNESCO site globally renowned for its stunning, intricately carved Hindu and Jain temples showcasing exquisite medieval art and sculpture." },
      { name: "Bandhavgarh & Kanha", desc: "India's premier wildlife destinations offering the highest density of Royal Bengal Tigers and pristine sal forests." },
      { name: "Ujjain & Omkareshwar", desc: "Major spiritual hubs. Ujjain houses the sacred Mahakaleshwar Jyotirlinga temple, while Omkareshwar is a river-island temple shaped like the holy symbol 'Om'." },
      { name: "Gwalior Fort", desc: "A massive hill fortress described as 'the pearl amongst fortresses in India,' featuring stunning blue-tiled architecture." },
      { name: "Bhedaghat (Jabalpur)", desc: "Famous for the Dhuandhar Falls and towering Marble Rocks along the Narmada River, which are best experienced via a moonlight boat ride." }
    ],
    "karnataka": [
      { name: "Hampi", desc: "A spectacular UNESCO World Heritage Site featuring the sprawling, surreal stone ruins of the historic Vijayanagara Empire set amidst giant boulders." },
      { name: "Mysore (Mysuru)", desc: "The cultural capital, world-famous for the grand Mysore Palace (which looks magical when illuminated on Sundays) and Chamundi Hills." },
      { name: "Coorg & Chikmagalur", desc: "Breathtaking hill stations nestled in the Western Ghats, covered in endless coffee plantations, misty valleys, and cascading waterfalls." },
      { name: "Gokarna", desc: "A laid-back coastal town famous for its pristine, crescent-shaped beaches like Om Beach, offering a quieter alternative to Goa." },
      { name: "Badami Circuit", desc: "A historical circuit showcasing masterfully carved, ancient rock-cut cave temples belonging to the Chalukya dynasty." }
    ],
    "telangana": [
      { name: "Hyderabad Heritage", desc: "Explore the iconic Charminar, the sprawling Golconda Fort (famous for acoustic effects), and Chowmahalla Palace while trying authentic Hyderabadi Biryani." },
      { name: "Ramappa Temple (Warangal)", desc: "A UNESCO World Heritage site celebrated for its unique floating bricks and masterfully carved sandbox foundations from the Kakatiya era." },
      { name: "Ananthagiri Hills", desc: "A peaceful hill station near Vikarabad, perfect for a quick weekend escape, forest trekking, and viewing the origin point of the Musi River." },
      { name: "Nagarjuna Sagar Dam", desc: "One of the world's largest masonry dams. Take a scenic ferry ride to Nagarjunakonda, an island museum housing ancient Buddhist relics." }
    ]
  };

  // Detailed Route Itinerary Structure Mapped Specifically From Structural Requests
  const itineraryRouteData = {
    "ujjain": {
      title: "Ujjain & Omkareshwar Divine Pilgrimage",
      stops: ["Thane Departure Hub", "Omkareshwar Mandir Darshan", "Mahakaleshwar Jyotirlinga Hub", "Shri Mahakal Lok Corridor", "Harsiddhi Mata Temple", "Chintaman Ganesh Temple", "Kaal Bhairav Mandir"]
    },
    "tirupati": {
      title: "Tirupati Balaji Premium Multi-State Yatra",
      stops: ["Thane Hub Launch", "Prati Shirdi", "Gurudwara Sri Nanak Jhira Sahib (Bidar)", "Narasimha Swami Mandir Bidar", "Sharan Basaveshwar Temple", "Mahanandi Temple", "Tirupati Balaji Main Darshan", "Govinda Raja Darshan", "Gangapur (Dattatreya Temple)", "Akkalkot Swami Samarth Maharaj", "Thane Return Arrival"]
    },
    "ashtavinayak": {
      title: "Complete Sacred 8 Ashtavinayak Yatra",
      stops: ["Thane", "Moreshwar (Morgaon)", "Siddhivinayak (Siddhatek)", "Ballaleshwar (Pali)", "Varadavinayak (Mahad)", "Chintamani (Theur)", "Girijatmaj (Lenyadri)", "Vigneshwar (Ozar)", "Mahaganapati (Ranjangaon)", "Thane Hub Return"]
    }
  };

  // Scroll Tracking Animation Effect Loop Setup
  useEffect(() => {
    const handleScrollTranslate = () => {
      if (!animationSectionRef.current) return;
      const bounding = animationSectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      if (bounding.top < viewportHeight && bounding.bottom > 0) {
        const totalDistance = viewportHeight + bounding.height;
        const currentProgress = (viewportHeight - bounding.top) / totalDistance;
        setScrollProgress(Math.min(Math.max(currentProgress, 0), 1));
      }
    };
    window.addEventListener('scroll', handleScrollTranslate, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollTranslate);
  }, []);

  useEffect(() => {
    if (!charterForm.fullName) return;
    const handleBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = "You have unsaved charter form quote details! Are you sure you want to exit?";
      return event.returnValue;
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [charterForm.fullName]);

  useEffect(() => {
    const sliderTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(sliderTimer);
  }, [slides.length]);

  const handleCharterSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    const whatsappBaseNumber = "9833809836";
    const messageTemplate = `*A2Z Tours N Travels - New Charter Quote Request*%0A%0A` +
      `• *Passenger Name:* ${charterForm.fullName}%0A` +
      `• *Phone Contact:* ${charterForm.phoneNumber}%0A` +
      `• *Pickup Point:* ${charterForm.fromLocation}%0A` +
      `• *Destination:* ${charterForm.toDestination}%0A` +
      `• *Travel Date:* ${charterForm.journeyDate}%0A` +
      `• *Fleet Selected:* ${charterForm.vehicleCapacity} Seater Class%0A` +
      `• *Trip Configuration:* ${charterForm.tripType}%0A` +
      `• *Head Count:* ${charterForm.totalPassengers} Travelers`;

    try {
      await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(charterForm)
      });
      setIsSubmitted(false);
      setCharterForm({ fullName: '', phoneNumber: '', fromLocation: '', toDestination: '', journeyDate: '', vehicleCapacity: '50', tripType: 'round', totalPassengers: '' });
      window.open(`https://wa.me/${whatsappBaseNumber}?text=${messageTemplate}`, '_blank');
    } catch (err) {
      console.error("Failed to route quote intent.");
      setIsSubmitted(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-white flex flex-col overflow-x-hidden selection:bg-orange-100">
      
      {/* SECTION 1: Dynamic Micro-Crossfading Slider Layout */}
      <div className="relative h-[550px] bg-slate-900 overflow-hidden shadow-inner w-full shrink-0">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            <Image src={slide.img} alt="A2Z Fleet Operations" fill priority={idx === 0} className="object-cover brightness-[0.35]" />
            <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-12 lg:px-24 text-white">
              <span className="text-[#FF6B00] font-extrabold tracking-widest text-xs md:text-sm uppercase mb-3 block">{slide.sub}</span>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black font-sora max-w-4xl leading-tight">{slide.title}</h1>
              <p className="text-slate-300 text-sm md:text-lg max-w-xl mt-4 font-dmSans">{slide.desc}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/tours" className="bg-[#FF6B00] hover:bg-orange-700 text-white font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-orange-600/20">Book Single Seat</Link>
                <Link href="/fleet" className="bg-slate-800/40 border border-slate-700 hover:bg-slate-800/80 text-white font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all">Explore Fleet</Link>
              </div>
            </div>
          </div>
        ))}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
          {slides.map((_, idx) => (
            <button key={idx} type="button" onClick={() => setCurrentSlide(idx)} className={`w-2.5 h-2.5 rounded-full transition-all ${idx === currentSlide ? 'bg-[#FF6B00] scale-125 w-6' : 'bg-white/50'}`} />
          ))}
        </div>
      </div>

      {/* SECTION 2: Customized MakeMyTrip Charter Form Engine Overlay Layout */}
      <div className="max-w-7xl mx-auto px-4 relative -mt-16 z-30 mb-20 w-full">
        <div className="bg-white rounded-3xl shadow-2xl p-6 lg:p-8 border border-slate-100">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-[#FF6B00] w-3 h-7 rounded-sm"></div>
            <h2 className="text-xl md:text-2xl font-black font-sora text-slate-900">BOOK A FULL VEHICLE FOR YOUR GROUP</h2>
          </div>
          <form onSubmit={handleCharterSubmit} className="space-y-6 font-dmSans">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input type="text" required value={charterForm.fullName} onChange={(e) => setCharterForm({ ...charterForm, fullName: e.target.value.replace(/[0-9]/g, '') })} className="w-full pl-10 pr-3 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 relative z-10" placeholder="e.g. Vikas Shelar" />
                </div>
              </div>
              <div className="relative">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Phone Number</label>
                <div className="relative flex border border-slate-200 rounded-xl overflow-hidden bg-slate-50 focus-within:border-[#FF6B00] focus-within:bg-white transition-all">
                  <span className="flex items-center justify-center px-3 bg-slate-100 text-xs font-bold text-slate-500 border-r border-slate-200 select-none pointer-events-none">+91</span>
                  <input type="text" maxLength={10} required value={charterForm.phoneNumber} onChange={(e) => setCharterForm({ ...charterForm, phoneNumber: e.target.value.replace(/\D/g, '') })} className="flex-1 px-3 py-3 text-xs font-semibold outline-none text-slate-800 bg-transparent relative z-10" placeholder="e.g. 9833809836" />
                </div>
              </div>
              <div className="relative">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">From Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input type="text" required value={charterForm.fromLocation} onChange={(e) => setCharterForm({ ...charterForm, fromLocation: e.target.value })} className="w-full pl-10 pr-3 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 relative z-10" placeholder="Thane, Maharashtra" />
                </div>
              </div>
              <div className="relative">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">To Destination</label>
                <div className="relative">
                  <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input type="text" required value={charterForm.toDestination} onChange={(e) => setCharterForm({ ...charterForm, toDestination: e.target.value })} className="w-full pl-10 pr-3 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 relative z-10" placeholder="Shirdi / Mahabaleshwar" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Journey Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input type="date" required value={charterForm.journeyDate} onChange={(e) => setCharterForm({ ...charterForm, journeyDate: e.target.value })} className="w-full pl-10 pr-3 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 relative z-10" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Vehicle Type</label>
                <div className="relative">
                  <Bus className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <select value={charterForm.vehicleCapacity} onChange={(e) => setCharterForm({ ...charterForm, vehicleCapacity: e.target.value })} className="w-full pl-10 pr-3 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 appearance-none relative z-10">
                    <option value="5">5 Seater Premium Sedan</option>
                    <option value="7">7 Seater Luxury Scorpio</option>
                    <option value="9">9 Seater Spacious Xylo</option>
                    <option value="17">17 Seater Tempo Traveller</option>
                    <option value="21">21 Seater Tempo Traveller</option>
                    <option value="38">38 Seater Luxury Coach</option>
                    <option value="50">50 Seater Luxury 2x2 Coach</option>
                    <option value="36">36 Sleeper Luxury Coach</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Trip Type</label>
                <div className="relative">
                  <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <select value={charterForm.tripType} onChange={(e) => setCharterForm({ ...charterForm, tripType: e.target.value })} className="w-full pl-10 pr-3 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 appearance-none relative z-10">
                    <option value="oneway">One Way Journey</option>
                    <option value="round">Round Trip Excursion</option>
                    <option value="multiday">Multi-Day Custom Tour</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Number of Passengers</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input type="number" min="1" required value={charterForm.totalPassengers} onChange={(e) => setCharterForm({ ...charterForm, totalPassengers: e.target.value })} className="w-full pl-10 pr-3 py-3 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#FF6B00] focus:bg-white transition-all text-slate-800 relative z-10" placeholder="e.g. 40" />
                </div>
              </div>
            </div>
            <button type="submit" disabled={isSubmitted} className="w-full bg-[#FF6B00] hover:bg-orange-700 disabled:opacity-50 text-white py-4 rounded-xl text-xs font-bold uppercase tracking-wider shadow-lg shadow-orange-600/10 transition-all cursor-pointer">
              {isSubmitted ? 'Processing Request System...' : 'Submit via WhatsApp'}
            </button>
          </form>
        </div>
      </div>

      {/* SECTION 3: Fixed Devotional Departures From Thane Loop Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12 w-full">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[#FF6B00] font-bold text-xs tracking-widest uppercase block mb-2">WEEKLY FIXED DEPARTURES</span>
          <h2 className="text-2xl md:text-3xl font-black font-sora text-slate-900 tracking-tight">Fixed Departure Devotional Yatras</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-dmSans w-full">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden flex flex-col sm:flex-row transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_25px_-5px_rgba(255,107,0,0.25)] w-full">
            <div className="sm:w-2/5 relative h-48 sm:h-auto min-h-[220px]">
              <Image src="https://images.unsplash.com/photo-1544034241-358f2129b71c?auto=format&fit=crop&q=80&w=600&h=600" alt="Shirdi Sai Baba" fill className="object-cover" />
              <span className="absolute top-4 left-4 bg-orange-600 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-wider shadow-md">Every Friday</span>
            </div>
            <div className="p-6 sm:w-3/5 flex flex-col justify-between items-start">
              <div className="w-full">
                <div className="flex items-center justify-between mb-2 w-full">
                  <Compass className="w-5 h-5 text-orange-500" />
                  <span className="bg-green-500 text-white text-[9px] font-black tracking-widest uppercase px-2 py-0.5 rounded-md animate-pulse">LIVE - Seats Available</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">Shirdi Sai Every Week Darshan</h3>
                <p className="text-slate-500 text-xs mt-2 leading-relaxed">Direct premium 2x2 coach Every Friday trip from Thane. Fixed runs open with premium layout comfort metrics safely.</p>
              </div>
              <div className="w-full mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-slate-400 block uppercase font-bold">Starting from</span>
                  <span className="text-lg font-black text-[#FF6B00]">₹1500<span className="text-xs text-slate-500 font-medium">/seat</span></span>
                </div>
                <Link href="/tours?route=shirdi" className="bg-[#FF6B00] hover:bg-orange-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-colors">Book Your Seat</Link>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden flex flex-col sm:flex-row transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_25px_-5px_rgba(255,107,0,0.25)] w-full">
            <div className="sm:w-2/5 relative h-48 sm:h-auto min-h-[220px]">
              <Image src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&h=600" alt="Swami Samarth Akkalkot" fill className="object-cover" />
              <span className="absolute top-4 left-4 bg-orange-600 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-wider shadow-md">Every Thursday</span>
            </div>
            <div className="p-6 sm:w-3/5 flex flex-col justify-between items-start">
              <div className="w-full">
                <div className="flex items-center justify-between mb-2 w-full">
                  <Compass className="w-5 h-5 text-orange-500" />
                  <span className="bg-green-500 text-white text-[9px] font-black tracking-widest uppercase px-2 py-0.5 rounded-md animate-pulse">LIVE - Seats Available</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">Akkalkot Devotional Run</h3>
                <p className="text-slate-500 text-xs mt-2 leading-relaxed">Complete luxury tour departure from Thane. Clean template grids mapped comfortably for Swami Samarth Maharaj Darshan.</p>
              </div>
              <div className="w-full mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-slate-400 block uppercase font-bold">Starting from</span>
                  <span className="text-lg font-black text-[#FF6B00]">₹2000<span className="text-xs text-slate-500 font-medium">/seat</span></span>
                </div>
                <Link href="/tours?route=akkalkot" className="bg-[#FF6B00] hover:bg-orange-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-colors">Book Your Seat</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: Popular Routes & Fixed Packages */}
      <div className="max-w-7xl mx-auto px-4 py-16 border-t border-slate-100 w-full">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[#FF6B00] font-bold text-[10px] tracking-widest uppercase block mb-1">POPULAR ROUTES & PACKAGES</span>
          <h2 className="text-2xl md:text-3xl font-black font-sora text-slate-900 tracking-tight">Popular Routes & Fixed Packages</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 font-dmSans w-full">
          <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-md w-full min-w-0">
            <div>
              <div className="relative h-48 w-full">
                <Image src="https://images.unsplash.com/photo-1602643163983-ed0babc39797?auto=format&fit=crop&w=600&q=80" alt="Ujjain" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-base font-bold text-slate-900">Ujjain Mahakal Darshan</h3>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">Spiritual expedition to Shree Mahakaleshwar Jyotirlinga temple with fixed departures.</p>
              </div>
            </div>
            <div className="px-6 pb-6">
              <button onClick={() => setActiveRouteInfo(itineraryRouteData.ujjain)} className="w-full text-center border-2 border-[#FF6B00] text-[#FF6B00] hover:bg-orange-50 font-black py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer">
                Book Now / More Information
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-md w-full min-w-0">
            <div>
              <div className="relative h-48 w-full">
                <Image src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80" alt="Akkalkot" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-base font-bold text-slate-900">Akkalkot & Tuljapur</h3>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">Devotional journey to Swami Samarth Maharaj Vadavruksha Swami Samarth Maharaj Temple.</p>
              </div>
            </div>
            <div className="px-6 pb-6">
              <button onClick={() => setActiveRouteInfo({title: "Akkalkot Custom Run", stops: ["Thane Hub", "Tuljapur Bhavani Mandir", "Akkalkot Swami Samarth Ashram"]})} className="w-full text-center border-2 border-[#FF6B00] text-[#FF6B00] hover:bg-orange-50 font-black py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer">
                Book Now / More Information
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-md w-full min-w-0">
            <div>
              <div className="relative h-48 w-full">
                <Image src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" alt="Mahabaleshwar" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-base font-bold text-slate-900">Mahabaleshwar Getaway</h3>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">Scenic and refreshing weekend holiday packages to the strawberry capital.</p>
              </div>
            </div>
            <div className="px-6 pb-6">
              <button onClick={() => setActiveRouteInfo({title: "Mahabaleshwar Group Getaway", stops: ["Thane Hub", "Panchgani Table Land", "Mapro Garden Operations", "Venna Lake Boating"]})} className="w-full text-center border-2 border-[#FF6B00] text-[#FF6B00] hover:bg-orange-50 font-black py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer">
                Book Now / More Information
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-md w-full min-w-0">
            <div>
              <div className="relative h-48 bg-slate-100 w-full flex items-center justify-center text-slate-400 text-xs font-medium">
                <span className="absolute top-4 left-4 text-slate-500 font-bold text-xs">Tirupati Balaji</span>
                <span className="text-[10px] italic">Image Canvas</span>
              </div>
              <div className="p-6">
                <h3 className="text-base font-bold text-slate-900">Tirupati Balaji</h3>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">Premium multi-day custom tours tailored for divine family blessings.</p>
              </div>
            </div>
            <div className="px-6 pb-6">
              <button onClick={() => setActiveRouteInfo(itineraryRouteData.tirupati)} className="w-full text-center border-2 border-[#FF6B00] text-[#FF6B00] hover:bg-orange-50 font-black py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer">
                Book Now / More Information
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-md w-full min-w-0">
            <div>
              <div className="relative h-48 w-full">
                <Image src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80" alt="Ashtavinayak" fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-base font-bold text-slate-900">Ashtavinayak Yatra</h3>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">Sacred covering of all 8 historic and revered Ganesha shrines in Maharashtra.</p>
              </div>
            </div>
            <div className="px-6 pb-6">
              <button onClick={() => setActiveRouteInfo(itineraryRouteData.ashtavinayak)} className="w-full text-center border-2 border-[#FF6B00] text-[#FF6B00] hover:bg-orange-50 font-black py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer">
                Book Now / More Information
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border-2 border-dashed border-orange-200 p-8 flex flex-col items-center justify-center text-center shadow-inner group w-full min-w-0 hover:shadow-md transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-orange-50 flex items-center justify-center text-[#FF6B00] mb-4">
              <Sparkles className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="text-lg font-black text-slate-900 mb-2">Custom Group Tour</h3>
            <p className="text-slate-400 text-xs leading-relaxed max-w-[240px] mb-6">Design your own custom itinerary anywhere across India with our premium fleet.</p>
            <Link href="/booking" className="w-full bg-[#FF6B00] hover:bg-orange-700 text-white font-bold py-3 rounded-xl text-xs transition-colors shadow-md shadow-orange-500/10 uppercase tracking-wider">Book Now</Link>
          </div>
        </div>
      </div>

    {/* ITINERARY ROUTE JOURNEY STRUCTURE DETAIL DRAWER POPUP (HIGH-FIDELITY SMOOTH BEZIER TIMELINE PER image_991586.png) */}
{activeRouteInfo && (
  <div className="fixed inset-0 z-[6000] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-150">
    <div className="bg-[#0b1325] rounded-3xl w-full max-w-7xl max-h-[92vh] overflow-hidden flex flex-col border border-slate-800 text-white shadow-2xl animate-in zoom-in-95 duration-200">
      
      {/* Modal Header Track */}
      <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/60 shrink-0">
        <div className="flex items-center gap-3">
          <Compass className="w-5 h-5 text-[#FF6B00]" />
          <div>
            <span className="text-[10px] font-black text-[#FF6B00] tracking-widest uppercase block mb-0.5">OUR ROUTE MAP</span>
            <h3 className="font-sora font-black text-lg lg:text-xl uppercase tracking-wide text-white">{activeRouteInfo.title}</h3>
          </div>
        </div>
        <button 
          onClick={() => setActiveRouteInfo(null)} 
          className="p-2.5 border border-slate-800 rounded-xl bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer active:scale-95 shadow-sm"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Widescreen Scrolling Timeline Canvas */}
      <div className="flex-1 overflow-y-auto overflow-x-auto p-6 lg:p-12 space-y-8 bg-gradient-to-b from-[#0b1325] via-slate-950 to-[#0c1322] flex flex-col justify-between min-h-[500px]">
        
        {/* Horizontal Alternating Wave Road Track Map Container */}
        <div className="relative py-28 px-8 min-w-[1100px] w-full mx-auto select-none">
          
          {/* HIGH-FIDELITY INLINE BEZIER S-CURVE PATHWAY WAVE ENGINE */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-40 w-full pointer-events-none z-0 opacity-90">
            <svg className="w-full h-full" viewBox="0 0 1200 160" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Soft Ambient Under-Glow Accent Path */}
              <path 
                d="M 10 80 Q 150 -40, 300 80 T 600 80 T 900 80 T 1190 80" 
                stroke="rgba(255, 107, 0, 0.15)" 
                strokeWidth="12" 
                strokeLinecap="round"
              />
              {/* Sharp Razor Sharp Primary Vector Core Path */}
              <path 
                d="M 10 80 Q 150 -40, 300 80 T 600 80 T 900 80 T 1190 80" 
                stroke="#FF6B00" 
                strokeWidth="4" 
                strokeLinecap="round"
                strokeDasharray="1 1"
              />
            </svg>
          </div>

          {/* Clean Horizontal Columns Configuration Array */}
          <div className="flex justify-between items-center relative z-20 w-full">
            {activeRouteInfo.stops.map((stopName, sIdx) => {
              // Alternates math parameters layout cleanly across index frames to ensure separation
              const isTopRow = sIdx % 2 === 0;
              
              // Map approximate coordinate vectors matching the Bezier curve calculation offsets 
              const waveYClass = isTopRow ? 'bottom-full mb-10' : 'top-full mt-10';
              const dotGuideClass = isTopRow ? 'bottom-full mb-2 h-10' : 'top-full mt-2 h-10';

              return (
                <div key={sIdx} className="flex-1 flex flex-col items-center relative px-2">
                  
                  {/* Central Plot Intersect Axis Circle Core Pin */}
                  <div className="relative w-6 h-6 rounded-full bg-[#0b1325] border-[3px] border-[#FF6B00] shadow-[0_0_15px_rgba(255,107,0,0.6)] flex items-center justify-center z-40 transition-transform duration-300 hover:scale-110">
                    <div className="w-1.5 h-1.5 bg-white rounded-full shadow-xs"></div>
                  </div>

                  {/* Vertical Linear Guide Indicator Line Anchor */}
                  <div className={`absolute w-[2px] border-l-2 border-dashed border-orange-500/20 pointer-events-none z-10 ${dotGuideClass}`}></div>

                  {/* Premium Isolated Node Container Card */}
                  <div className={`absolute w-full min-w-[180px] max-w-[210px] bg-slate-900/90 backdrop-blur-md border border-slate-800/90 p-4 rounded-2xl shadow-2xl transition-all hover:border-[#FF6B00] hover:shadow-[0_12px_24px_rgba(255,107,0,0.15)] group/node ${waveYClass}`}>
                    
                    <div className="flex items-center justify-between gap-1.5 mb-2">
                      <span className="text-[8px] font-black text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded-md uppercase tracking-widest block w-fit">
                        STOP {sIdx + 1}
                      </span>
                      {sIdx === 0 && <span className="text-[8px] font-black text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md uppercase tracking-wider">Start</span>}
                      {sIdx === activeRouteInfo.stops.length - 1 && <span className="text-[8px] font-black text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md uppercase tracking-wider">End</span>}
                    </div>

                    <h4 className="text-xs font-black text-white tracking-tight uppercase font-sora leading-snug group-hover/node:text-orange-400 transition-colors text-left break-words">
                      {stopName}
                    </h4>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

        {/* Modal Action Control Footer Block */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 bg-transparent shrink-0">
          <div className="flex items-center gap-2.5 text-slate-500 text-xs font-normal max-w-xl text-center sm:text-left">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0 hidden sm:inline-block animate-ping"></span>
            <p>* Complete premium logistics package array configuration including live coordinate updates and onboard tour guides active for all legs.</p>
          </div>
          <Link 
            href="/booking" 
            onClick={() => setActiveRouteInfo(null)} 
            className="w-full sm:w-auto bg-[#FF6B00] hover:bg-orange-600 text-white font-black px-10 py-4 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-orange-600/10 hover:shadow-[0_8px_20px_rgba(255,107,0,0.3)] text-center cursor-pointer active:scale-98"
          >
            Proceed to Book
          </Link>
        </div>

      </div>
    </div>
  </div>
)}

    

     
      {/* SECTION 5: Unified Premium Image Card Collections with Floating Dropdown Drawers (Fixed Layout per image_990ae1.png) */}
      <div className="w-full bg-slate-50/60 border-t border-slate-100 py-16 font-dmSans">
        <div className="max-w-7xl mx-auto px-4 space-y-16">
          
          {/* COLLECTION ROW 1: Handpicked Collections for You */}
          <div className="space-y-6">
            <h2 className="text-xl md:text-2xl font-black font-sora text-slate-900 tracking-tight">Handpicked Collections for You</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative">
              {[
                { key: 'picnic places in thane', name: 'Picnic places in Thane', bg: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80' },
                { key: 'places to visit in mumbai', name: 'Mumbai Darshan', bg: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=400&q=80' },
                { key: 'week end waterparks', name: 'Weekend waterparks', bg: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80' }
              ].map((item, idx) => {
                const isOpen = expandedGalleryItem === item.key;
                return (
                  <div key={idx} className="flex flex-col w-full relative">
                    <div 
                      onClick={() => setExpandedGalleryItem(isOpen ? null : item.key)}
                      className="relative h-64 rounded-2xl overflow-hidden bg-white border-2 border-transparent hover:border-[#FF6B00] shadow-sm hover:shadow-[0_10px_30px_rgba(255,107,0,0.25)] hover:-translate-y-1 transition-all duration-300 group cursor-pointer w-full"
                    >
                      <Image src={item.bg} alt={item.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105 brightness-[0.85]" />
                      <div className="absolute inset-x-3 bottom-3 bg-white/95 backdrop-blur-xs p-3.5 rounded-xl flex items-center justify-between shadow-sm">
                        <p className="text-slate-900 font-black text-xs uppercase tracking-tight font-sora">{item.name}</p>
                        <div className={`w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-800 transition-transform duration-300 ${isOpen ? 'rotate-90 text-[#FF6B00] bg-orange-50' : ''}`}><ArrowRight className="w-3.5 h-3.5 stroke-[3]" /></div>
                      </div>
                    </div>
                    {/* ABSOLUTE FLOATING DRAWER: Overlaps elements underneath cleanly */}
                    {isOpen && (
                      <div className="absolute top-[103%] left-0 right-0 p-5 bg-white rounded-2xl border border-slate-200 shadow-2xl space-y-4 max-h-[380px] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                        {item.key === 'places to visit in mumbai' ? (
                          galleryData[item.key].map((section, sIdx) => (
                            <div key={sIdx} className="space-y-2">
                              <span className="text-[10px] font-black text-[#FF6B00] tracking-widest uppercase block mt-2">{section.category}</span>
                              {section.spots.map((spot, spIdx) => (
                                <div key={spIdx} className="bg-slate-50 p-3 rounded-xl border border-slate-200/40">
                                  <h4 className="font-extrabold text-xs text-slate-900 font-sora uppercase">{spot.name}</h4>
                                  <p className="text-slate-500 text-[11px] leading-relaxed mt-1">{spot.desc}</p>
                                </div>
                              ))}
                            </div>
                          ))
                        ) : (
                          galleryData[item.key]?.map((spot, spIdx) => (
                            <div key={spIdx} className="p-3 bg-slate-50 rounded-xl border border-slate-200/40">
                              <h4 className="font-extrabold text-xs text-slate-900 font-sora uppercase">{spot.name}</h4>
                              <p className="text-slate-500 text-[11px] leading-relaxed mt-1">{spot.desc}</p>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* COLLECTION ROW 2: Maharashtra's Hidden Gems */}
          <div className="space-y-6">
            <h2 className="text-xl md:text-2xl font-black font-sora text-slate-900 tracking-tight">Maharashtra's Hidden Gems</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative">
              {[
                { key: 'maharashtras hidden gems_1', label: 'Konkan Secret Beaches', bg: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=400&q=80', subIdx: 0 },
                { key: 'maharashtras hidden gems_2', label: 'Western Ghats Waterfalls', bg: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=400&q=80', subIdx: 1 },
                { key: 'maharashtras hidden gems_3', label: 'Marathwada Ancient Caves', bg: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=400&q=80', subIdx: 2 }
              ].map((item, idx) => {
                const isOpen = expandedGalleryItem === item.key;
                const sectionData = galleryData['maharashtras hidden gems'][item.subIdx];
                return (
                  <div key={idx} className="flex flex-col w-full relative">
                    <div 
                      onClick={() => setExpandedGalleryItem(isOpen ? null : item.key)}
                      className="relative h-64 rounded-2xl overflow-hidden bg-white border-2 border-transparent hover:border-[#FF6B00] shadow-sm hover:shadow-[0_10px_30px_rgba(255,107,0,0.25)] hover:-translate-y-1 transition-all duration-300 group cursor-pointer w-full"
                    >
                      <Image src={item.bg} alt={item.label} fill className="object-cover transition-transform duration-500 group-hover:scale-105 brightness-[0.85]" />
                      <div className="absolute inset-x-3 bottom-3 bg-white/95 backdrop-blur-xs p-3.5 rounded-xl flex items-center justify-between shadow-sm">
                        <p className="text-slate-900 font-black text-xs uppercase tracking-tight font-sora">{item.label}</p>
                        <div className={`w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-800 transition-transform duration-300 ${isOpen ? 'rotate-90 text-[#FF6B00] bg-orange-50' : ''}`}><ArrowRight className="w-3.5 h-3.5 stroke-[3]" /></div>
                      </div>
                    </div>
                    {/* ABSOLUTE FLOATING DRAWER */}
                    {isOpen && sectionData && (
                      <div className="absolute top-[103%] left-0 right-0 p-5 bg-white rounded-2xl border border-slate-200 shadow-2xl space-y-4 max-h-[380px] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200 z-50w-full">
                        <span className="text-[10px] font-black text-[#FF6B00] tracking-widest uppercase block">{sectionData.category}</span>
                        {sectionData.spots.map((spot, spIdx) => (
                          <div key={spIdx} className="p-3 bg-slate-50 rounded-xl border border-slate-200/40">
                            <h4 className="font-extrabold text-xs text-slate-900 font-sora uppercase">{spot.name}</h4>
                            <p className="text-slate-500 text-[11px] leading-relaxed mt-1">{spot.desc}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* COLLECTION ROW 3: Places out of Maharashtra */}
          <div className="space-y-6">
            <h2 className="text-xl md:text-2xl font-black font-sora text-slate-900 tracking-tight">Places out of Maharashtra</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 relative">
              {[
                { key: 'gujarat', name: 'Gujarat', bg: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80' },
                { key: 'madhya pradesh', name: 'Madhya Pradesh', bg: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80' },
                { key: 'karnataka', name: 'Karnataka', bg: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=400&q=80' },
                { key: 'telangana', name: 'Telangana', bg: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=400&q=80' }
              ].map((item, idx) => {
                const isOpen = expandedGalleryItem === item.key;
                return (
                  <div key={idx} className="flex flex-col w-full relative">
                    <div 
                      onClick={() => setExpandedGalleryItem(isOpen ? null : item.key)}
                      className="relative h-56 rounded-2xl overflow-hidden bg-white border-2 border-transparent hover:border-[#FF6B00] shadow-sm hover:shadow-[0_10px_30px_rgba(255,107,0,0.25)] hover:-translate-y-1 transition-all duration-300 group cursor-pointer w-full"
                    >
                      <Image src={item.bg} alt={item.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105 brightness-[0.85]" />
                      <div className="absolute inset-x-2.5 bottom-2.5 bg-white/95 backdrop-blur-xs p-3 rounded-xl flex items-center justify-between shadow-sm">
                        <p className="text-slate-900 font-black text-xs uppercase tracking-tight font-sora">{item.name}</p>
                        <div className={`w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-slate-800 transition-transform duration-300 ${isOpen ? 'rotate-90 text-[#FF6B00] bg-orange-50' : ''}`}><ArrowRight className="w-3 h-3 stroke-[3]" /></div>
                      </div>
                    </div>
                    {/* ABSOLUTE FLOATING DRAWER */}
                    {isOpen && (
                      <div className="absolute top-[103%] left-0 right-0 p-4 bg-white rounded-xl border border-slate-200 shadow-2xl space-y-3 max-h-[300px] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200 z-50 w-full">
                        {galleryData[item.key]?.map((spot, spIdx) => (
                          <div key={spIdx} className="p-3 bg-slate-50 rounded-xl border border-slate-200/40">
                            <h4 className="font-extrabold text-xs text-slate-900 uppercase font-sora">{spot.name}</h4>
                            <p className="text-slate-500 text-[11px] mt-1 leading-relaxed">{spot.desc}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* COLLECTION ROW 4: Explore Maharashtra Splendors */}
          <div className="space-y-6">
            <h2 className="text-xl md:text-2xl font-black font-sora text-slate-900 tracking-tight">Explore Maharashtra Splendors</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
              {[
                { key: 'beaches in maharshtra', name: 'Beaches in Maharashtra', bg: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80' },
                { key: 'hill stations in maharashtra', name: 'Hill Stations in Maharashtra', bg: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80' },
                { key: 'forts in maharashtra', name: 'Forts in Maharashtra', bg: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=400&q=80' }
              ].map((item, idx) => {
                const isOpen = expandedGalleryItem === item.key;
                return (
                  <div key={idx} className="flex flex-col w-full relative">
                    <div 
                      onClick={() => setExpandedGalleryItem(isOpen ? null : item.key)}
                      className="relative h-64 rounded-2xl overflow-hidden bg-white border-2 border-transparent hover:border-[#FF6B00] shadow-sm hover:shadow-[0_10px_30px_rgba(255,107,0,0.25)] hover:-translate-y-1 transition-all duration-300 group cursor-pointer w-full"
                    >
                      <Image src={item.bg} alt={item.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105 brightness-[0.85]" />
                      <div className="absolute inset-x-3 bottom-3 bg-white/95 backdrop-blur-xs p-3.5 rounded-xl flex items-center justify-between shadow-sm">
                        <p className="text-slate-900 font-black text-xs uppercase tracking-tight font-sora">{item.name}</p>
                        <div className={`w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-800 transition-transform duration-300 ${isOpen ? 'rotate-90 text-[#FF6B00] bg-orange-50' : ''}`}><ArrowRight className="w-3.5 h-3.5 stroke-[3]" /></div>
                      </div>
                    </div>
                    {/* ABSOLUTE FLOATING DRAWER */}
                    {isOpen && (
                      <div className="absolute top-[103%] left-0 right-0 p-5 bg-white rounded-2xl border border-slate-200 shadow-2xl space-y-5 max-h-[440px] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200 z-50 w-full">
                        {galleryData[item.key]?.map((section, sIdx) => (
                          <div key={sIdx} className="space-y-2">
                            <span className="text-[10px] font-black text-[#FF6B00] tracking-widest uppercase block">{section.category}</span>
                            {section.spots.map((spot, spIdx) => (
                              <div key={spIdx} className="bg-slate-50 p-3 rounded-xl border border-slate-200/40">
                                <h4 className="font-extrabold text-xs text-slate-900 font-sora uppercase">{spot.name}</h4>
                                <p className="text-slate-500 text-[11px] leading-relaxed mt-1">{spot.desc}</p>
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* SECTION 6: PREMIUM INTEGRATED DOWNLOAD APP CALLOUT INTERFACE PANEL WITH SCROLL RATINGS */}
      <div className="w-full bg-white py-12 font-dmSans shrink-0 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border-2 border-transparent hover:border-[#FF6B00] hover:shadow-[0_15px_40px_rgba(255,107,0,0.35)] transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[440px] group">
            
            {/* LEFT PANEL WING: Canvas Asset Slot */}
            <div className="lg:col-span-4 bg-[#fcefe3] relative flex items-center justify-center overflow-hidden p-6 min-h-[260px] lg:min-h-auto select-none border-b lg:border-b-0 lg:border-r border-slate-900">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,146,60,0.15)_0%,transparent_70%)] pointer-events-none" />
              <div className="relative w-full h-full min-h-[180px] flex items-center justify-center transition-transform duration-500 hover:scale-102">
                <img src="/assets/busdownload.png" alt="A2Z Premium Multi-Axle Coach" className="w-full h-auto max-h-[180px] object-contain drop-shadow-[-12px_16px_16px_rgba(15,23,42,0.3)]" />
              </div>
            </div>

            {/* CENTRAL PANEL WING: Action Form Data Fields */}
            <div className="lg:col-span-5 p-8 flex flex-col justify-center space-y-6 bg-slate-950/40">
              <div className="space-y-4">
                <div className="inline-flex items-center bg-orange-500/10 border border-orange-500/30 px-3 py-1 rounded-full"><Zap className="w-3.5 h-3.5 text-[#FF6B00]" /><span className="text-[10px] font-black uppercase tracking-widest text-[#FF6B00] ml-1">New Release</span></div>
                <h2 className="text-3xl font-black font-sora text-white leading-tight">Download the <br/><span className="text-[#FF6B00]">A2Z Travel App</span> Today</h2>
                <p className="text-slate-400 text-xs leading-relaxed">Book premium seats, track your luxury coach route parameters live via GPS coordinates, and manage all corporate data arrays straight from your smartphone interface flawlessly.</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-3 px-4 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[8px] text-slate-500 block font-bold uppercase tracking-wider">FIRST VEHICLE APP RESERVATION</span>
                  <span className="text-xs font-black font-sora text-white">WELCOMEA2Z</span>
                </div>
                <span className="text-[#FF6B00] font-black text-xs uppercase">→ FLAT 25% OFF</span>
              </div>

              <div className="w-full">
                <div className="flex items-stretch h-11 w-full bg-slate-900 border border-slate-800 rounded-xl overflow-hidden focus-within:border-[#FF6B00] transition-all">
                  <div className="flex items-center gap-1 px-3 bg-slate-800 text-xs font-bold text-slate-400 select-none pointer-events-none border-r border-slate-900"><span>IN</span><span>+91</span></div>
                  <input type="tel" maxLength={10} value={appMobileNumber} onChange={(e) => setAppMobileNumber(e.target.value.replace(/\D/g, ''))} className="flex-1 px-3 text-xs font-semibold outline-none text-white placeholder-slate-600 bg-transparent" placeholder="Enter Mobile number" />
                  <button type="button" onClick={() => { if(appMobileNumber.length === 10) { alert(`App connection data key dispatched to +91 ${appMobileNumber}`); setAppMobileNumber(''); } else { alert('Please supply a valid 10-digit package format line string.'); } }} className="bg-[#FF6B00] hover:bg-orange-600 text-white font-black px-4 text-xs uppercase tracking-wider transition-colors shrink-0">Get Link</button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a href="#play" className="bg-slate-900 border border-slate-800 p-1.5 px-3 rounded-xl flex items-center gap-2 transition-colors w-32 h-[38px]">
                  <Smartphone className="w-3.5 h-3.5 text-orange-400 shrink-0 pointer-events-none" />
                  <div className="flex flex-col justify-center leading-none text-[8px] font-bold text-slate-500"><span>GET IT ON</span><span className="text-[10px] font-black text-white tracking-wide mt-0.5">Google Play</span></div>
                </a>
                <a href="#store" className="bg-slate-900 border border-slate-800 p-1.5 px-3 rounded-xl flex items-center gap-2 transition-colors w-32 h-[38px]">
                  <Smartphone className="w-3.5 h-3.5 text-amber-400 shrink-0 pointer-events-none" />
                  <div className="flex flex-col justify-center leading-none text-[8px] font-bold text-slate-500"><span>DOWNLOAD ON</span><span className="text-[10px] font-black text-white tracking-wide mt-0.5">App Store</span></div>
                </a>
              </div>
            </div>

            {/* RIGHT PANEL WING: Value Grid Layout Metrics */}
            <div className="lg:col-span-3 p-6 flex flex-col justify-between space-y-4 bg-slate-950/20">
              <div className="space-y-2.5">
                {[
                  { t: "Live GPS Tracking", d: "Real-time location coordinates." },
                  { t: "24/7 Support Desk", d: "Emergency hotline operations." },
                  { t: "Secure Payments Gate", d: "Bank-grade encrypted runs." },
                  { t: "Instant Booking Engine", d: "Lock choice choices inside clicks." },
                  { t: "Safe & Verified Fleet", d: "Rigorous engine diagnostic checks." },
                  { t: "Loyalty Club Rewards", d: "Vouchers computed over point gains." }
                ].map((item, idx) => (
                  <div key={idx} className="p-2.5 px-4 bg-slate-900/50 border border-slate-800/60 rounded-xl flex flex-col justify-center">
                    <h4 className="font-bold text-xs text-white font-sora">{item.t}</h4>
                    <p className="text-slate-500 text-[10px] mt-0.5 leading-none">{item.d}</p>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 bg-white rounded-lg text-slate-950 flex items-center justify-center shrink-0"><QrCode className="w-6 h-6 stroke-[1.5]" /></div>
                  <div className="leading-tight"><span className="text-[8px] font-black text-orange-400 uppercase tracking-widest block">Scan to Download</span><span className="text-[10px] font-bold text-slate-300">iOS & Android Apps</span></div>
                </div>
                <div className="text-right leading-none shrink-0"><span className="text-sm font-black text-white font-sora block">4.8 / 5</span><span className="text-[8px] text-slate-500 font-bold uppercase block mt-0.5">50K+ Users</span></div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* COMPACT SCROLL-DRIVEN PARALLAX DETAILED MULTI-AXLE BUS ANIMATION TRACK */}
      <div 
        ref={animationSectionRef}
        className="w-full bg-slate-950 py-2 relative overflow-hidden shrink-0 border-t border-b border-slate-900 shadow-inner h-24 flex items-center"
      >
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none"><div className="w-full h-full bg-[linear-gradient(to_right,#fff_1px,transparent_1px)] [background-size:32px_100%]"></div></div>
        <div className="absolute inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-slate-800 to-transparent top-1/2 -translate-y-1/2 opacity-60"></div>
        <div className="absolute inset-x-0 h-0.5 border-t border-dashed border-orange-500/20 top-1/2 -translate-y-1/2 pointer-events-none animate-none"></div>

        <div 
          style={{ 
            transform: `translateX(${115 - (scrollProgress * 145)}%)`,
            transition: 'transform 75ms cubic-bezier(0.1, 0.8, 0.25, 1)' 
          }}
          className="absolute h-16 w-[360px] flex items-center pointer-events-none z-30 filter drop-shadow-[0_12px_10px_rgba(0,0,0,0.7)]"
        >
          <div className="relative bg-gradient-to-b from-[#a3c3d1] via-[#8bb0c2] to-[#729db3] rounded-r-2xl rounded-l-md border-b-[3px] border-r border-slate-400/30 w-full h-12 flex flex-col justify-between p-1">
            <div className="absolute top-[-4px] left-[35%] w-[40%] h-[5px] bg-[#7aa2b6] rounded-t-sm border-t border-white/20"></div>
            <div className="absolute left-[-6px] top-1 w-3 h-4 border-l-2 border-t-2 border-slate-800 rounded-tl-md opacity-90"><div className="w-1.5 h-2.5 bg-slate-900 rounded-sm mt-1 ml-[-2px]"></div></div>
            <div className="space-y-0.5 w-full">
              <div className="grid grid-cols-8 gap-0.5 h-3.5 bg-slate-950 rounded-tr-xl rounded-tl-sm p-0.5 opacity-95">
                <div className="bg-gradient-to-br from-sky-500/20 via-slate-900 to-slate-950 rounded-l-xs col-span-1"></div>
                {[...Array(7)].map((_, idx) => <div key={idx} className="bg-gradient-to-b from-slate-900 to-slate-950 col-span-1 border-r border-white/5" />)}
              </div>
              <div className="grid grid-cols-12 gap-0.5 h-3.5 bg-slate-950 rounded-br-sm rounded-bl-sm p-0.5 opacity-95">
                <div className="bg-gradient-to-br from-sky-400/30 via-slate-900 to-slate-950 rounded-l-xs col-span-2" />
                {[...Array(9)].map((_, idx) => <div key={idx} className="bg-gradient-to-b from-slate-900 to-slate-950 col-span-1 border-r border-white/5" />)}
                <div className="bg-gradient-to-b from-slate-950 to-black col-span-1"></div>
              </div>
            </div>
            <div className="w-full flex items-center justify-between px-3 mb-0.5"><span className="font-sora font-black text-[9px] tracking-wider text-slate-900 leading-none">A2Z COCH RUNS</span><span className="text-[5px] text-slate-100 font-extrabold tracking-tight uppercase opacity-60">Multi-Axle Premium Coach</span></div>
            <div className="absolute w-5 h-5 bg-slate-950 rounded-full border border-slate-900 bottom-[-7px] left-9 shadow-md flex items-center justify-center ring-1 ring-slate-900/40 z-40"><div className="w-3 h-3 bg-gradient-to-br from-slate-300 via-slate-100 to-slate-400 rounded-full" /></div>
            <div className="absolute w-5 h-5 bg-slate-950 rounded-full border border-slate-900 bottom-[-7px] right-[58px] shadow-md flex items-center justify-center ring-1 ring-slate-900/40 z-40"><div className="w-3 h-3 bg-gradient-to-br from-slate-300 via-slate-100 to-slate-400 rounded-full" /></div>
            <div className="absolute w-5 h-5 bg-slate-950 rounded-full border border-slate-900 bottom-[-7px] right-9 shadow-md flex items-center justify-center ring-1 ring-slate-900/40 z-40"><div className="w-3 h-3 bg-gradient-to-br from-slate-300 via-slate-100 to-slate-400 rounded-full" /></div>
          </div>
        </div>
      </div>

      {/* SECTION 7: Why Choose Us Feature Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16 border-t border-orange-100 w-full">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-black font-sora text-slate-900 tracking-tight">Why Choose Us</h2>
          <p className="text-slate-500 text-sm mt-2 font-dmSans">Your trusted travel partner since 1999</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full font-dmSans">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col items-center text-center shadow-sm w-full min-w-0 transition-all duration-300 hover:shadow-[0_10px_25px_-5px_rgba(255,107,0,0.25)] hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500 mb-5 shrink-0"><Trophy className="w-6 h-6 text-amber-500" /></div>
            <h3 className="text-base font-bold text-slate-900 mb-2 whitespace-normal">25+ Years Experience</h3>
            <p className="text-slate-500 text-xs leading-relaxed">Over 25 years of trusted travel services across Maharashtra and beyond.</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col items-center text-center shadow-sm w-full min-w-0 transition-all duration-300 hover:shadow-[0_10px_25px_-5px_rgba(255,107,0,0.25)] hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500 mb-5 shrink-0"><Bus className="w-6 h-6 text-blue-500" /></div>
            <h3 className="text-base font-bold text-slate-900 mb-2 whitespace-normal">Large Fleet 5–50 Seater</h3>
            <p className="text-slate-500 text-xs leading-relaxed">Choose from 5-seater cars to 50-seater luxury coaches for every group size.</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col items-center text-center shadow-sm w-full min-w-0 transition-all duration-300 hover:shadow-[0_10px_25px_-5px_rgba(255,107,0,0.25)] hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center text-pink-500 mb-5 shrink-0"><PhoneCall className="w-6 h-6 text-pink-500" /></div>
            <h3 className="text-base font-bold text-slate-900 mb-2 whitespace-normal">24/7 Support</h3>
            <p className="text-slate-500 text-xs leading-relaxed">Round-the-clock customer support for all your travel needs and emergencies.</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col items-center text-center shadow-sm w-full min-w-0 transition-all duration-300 hover:shadow-[0_10px_25px_-5px_rgba(255,107,0,0.25)] hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-red-500 mb-5 shrink-0"><MapPin className="w-6 h-6 text-red-500" /></div>
            <h3 className="text-base font-bold text-slate-900 mb-2 whitespace-normal">Maharashtra Wide Service</h3>
            <p className="text-slate-500 text-xs leading-relaxed">Covering all major pilgrimage, tourist, and corporate routes across Maharashtra.</p>
          </div>
        </div>
      </div>

      {/* SECTION 8: WHAT OUR CUSTOMERS SAY */}
      <div className="w-full bg-[#0c1322] py-20 text-white border-t border-slate-900 font-dmSans shrink-0">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-3xl md:text-4xl font-black font-sora tracking-tight text-white">What Our Customers Say</h2>
            <p className="text-slate-400 text-xs md:text-sm">Real experiences from our happy travellers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-slate-800">
            {[
              { name: "Ramesh Patil", loc: "Thane East", review: "Excellent service! The Shirdi trip was perfectly organized. Bus was clean, driver was punctual, and the entire experience was divine. Highly recommend A2Z Tours!" },
              { name: "Sunita Sharma", loc: "Kalyan", review: "We've been booking with A2Z for 5 years for our corporate outings. Always reliable, professional, and the fleet is very well maintained. Our go-to travel partner!" },
              { name: "Vikas Kulkarni", loc: "Dombivli", review: "Ashtavinayak Yatra was a lifetime experience. All logistics were seamless, hotels and meals were great quality. Vikas bhai personally ensured everything was perfect." }
            ].map((cust, cIdx) => (
              <div key={cIdx} className="bg-white rounded-2xl p-6 flex flex-col justify-between items-center text-center shadow-xl border border-slate-800/20 w-full min-w-0">
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, s) => <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-xs md:text-sm font-medium text-slate-600 leading-relaxed italic">"{cust.review}"</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 w-full">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">{cust.name}</h4>
                  <span className="text-[10px] text-slate-400 font-bold tracking-wide mt-0.5 inline-flex items-center gap-1"><MapPin className="w-3 h-3 text-orange-500" /> {cust.loc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
    
  );
}