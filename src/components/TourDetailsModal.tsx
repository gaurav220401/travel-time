import React, { useState } from 'react';
import { X, Check, Clock, MapPin, Users, Calendar, ArrowRight, Star } from 'lucide-react';
import { Tour } from '../types';

interface TourDetailsModalProps {
  tour: Tour | null;
  onClose: () => void;
  onBook: (tourId: string, travelersCount: number) => void;
}

export default function TourDetailsModal({ tour, onClose, onBook }: TourDetailsModalProps) {
  if (!tour) return null;

  const [travelers, setTravelers] = useState(2);
  const basePrice = tour.price;
  const totalPrice = basePrice * travelers;

  // Render day-by-day itinerary with custom styling
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-100 flex flex-col animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner */}
        <div className="relative h-64 sm:h-72 shrink-0 bg-slate-950">
          <img 
            src={tour.image} 
            alt={tour.title}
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
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
            <span className="px-3 py-1 bg-emerald-600 text-white font-mono text-xs font-bold rounded-md uppercase tracking-wider">
              {tour.duration}
            </span>
            <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight">
              {tour.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-1 font-semibold">
              <MapPin className="w-4 h-4 text-emerald-400" />
              {tour.destination}
            </p>
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div className="overflow-y-auto p-6 sm:p-8 flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Info (Left Column - 2/3 width) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Tour Overview</h3>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {tour.description}
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-3 bg-emerald-50/40 border border-emerald-100/60 p-5 rounded-2xl">
              <h3 className="text-md font-bold text-emerald-800">Tour Highlights</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
                {tour.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Itinerary */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b pb-2">Day-by-Day Itinerary</h3>
              <div className="space-y-6 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                {tour.itinerary.map((item) => (
                  <div key={item.day} className="relative pl-10 flex gap-4">
                    {/* Number bubble */}
                    <div className="absolute left-0 top-0.5 w-7.5 h-7.5 rounded-full bg-emerald-600 border-2 border-white text-white font-mono text-xs font-extrabold flex items-center justify-center shadow-xs">
                      {item.day}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-900 text-sm">
                        Day {item.day}: {item.title}
                      </h4>
                      <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900 border-b pb-2">What's Included</h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                {tour.included.map((inc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Booking Widget Sidebar (Right Column - 1/3 width) */}
          <div className="lg:col-span-1">
            <div className="sticky top-0 bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Standard rate</p>
                  <p className="text-2xl font-extrabold text-slate-900">
                    ₹{basePrice.toLocaleString('en-IN')}
                    <span className="text-xs text-slate-500 font-medium"> / person</span>
                  </p>
                </div>
                <div className="bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-md text-xs font-mono font-bold flex items-center gap-1">
                  ★ {tour.rating}
                </div>
              </div>

              {/* Travelers Selection */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex justify-between">
                  <span>Number of Travelers</span>
                  <span className="text-emerald-700 font-mono text-sm">{travelers} Person{travelers > 1 ? 's' : ''}</span>
                </label>
                <input 
                  type="range" 
                  min="1" 
                  max="12" 
                  value={travelers} 
                  onChange={(e) => setTravelers(parseInt(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>1 traveler</span>
                  <span>12 max</span>
                </div>
              </div>

              {/* Dynamic Price Summary */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2.5 text-xs font-medium">
                <div className="flex justify-between text-slate-500">
                  <span>Base Package Rate</span>
                  <span className="font-mono">₹{basePrice.toLocaleString('en-IN')} x {travelers}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>GST & Service Charge</span>
                  <span className="font-mono text-emerald-600">Included (0% SGST)</span>
                </div>
                <div className="pt-2 border-t flex justify-between items-center text-sm font-bold text-slate-900">
                  <span>Estimated Total</span>
                  <span className="text-base font-extrabold text-emerald-700 font-mono">₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Book Button */}
              <button 
                onClick={() => onBook(tour.id, travelers)}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-xl shadow-md shadow-emerald-200 text-center text-sm flex items-center justify-center gap-2 transition-all"
              >
                <span>Proceed to Booking Form</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] text-center text-slate-400 font-medium">
                No credit card charged yet. Customize details and complete secure checkout in next step.
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
