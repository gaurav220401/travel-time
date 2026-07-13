import React from 'react';
import { Compass, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: 'home' | 'tours' | 'hotels' | 'booking') => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-600 rounded-lg text-white">
                <Compass className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-lg font-bold tracking-tight text-white leading-tight">
                  TRAVEL TIME
                </span>
                <span className="text-[10px] font-mono font-medium tracking-wider text-emerald-500">
                  HALDAR AI & IT PVT LTD
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Leading tour operator and premium hotel booking experts. Creating custom, hassle-free travel experiences across India’s most spectacular destinations.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-900/40 px-3 py-1.5 rounded-lg w-fit">
              <span>● ALWAYS OPEN FOR INQUIRIES</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">Discover</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => setActiveTab('home')}
                  className="hover:text-white hover:underline transition-all flex items-center gap-1 group"
                >
                  <ArrowRight className="w-3 h-3 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Home Dashboard</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('tours')}
                  className="hover:text-white hover:underline transition-all flex items-center gap-1 group"
                >
                  <ArrowRight className="w-3 h-3 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Kashmir, Kerala, Rajasthan Tours</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('hotels')}
                  className="hover:text-white hover:underline transition-all flex items-center gap-1 group"
                >
                  <ArrowRight className="w-3 h-3 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Premium Hotel Stays</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('booking')}
                  className="hover:text-white hover:underline transition-all flex items-center gap-1 group"
                >
                  <ArrowRight className="w-3 h-3 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>Enquiry & Booking Form</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">Contact Travel Time</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>12/A Park Street, Sector 3, Kolkata, West Bengal - 700016, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
                <span className="font-mono">+91 73639 41104</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                <span className="font-mono">booking@traveltime.co.in</span>
              </li>
            </ul>
          </div>

          {/* Trust badges */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider">Why Travel With Us</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Enjoy custom 1-on-1 itinerary planning, verified and personally vetted luxury properties, direct WhatsApp connection with organizers, and secure, transparent payments.
            </p>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-400">
              <div className="border border-slate-800 p-2 rounded-lg text-center bg-slate-950/40">
                <p className="font-bold text-white">100%</p>
                <p>Verified Hotels</p>
              </div>
              <div className="border border-slate-800 p-2 rounded-lg text-center bg-slate-950/40">
                <p className="font-bold text-white">24/7</p>
                <p>WhatsApp Help</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© {currentYear} HALDAR AI AND IT PRIVATE LIMITED. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-300">Terms of Service</a>
            <a href="#faqs" className="hover:text-slate-300">FAQs & Help</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
