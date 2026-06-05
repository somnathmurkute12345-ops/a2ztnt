import { LanguageProvider } from '../context/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AiAssistant from '@/components/AiAssistant'; 
import '../styles/globals.css';

export const metadata = {
  title: 'A2Z Tours N Travels - Thane',
  description: 'Premium Bus Charter, Pilgrimage Tours, and Corporate Rental Services in Thane, Maharashtra.',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1', // Forces mobile browsers to respect scaling
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Sora:wght@400;600;700;800&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased">
        <LanguageProvider>
          {/* Global Navigation Bar */}
          <Navbar /> 
          
          {/* Active Viewport Page Core */}
          <div className="flex-1">
            {children}
          </div>
          
          {/* Global Footer System */}
          <Footer />

          {/* Floating AI Assistant - Global persistent portal asset */}
          <AiAssistant />
        </LanguageProvider>
      </body>
    </html>
  );
}