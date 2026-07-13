import React, { useState } from 'react';
import { X, Check, Star, ShieldCheck, MapPin, Coffee, ArrowRight, BedDouble, Calendar } from 'lucide-react';
import { Hotel } from '../types';

interface HotelDetailsModalProps {
  hotel: Hotel | null;
  onClose: () => void;
  onBook: (hotelId: string, roomsCount: number, nightsCount: number) => void;
}

export default function HotelDetailsModal({ hotel, onClose, onBook }: HotelDetailsModalProps) {
  if (!hotel) return null;

  const [rooms, setRooms] = useState(1);
  const [nights, setNights] = useState(2);

  const basePrice = hotel.pricePerNight;
  const totalPrice = basePrice * rooms * nights;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-100 flex flex-col animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-64 sm:h-72 shrink-0 bg-slate-950">
          <img 
            src={hotel.image} 
            alt={hotel.name}
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
          
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Title Overlay */}
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
            <span className="px-3 py-1 bg-yellow-500 text-slate-950 font-mono text-xs font-extrabold rounded-md uppercase tracking-wider">
              ★ {hotel.rating} Recommended Stay
            </span>
            <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight">
              {hotel.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-1 font-semibold">
              <MapPin className="w-4 h-4 text-emerald-400" />
              {hotel.location}
            </p>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Info (Left) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900 border-b pb-2">About The Property</h3>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {hotel.description}
              </p>
            </div>

            {/* Premium Amenities Grid */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Premium Vetted Amenities</h3>
              <div className="grid grid-cols-2 gap-4">
                {hotel.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl">
                    <Coffee className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-xs sm:text-sm text-slate-700 font-semibold">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Standard Safety & Vetting Badges */}
            <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-xl flex gap-3.5 items-start">
              <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-emerald-900 text-sm">Vetted & Recommended Stay</h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-0.5">
                  This hotel is under Travel Time's exclusive operator partner program. It includes guaranteed air-conditioning, clean premium linens, 24/7 power backup, early check-in assistance, and complimentary high-speed breakfast.
                </p>
              </div>
            </div>
          </div>

          {/* Booking / Pricing Calculator widget (Right) */}
          <div className="lg:col-span-1">
            <div className="sticky top-0 bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-5">
              <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Standard Nightly Rate</p>
                  <p className="text-2xl font-extrabold text-slate-900">
                    ₹{basePrice.toLocaleString('en-IN')}
                    <span className="text-xs text-slate-500 font-medium"> / room</span>
                  </p>
                </div>
                <div className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded-md text-[11px] font-mono font-bold">
                  ★ {hotel.rating} ({hotel.reviewsCount} reviews)
                </div>
              </div>

              {/* Slider for Nights */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex justify-between">
                  <span>Number of Nights</span>
                  <span className="text-emerald-700 font-mono text-sm">{nights} Night{nights > 1 ? 's' : ''}</span>
                </label>
                <input 
                  type="range" 
                  min="1" 
                  max="14" 
                  value={nights} 
                  onChange={(e) => setNights(parseInt(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>1 night</span>
                  <span>14 nights max</span>
                </div>
              </div>

              {/* Slider for Rooms */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex justify-between">
                  <span>Number of Rooms</span>
                  <span className="text-emerald-700 font-mono text-sm">{rooms} Room{rooms > 1 ? 's' : ''}</span>
                </label>
                <input 
                  type="range" 
                  min="1" 
                  max="6" 
                  value={rooms} 
                  onChange={(e) => setRooms(parseInt(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>1 room</span>
                  <span>6 rooms max</span>
                </div>
              </div>

              {/* Pricing breakdown summary */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 text-xs font-medium">
                <div className="flex justify-between text-slate-500">
                  <span>Nightly Base Price</span>
                  <span>₹{basePrice.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Rooms Selected</span>
                  <span className="font-mono">x {rooms}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Nights Selected</span>
                  <span className="font-mono">x {nights}</span>
                </div>
                <div className="flex justify-between text-slate-500 pt-1 border-t border-dashed">
                  <span>Buffet Breakfast</span>
                  <span className="text-emerald-600 font-semibold">Complimentary Free</span>
                </div>
                <div className="pt-2 border-t flex justify-between items-center text-sm font-bold text-slate-900">
                  <span>Estimated Total</span>
                  <span className="text-base font-extrabold text-emerald-700 font-mono">₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Book Button */}
              <button 
                onClick={() => onBook(hotel.id, rooms, nights)}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-xl shadow-md shadow-emerald-200 text-center text-sm flex items-center justify-center gap-2 transition-all"
              >
                <span>Proceed to Booking Form</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] text-center text-slate-400 font-medium leading-normal">
                Instant confirmation reservation. Vouchers delivered to your email and WhatsApp upon approval.
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
