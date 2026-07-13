import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users, Star, ArrowRight, ShieldCheck, HelpCircle, MessageSquare, Hotel as HotelIcon, Compass } from 'lucide-react';
import { Tour, Hotel } from '../types';
import { TESTIMONIALS_DATA } from '../data';

interface HomeDashboardProps {
  tours: Tour[];
  hotels: Hotel[];
  onViewTourDetails: (tour: Tour) => void;
  onViewHotelDetails: (hotel: Hotel) => void;
  onQuickBook: (itemType: 'tour' | 'hotel', itemId: string) => void;
  setActiveTab: (tab: 'home' | 'tours' | 'hotels' | 'booking' | 'admin') => void;
  setSearchQuery: (query: { destination: string; type: 'all' | 'tour' | 'hotel' }) => void;
}

export default function HomeDashboard({
  tours,
  hotels,
  onViewTourDetails,
  onViewHotelDetails,
  onQuickBook,
  setActiveTab,
  setSearchQuery,
}: HomeDashboardProps) {
  const [destFilter, setDestFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'tour' | 'hotel'>('all');
  const [currentBg, setCurrentBg] = useState(0);

  const heroBackgrounds = [
    {
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80",
      title: "Vibrant Goa Beaches",
    },
    {
      url: "https://images.unsplash.com/photo-1566228015668-4c45dbc4e2f5?auto=format&fit=crop&w=1920&q=80",
      title: "Paradise Kashmir Valley",
    },
    {
      url: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1920&q=80",
      title: "Tranquil Kerala Backwaters",
    },
    {
      url: "https://images.unsplash.com/photo-1524226418821-4038a6f1404c?auto=format&fit=crop&w=1920&q=80",
      title: "Royal Rajasthan Palaces",
    },
    {
      url: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1920&q=80",
      title: "Mystic Ladakh Mountains",
    },
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % heroBackgrounds.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery({ destination: destFilter, type: typeFilter });
    if (typeFilter === 'tour') {
      setActiveTab('tours');
    } else if (typeFilter === 'hotel') {
      setActiveTab('hotels');
    } else {
      // Default to tours and set general query
      setActiveTab('tours');
    }
  };

  // Limit featured tours to 3 and hotels to 3 for the homepage
  const featuredTours = tours.slice(0, 3);
  const featuredHotels = hotels.slice(0, 3);

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. HERO SECTION WITH SEARCH WIDGET */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex items-center bg-slate-900 overflow-hidden">
        {/* Background Image Slider */}
        <div className="absolute inset-0 z-0">
          {heroBackgrounds.map((bg, idx) => (
            <img 
              key={bg.url}
              src={bg.url} 
              alt={bg.title} 
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                idx === currentBg ? 'opacity-35 z-10' : 'opacity-0 z-0'
              }`}
              referrerPolicy="no-referrer"
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent z-20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-white">
          <div className="max-w-3xl space-y-6">
            <span className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs uppercase tracking-widest font-bold rounded-full">
              ★ Personalized Tour Operator & Hotel Bookings
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-extrabold tracking-tight leading-tight">
              Crafting Memorable Journeys Across <span className="text-emerald-400">Incredible India</span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
              From the tranquil houseboats of Kashmir & Kerala to the magnificent desert forts of Rajasthan. We handle custom tour operations, premium hotel stays, and transport logistics.
            </p>

            {/* Quick Feature Pills */}
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-slate-300">
              <span className="flex items-center gap-1.5 bg-slate-800/80 border border-slate-700 px-3.5 py-1.5 rounded-full">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Vetted 4-Star & Heritage Properties
              </span>
              <span className="flex items-center gap-1.5 bg-slate-800/80 border border-slate-700 px-3.5 py-1.5 rounded-full">
                <MessageSquare className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
                Direct 24/7 WhatsApp Operator Desk
              </span>
            </div>
          </div>

          {/* Search Box Widget */}
          <div className="mt-12 bg-white text-slate-900 p-6 rounded-2xl shadow-2xl border border-slate-100 max-w-5xl">
            <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  Where to go?
                </label>
                <select
                  value={destFilter}
                  onChange={(e) => setDestFilter(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-emerald-500 focus:bg-white transition-colors"
                >
                  <option value="">All Destinations in India</option>
                  <option value="kashmir">Kashmir (Dal Lake, Gulmarg)</option>
                  <option value="kerala">Kerala (Munnar, Alleppey)</option>
                  <option value="rajasthan">Rajasthan (Jaipur, Udaipur)</option>
                  <option value="goa">Goa Beaches</option>
                  <option value="ladakh">Ladakh Mountains</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-emerald-600" />
                  Booking Type
                </label>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value as 'all' | 'tour' | 'hotel')}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-emerald-500 focus:bg-white transition-colors"
                >
                  <option value="all">Tours & Stays</option>
                  <option value="tour">Tour Programmes Only</option>
                  <option value="hotel">Hotels & Resorts Only</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 text-white font-bold px-6 py-3.5 rounded-xl hover:bg-emerald-700 transition-all flex justify-center items-center gap-2 shadow-md shadow-emerald-200"
              >
                <Search className="w-5 h-5" />
                <span>Explore Options</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 2. WHY US / SERVICES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <p className="text-xs font-extrabold tracking-widest text-emerald-600 font-mono uppercase">
            👑 Premium Services
          </p>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold text-slate-900 tracking-tight">
            Comprehensive Solutions For Every Traveler
          </h2>
          <p className="text-slate-500 text-base">
            We are more than a booking button. We manage end-to-end logistics with absolute attention to detail.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {/* Bento Card 1 */}
          <div className="bg-emerald-50/50 border border-emerald-100 p-8 rounded-2xl flex flex-col gap-4 hover:shadow-lg transition-all group">
            <div className="p-3 bg-emerald-600 text-white w-fit rounded-xl group-hover:scale-110 transition-transform">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Customized Tour Programmes</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              We compile rich itineraries spanning sightseeing, private transports, scenic activities, and delicious local cuisines across Kashmir, Kerala, Ladakh, and Rajasthan.
            </p>
            <button 
              onClick={() => setActiveTab('tours')}
              className="mt-auto text-emerald-700 text-sm font-semibold flex items-center gap-1 hover:underline"
            >
              <span>View Packages</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Bento Card 2 */}
          <div className="bg-slate-50 border border-slate-100 p-8 rounded-2xl flex flex-col gap-4 hover:shadow-lg transition-all group">
            <div className="p-3 bg-blue-600 text-white w-fit rounded-xl group-hover:scale-110 transition-transform">
              <HotelIcon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Handpicked Hotels & Rates</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Skip standard reviews. We stay in every room we list, verifying linens, staff behavior, breakfast quality, and secure parking. Get premium rates and custom rooms.
            </p>
            <button 
              onClick={() => setActiveTab('hotels')}
              className="mt-auto text-blue-700 text-sm font-semibold flex items-center gap-1 hover:underline"
            >
              <span>Explore Hotels</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Bento Card 3 */}
          <div className="bg-teal-50/50 border border-teal-100 p-8 rounded-2xl flex flex-col gap-4 hover:shadow-lg transition-all group">
            <div className="p-3 bg-teal-600 text-white w-fit rounded-xl group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6 fill-white/20" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Instant WhatsApp Integration</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              No endless automated tickets. Tap to instantly connect with real human tour operator managers on WhatsApp. We adjust packages on-the-fly and share hotel vouchers.
            </p>
            <a 
              href="https://wa.me/917363941104"
              target="_blank"
              rel="noreferrer"
              className="mt-auto text-teal-700 text-sm font-semibold flex items-center gap-1 hover:underline"
            >
              <span>Direct WhatsApp Desk</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. IMMERSIVE DESTINATIONS GALLERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <p className="text-xs font-extrabold tracking-widest text-emerald-600 font-mono uppercase">
            📸 PHOTO EXPLORER
          </p>
          <h2 className="text-3xl font-sans font-extrabold text-slate-900 tracking-tight">
            Explore India’s Most Captivating Regions
          </h2>
          <p className="text-slate-500 text-sm">
            Click on any breathtaking destination to instantly filter and browse our vetted private tours and luxury accommodations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Destination 1: Kashmir */}
          <div 
            onClick={() => {
              setSearchQuery({ destination: 'kashmir', type: 'all' });
              setActiveTab('tours');
            }}
            className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300"
          >
            <img 
              src="https://images.unsplash.com/photo-1566228015668-4c45dbc4e2f5?auto=format&fit=crop&w=800&q=80" 
              alt="Kashmir Houseboats" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white space-y-1">
              <span className="px-2.5 py-0.5 bg-emerald-500 text-white text-[9px] font-bold font-mono uppercase rounded-full tracking-wider">
                Paradise on Earth
              </span>
              <h3 className="text-xl font-extrabold tracking-tight font-sans">Kashmir Valley</h3>
              <p className="text-xs text-slate-200">Shikaras, Houseboats & Snow Peaks</p>
            </div>
          </div>

          {/* Destination 2: Kerala */}
          <div 
            onClick={() => {
              setSearchQuery({ destination: 'kerala', type: 'all' });
              setActiveTab('tours');
            }}
            className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300"
          >
            <img 
              src="https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80" 
              alt="Kerala Backwaters" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white space-y-1">
              <span className="px-2.5 py-0.5 bg-emerald-500 text-white text-[9px] font-bold font-mono uppercase rounded-full tracking-wider">
                God's Own Country
              </span>
              <h3 className="text-xl font-extrabold tracking-tight font-sans">Kerala Backwaters</h3>
              <p className="text-xs text-slate-200">Coconut Canals, Ayurvedic Spas & Tea Estates</p>
            </div>
          </div>

          {/* Destination 3: Rajasthan */}
          <div 
            onClick={() => {
              setSearchQuery({ destination: 'rajasthan', type: 'all' });
              setActiveTab('tours');
            }}
            className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300"
          >
            <img 
              src="https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80" 
              alt="Rajasthan Forts" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white space-y-1">
              <span className="px-2.5 py-0.5 bg-emerald-500 text-white text-[9px] font-bold font-mono uppercase rounded-full tracking-wider">
                Land of Kings
              </span>
              <h3 className="text-xl font-extrabold tracking-tight font-sans">Royal Rajasthan</h3>
              <p className="text-xs text-slate-200">Forts, Palaces & Desert Dune Camps</p>
            </div>
          </div>

          {/* Destination 4: Goa */}
          <div 
            onClick={() => {
              setSearchQuery({ destination: 'goa', type: 'all' });
              setActiveTab('tours');
            }}
            className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300"
          >
            <img 
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80" 
              alt="Goa Beach" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white space-y-1">
              <span className="px-2.5 py-0.5 bg-emerald-500 text-white text-[9px] font-bold font-mono uppercase rounded-full tracking-wider">
                Sun, Sand & Surf
              </span>
              <h3 className="text-xl font-extrabold tracking-tight font-sans">Vibrant Goa</h3>
              <p className="text-xs text-slate-200">Watersports, Heritage Churches & Cruises</p>
            </div>
          </div>

          {/* Destination 5: Ladakh */}
          <div 
            onClick={() => {
              setSearchQuery({ destination: 'ladakh', type: 'all' });
              setActiveTab('tours');
            }}
            className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300"
          >
            <img 
              src="https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80" 
              alt="Ladakh Mountains" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white space-y-1">
              <span className="px-2.5 py-0.5 bg-emerald-500 text-white text-[9px] font-bold font-mono uppercase rounded-full tracking-wider">
                High Mountain Escapes
              </span>
              <h3 className="text-xl font-extrabold tracking-tight font-sans">Mystic Ladakh</h3>
              <p className="text-xs text-slate-200">Turquoise Salt Lakes & Camel Dunes</p>
            </div>
          </div>

          {/* Destination 6: Manali & Himachal */}
          <div 
            onClick={() => {
              setSearchQuery({ destination: 'manali', type: 'all' });
              setActiveTab('hotels');
            }}
            className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300"
          >
            <img 
              src="https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80" 
              alt="Himachal Alpine Peaks" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white space-y-1">
              <span className="px-2.5 py-0.5 bg-emerald-500 text-white text-[9px] font-bold font-mono uppercase rounded-full tracking-wider">
                Cozy Winter Chalets
              </span>
              <h3 className="text-xl font-extrabold tracking-tight font-sans">Himachal Peaks</h3>
              <p className="text-xs text-slate-200">Rustic Log Fires & Panoramic Glass Balconies</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED TOUR PACKAGES SECTION */}
      <section className="bg-slate-50 py-16 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12">
            <div>
              <p className="text-xs font-extrabold tracking-widest text-emerald-600 font-mono uppercase">
                ✈ FEATURED TOUR PROGRAMMES
              </p>
              <h2 className="text-3xl font-sans font-extrabold text-slate-900 tracking-tight mt-2">
                Unmissable Holiday Escapes
              </h2>
            </div>
            <button
              onClick={() => setActiveTab('tours')}
              className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold shadow-xs hover:border-slate-300 hover:text-slate-900 transition-colors flex items-center gap-1.5"
            >
              <span>View All Packages</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTours.map((tour) => (
              <div 
                key={tour.id} 
                className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xs hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-200">
                  <img 
                    src={tour.image} 
                    alt={tour.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-80"></div>
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] font-extrabold text-slate-800 shadow-md uppercase font-mono tracking-wider">
                    {tour.duration}
                  </div>
                  <div className="absolute top-4 right-4 bg-emerald-600/90 backdrop-blur-xs text-white px-3 py-1 rounded-full text-[11px] font-extrabold shadow-md font-mono uppercase tracking-wider flex items-center gap-0.5">
                    ★ {tour.rating}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1 space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-mono text-emerald-600 font-bold uppercase tracking-wider flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      {tour.destination.split(' ')[0]}
                    </p>
                    <h3 className="text-lg font-bold text-slate-900 leading-snug hover:text-emerald-700 transition-colors cursor-pointer" onClick={() => onViewTourDetails(tour)}>
                      {tour.title}
                    </h3>
                  </div>

                  <p className="text-slate-500 text-sm line-clamp-2">
                    {tour.description}
                  </p>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Starting Rate</p>
                      <p className="text-xl font-extrabold text-slate-900">
                        ₹{tour.price.toLocaleString('en-IN')}<span className="text-xs text-slate-500 font-medium">/ person</span>
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => onViewTourDetails(tour)}
                        className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors"
                      >
                        Details
                      </button>
                      <button 
                        onClick={() => onQuickBook('tour', tour.id)}
                        className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED HOTELS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12">
          <div>
            <p className="text-xs font-extrabold tracking-widest text-emerald-600 font-mono uppercase">
              🏨 VERIFIED STAYS & HOTELS
            </p>
            <h2 className="text-3xl font-sans font-extrabold text-slate-900 tracking-tight mt-2">
              Premium Hotels & Heritage Resorts
            </h2>
          </div>
          <button
            onClick={() => setActiveTab('hotels')}
            className="px-5 py-2.5 bg-slate-50 border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-100 transition-colors flex items-center gap-1.5"
          >
            <span>View All Hotels</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredHotels.map((hotel) => (
            <div 
              key={hotel.id} 
              className="bg-white rounded-3xl border border-slate-200/60 overflow-hidden shadow-xs hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col group"
            >
              <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-100">
                <img 
                  src={hotel.image} 
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-80"></div>
                <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1.5 rounded-full text-[11px] font-extrabold shadow-md flex items-center gap-1 font-mono uppercase tracking-wider">
                  <Star className="w-3.5 h-3.5 fill-white" />
                  {hotel.rating}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1 space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    {hotel.location}
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug hover:text-emerald-700 transition-colors cursor-pointer" onClick={() => onViewHotelDetails(hotel)}>
                    {hotel.name}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {hotel.amenities.slice(0, 3).map((amenity, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2.5 py-1 rounded-md">
                      {amenity}
                    </span>
                  ))}
                  {hotel.amenities.length > 3 && (
                    <span className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-1 rounded-md">
                      +{hotel.amenities.length - 3} more
                    </span>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Per Night Rate</p>
                    <p className="text-xl font-extrabold text-slate-900">
                      ₹{hotel.pricePerNight.toLocaleString('en-IN')}<span className="text-xs text-slate-500 font-medium">/ night</span>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => onViewHotelDetails(hotel)}
                      className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors"
                    >
                      Details
                    </button>
                    <button 
                      onClick={() => onQuickBook('hotel', hotel.id)}
                      className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors"
                    >
                      Book Room
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CUSTOM ITINERARY CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-slate-900 text-white p-8 sm:p-12 lg:p-16 rounded-3xl overflow-hidden border border-slate-800 shadow-xl">
          <div className="absolute inset-0 opacity-15">
            <img 
              src="https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80" 
              alt="Mountain panorama" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 max-w-3xl space-y-6">
            <p className="text-emerald-400 font-mono text-xs font-extrabold uppercase tracking-widest">
              ✈ 100% Tailor-Made Trips
            </p>
            <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight">
              Don’t see your dream programme? We build custom itineraries.
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Tell us your budget, preferred dates, and ideal locations (anywhere in India!). Our operator desk will compile a bespoke travel proposal with custom hotel recommendations in less than 4 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={() => setActiveTab('booking')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-7 py-3.5 rounded-xl text-sm shadow-md shadow-emerald-950/20 transition-colors"
              >
                Submit Custom Request
              </button>
              <a 
                href="https://wa.me/917363941104?text=Hi%20Travel%20Time!%20I'd%20like%20to%20co-create%20a%20customized%20tour%20package%20in%20India%20with%20you."
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold px-7 py-3.5 rounded-xl text-sm flex justify-center items-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Plan on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-xs font-extrabold tracking-widest text-emerald-600 font-mono uppercase">
            ❤ CHERISHED MEMORIES
          </p>
          <h2 className="text-3xl font-sans font-extrabold text-slate-900 tracking-tight">
            Loved By Over 5,000+ Happy Guests
          </h2>
          <p className="text-slate-500 text-sm">
            Hear directly from families, groups, and couples who explored India with Travel Time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((t) => (
            <div 
              key={t.id} 
              className="bg-white border border-slate-200/80 p-6 rounded-2xl flex flex-col justify-between shadow-xs hover:border-slate-300 hover:shadow-md transition-all"
            >
              <div className="space-y-4">
                <div className="flex text-yellow-400 gap-0.5">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm italic leading-relaxed">
                  "{t.text}"
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-6 mt-6 border-t border-slate-100">
                <img 
                  src={t.avatar} 
                  alt={t.name} 
                  className="w-10 h-10 rounded-full object-cover border border-slate-200"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                  <p className="text-xs text-slate-500">{t.location} • {t.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
