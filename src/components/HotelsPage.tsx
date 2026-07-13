import React, { useState } from 'react';
import { Search, MapPin, Star, ShieldAlert, BedDouble, ShieldCheck } from 'lucide-react';
import { Hotel } from '../types';

interface HotelsPageProps {
  hotels: Hotel[];
  onViewDetails: (hotel: Hotel) => void;
  onBookNow: (hotelId: string) => void;
  initialSearchQuery?: string;
}

export default function HotelsPage({ hotels, onViewDetails, onBookNow, initialSearchQuery = '' }: HotelsPageProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedLocation, setSelectedLocation] = useState<string>('all');

  const locations = [
    { id: 'all', label: 'All Stays' },
    { id: 'Rajasthan', label: 'Rajasthan' },
    { id: 'Kashmir', label: 'Kashmir' },
    { id: 'Goa', label: 'Goa' },
    { id: 'Kerala', label: 'Kerala' },
  ];

  const filteredHotels = hotels.filter((hotel) => {
    const matchesSearch = 
      hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hotel.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hotel.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLocation = selectedLocation === 'all' || hotel.location.toLowerCase().includes(selectedLocation.toLowerCase());

    return matchesSearch && matchesLocation;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <p className="text-xs font-extrabold tracking-widest text-emerald-600 font-mono uppercase">
          🏨 COZY STAYS
        </p>
        <h1 className="text-3xl sm:text-5xl font-sans font-extrabold text-slate-900 tracking-tight">
          Handpicked Hotels & Premium Resorts
        </h1>
        <p className="text-slate-500 text-base sm:text-lg">
          Vetted for absolute cleanliness, comfort, and safety. Stay in standard lake views, cozy mountain suites, or heritage rooms with Travel Time exclusive operator discount rates.
        </p>
      </div>

      {/* Filter and Search Bar Row */}
      <div className="bg-slate-50 border border-slate-200 p-4 sm:p-6 rounded-2xl flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Location Pills */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {locations.map((loc) => (
            <button
              key={loc.id}
              onClick={() => setSelectedLocation(loc.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                selectedLocation === loc.id
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-100'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {loc.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:max-w-xs shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search hotels, features..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
          />
        </div>
      </div>

      {/* Grid of Results */}
      {filteredHotels.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredHotels.map((hotel) => (
            <div 
              key={hotel.id} 
              className="bg-white rounded-3xl border border-slate-200/60 overflow-hidden shadow-xs hover:shadow-2xl hover:-translate-y-2 hover:border-emerald-500/20 transition-all duration-300 flex flex-col group"
            >
              {/* Card Image */}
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
                {hotel.roomsAvailable <= 6 && (
                  <div className="absolute bottom-4 left-4 bg-red-600 text-white px-3 py-1.5 rounded-full text-[9px] font-extrabold shadow-md font-mono uppercase tracking-widest">
                    Only {hotel.roomsAvailable} left!
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    {hotel.location}
                  </p>
                  <h3 
                    onClick={() => onViewDetails(hotel)}
                    className="text-lg font-bold text-slate-900 leading-snug hover:text-emerald-700 transition-colors cursor-pointer"
                  >
                    {hotel.name}
                  </h3>
                </div>

                <p className="text-slate-500 text-sm line-clamp-2">
                  {hotel.description}
                </p>

                {/* Amenities pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {hotel.amenities.slice(0, 3).map((amenity, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2.5 py-1 rounded-md">
                      {amenity}
                    </span>
                  ))}
                  {hotel.amenities.length > 3 && (
                    <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-1 rounded-md">
                      +{hotel.amenities.length - 3} more
                    </span>
                  )}
                </div>

                {/* Pricing / Booking button footer */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Rate per Night</p>
                    <p className="text-xl font-extrabold text-slate-900">
                      ₹{hotel.pricePerNight.toLocaleString('en-IN')}<span className="text-xs text-slate-500 font-medium">/ room</span>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => onViewDetails(hotel)}
                      className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors"
                    >
                      Details
                    </button>
                    <button 
                      onClick={() => onBookNow(hotel.id)}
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
      ) : (
        <div className="bg-slate-50 border border-dashed rounded-3xl p-12 text-center max-w-md mx-auto space-y-4">
          <ShieldAlert className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900">No matching hotel stays</h3>
          <p className="text-slate-500 text-sm">
            We couldn't find any hotels matching "{searchQuery}". Try selecting other regions or searching for "Resort", "Palace", or "Suite".
          </p>
          <button 
            onClick={() => { setSearchQuery(''); setSelectedLocation('all'); }}
            className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-lg hover:bg-slate-800 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
