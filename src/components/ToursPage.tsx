import React, { useState } from 'react';
import { Search, MapPin, Compass, ArrowRight, ShieldAlert, Star } from 'lucide-react';
import { Tour } from '../types';

interface ToursPageProps {
  tours: Tour[];
  onViewDetails: (tour: Tour) => void;
  onBookNow: (tourId: string) => void;
  initialSearchQuery?: string;
}

export default function ToursPage({ tours, onViewDetails, onBookNow, initialSearchQuery = '' }: ToursPageProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Experiences' },
    { id: 'nature', label: 'Nature & Meadows' },
    { id: 'heritage', label: 'Forts & Heritage' },
    { id: 'beach', label: 'Sun & Beaches' },
    { id: 'adventure', label: 'Mountain Adventure' },
  ];

  const filteredTours = tours.filter((tour) => {
    const matchesSearch = 
      tour.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || tour.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <p className="text-xs font-extrabold tracking-widest text-emerald-600 font-mono uppercase">
          ✈ DISCOVER TOURS
        </p>
        <h1 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-900 tracking-tight">
          Handcrafted Tour Programmes
        </h1>
        <p className="text-slate-500 text-base sm:text-lg">
          Explore India’s most iconic regions. Every tour is curated with private AC vehicles, highly-rated accommodations, and handpicked local sightseeing guides.
        </p>
      </div>

      {/* Filter and Search Bar Row */}
      <div className="bg-slate-50 border border-slate-200 p-4 sm:p-6 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Categories Pills */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-100'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:max-w-xs shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search destination, name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
          />
        </div>
      </div>

      {/* Grid of Results */}
      {filteredTours.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTours.map((tour) => (
            <div 
              key={tour.id} 
              className="bg-white rounded-3xl border border-slate-200/60 overflow-hidden shadow-xs hover:shadow-2xl hover:-translate-y-2 hover:border-emerald-500/20 transition-all duration-300 flex flex-col group"
            >
              {/* Card Image */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-100">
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

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-emerald-600 font-bold uppercase tracking-wider flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    {tour.destination}
                  </p>
                  <h3 
                    onClick={() => onViewDetails(tour)}
                    className="text-lg font-bold text-slate-900 leading-snug hover:text-emerald-700 transition-colors cursor-pointer"
                  >
                    {tour.title}
                  </h3>
                </div>

                <p className="text-slate-500 text-sm line-clamp-2">
                  {tour.description}
                </p>

                {/* Highlights preview */}
                <div className="space-y-1.5 pt-1">
                  {tour.highlights.slice(0, 2).map((hl, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-600"></div>
                      <span className="truncate">{hl}</span>
                    </div>
                  ))}
                </div>

                {/* Pricing / Booking button footer */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Estimated Rate</p>
                    <p className="text-xl font-extrabold text-slate-900">
                      ₹{tour.price.toLocaleString('en-IN')}<span className="text-xs text-slate-500 font-medium">/ person</span>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => onViewDetails(tour)}
                      className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors"
                    >
                      Details
                    </button>
                    <button 
                      onClick={() => onBookNow(tour.id)}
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
      ) : (
        <div className="bg-slate-50 border border-dashed rounded-3xl p-12 text-center max-w-md mx-auto space-y-4">
          <ShieldAlert className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900">No matching programmes</h3>
          <p className="text-slate-500 text-sm">
            We couldn't find any packages matching "{searchQuery}". Try searching for popular regions like "Kashmir", "Kerala", "Rajasthan", or "Goa".
          </p>
          <button 
            onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
            className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-lg hover:bg-slate-800 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
