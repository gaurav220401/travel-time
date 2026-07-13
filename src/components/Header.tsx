import React, { useState } from 'react';
import { Compass, Menu, X, Phone, MessageSquare } from 'lucide-react';

interface HeaderProps {
  activeTab: 'home' | 'tours' | 'hotels' | 'booking';
  setActiveTab: (tab: 'home' | 'tours' | 'hotels' | 'booking') => void;
  bookingCount: number;
}

export default function Header({ activeTab, setActiveTab, bookingCount }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'tours', label: 'Tour Packages' },
    { id: 'hotels', label: 'Hotels' },
    { id: 'booking', label: 'Book Now' },
  ] as const;

  const handleNavClick = (tab: 'home' | 'tours' | 'hotels' | 'booking') => {
    setActiveTab(tab);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="p-2.5 bg-emerald-600 rounded-xl text-white group-hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-100">
              <Compass className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <span className="font-sans text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors">
                TRAVEL TIME
              </span>
              <p className="text-[10px] font-mono tracking-widest text-emerald-600 font-semibold uppercase leading-tight">
                Tours & Bookings
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  activeTab === item.id
                    ? 'bg-emerald-50 text-emerald-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Contact Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="https://wa.me/917363941104?text=Hi%20Travel%20Time!%20I'd%20like%20to%20inquire%20about%20your%20tour%20packages%20and%20hotel%20bookings."
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-semibold shadow-md shadow-emerald-100 hover:bg-emerald-700 hover:shadow-lg transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>WhatsApp Support</span>
            </a>
            <div className="flex items-center gap-2 font-mono text-xs text-slate-500 border-l border-slate-200 pl-4">
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              <span>+91 73639 41104</span>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <a 
              href="https://wa.me/917363941104"
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100"
              title="Contact WhatsApp"
            >
              <MessageSquare className="w-5 h-5 fill-emerald-600" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-hidden"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-6 space-y-2 animate-fade-in">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                activeTab === item.id
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <div className="flex justify-between items-center">
                <span>{item.label}</span>
              </div>
            </button>
          ))}
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
            <a 
              href="https://wa.me/917363941104?text=Hi%20Travel%20Time!%20I'd%20like%20to%20inquire%20about%20your%20tour%20packages."
              target="_blank"
              rel="noreferrer"
              className="flex justify-center items-center gap-2 w-full py-3 bg-emerald-600 text-white rounded-xl text-sm font-semibold shadow-sm hover:bg-emerald-700 transition-colors"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp</span>
            </a>
            <div className="flex justify-center items-center gap-2 font-mono text-xs text-slate-500 py-1">
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              <span>Call: +91 73639 41104</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
