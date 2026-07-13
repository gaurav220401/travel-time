import React, { useState, useEffect } from 'react';
import { Calendar, Users, Mail, Phone, User, FileText, ArrowRight, Building, ShieldCheck, Compass, MapPin } from 'lucide-react';
import { Tour, Hotel } from '../types';

interface BookingFormProps {
  tours: Tour[];
  hotels: Hotel[];
  selectedItem?: { type: 'tour' | 'hotel'; id: string; count1?: number; count2?: number };
  onSubmitBooking: (bookingDetails: {
    customerName: string;
    email: string;
    phone: string;
    type: 'tour' | 'hotel' | 'custom';
    itemId: string;
    itemTitle: string;
    travelDate: string;
    travelersCount: number;
    roomsCount?: number;
    nightsCount?: number;
    totalAmount: number;
    notes?: string;
  }) => void;
}

export default function BookingForm({ tours, hotels, selectedItem, onSubmitBooking }: BookingFormProps) {
  // Fields State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [bookingType, setBookingType] = useState<'tour' | 'hotel' | 'custom'>('tour');
  const [itemId, setItemId] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [travelersCount, setTravelersCount] = useState(2);
  const [roomsCount, setRoomsCount] = useState(1);
  const [nightsCount, setNightsCount] = useState(2);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  // Auto-fill if pre-selected
  useEffect(() => {
    if (selectedItem) {
      setBookingType(selectedItem.type);
      setItemId(selectedItem.id);
      
      if (selectedItem.type === 'tour') {
        if (selectedItem.count1) setTravelersCount(selectedItem.count1);
      } else if (selectedItem.type === 'hotel') {
        if (selectedItem.count1) setRoomsCount(selectedItem.count1);
        if (selectedItem.count2) setNightsCount(selectedItem.count2);
      }
    } else {
      // Default selections
      if (tours.length > 0) setItemId(tours[0].id);
    }
  }, [selectedItem, tours, hotels]);

  // Adjust itemId if bookingType changes
  useEffect(() => {
    if (!selectedItem) {
      if (bookingType === 'tour' && tours.length > 0) {
        setItemId(tours[0].id);
      } else if (bookingType === 'hotel' && hotels.length > 0) {
        setItemId(hotels[0].id);
      } else {
        setItemId('custom-trip');
      }
    }
  }, [bookingType, selectedItem, tours, hotels]);

  // Get active item prices and labels
  const activeTour = bookingType === 'tour' ? tours.find(t => t.id === itemId) : null;
  const activeHotel = bookingType === 'hotel' ? hotels.find(h => h.id === itemId) : null;

  // Calculate live price
  let totalAmount = 0;
  let itemTitle = 'Custom India Itinerary';

  if (bookingType === 'tour' && activeTour) {
    totalAmount = activeTour.price * travelersCount;
    itemTitle = activeTour.title;
  } else if (bookingType === 'hotel' && activeHotel) {
    totalAmount = activeHotel.pricePerNight * roomsCount * nightsCount;
    itemTitle = activeHotel.name;
  }

  // Handle Form Submit
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Quick validations
    if (!name.trim()) return setError('Please enter your full name.');
    if (!email.trim() || !email.includes('@')) return setError('Please enter a valid email address.');
    if (!phone.trim() || phone.length < 10) return setError('Please enter a valid 10-digit mobile number for WhatsApp updates.');
    if (!travelDate) return setError('Please select your preferred travel date.');

    onSubmitBooking({
      customerName: name,
      email,
      phone,
      type: bookingType,
      itemId: bookingType === 'custom' ? 'custom' : itemId,
      itemTitle,
      travelDate,
      travelersCount: bookingType === 'tour' ? travelersCount : travelersCount || 1,
      roomsCount: bookingType === 'hotel' ? roomsCount : undefined,
      nightsCount: bookingType === 'hotel' ? nightsCount : undefined,
      totalAmount,
      notes
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Form Details (8/12 width) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-10 rounded-3xl shadow-xs space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-sans font-extrabold text-slate-900 tracking-tight">
              Booking & Enquiry Form
            </h2>
            <p className="text-slate-500 text-sm">
              Please provide your travel specifications. Standard bookings proceed to simulated checkout, while custom packages generate a WhatsApp review.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-6">
            
            {/* Form Error Alert */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-semibold">
                ⚠ {error}
              </div>
            )}

            {/* Traveler Details Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-slate-400 font-mono">
                1. Traveler Contact Details
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-emerald-600" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Gaurav Haldar"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-emerald-500 focus:bg-white transition-all"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-emerald-600" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. client@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-emerald-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Mobile / WhatsApp Phone */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
                  WhatsApp Mobile Number *
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-slate-500">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="7363941104"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-14 pr-4 py-3 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-emerald-500 focus:bg-white transition-all font-mono"
                  />
                </div>
                <p className="text-[11px] text-emerald-600 font-semibold">
                  ✓ Pre-filled checkout notifications and instant auto-responses will connect to this WhatsApp number.
                </p>
              </div>
            </div>

            {/* Travel Specs Section */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-slate-400 font-mono">
                2. Travel Preferences & Itinerary
              </h3>

              {/* Booking Type Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Select Booking Category
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setBookingType('tour')}
                    className={`p-3 rounded-xl border font-bold text-xs flex flex-col items-center gap-1.5 transition-all ${
                      bookingType === 'tour'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Compass className="w-5 h-5" />
                    Tour Package
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookingType('hotel')}
                    className={`p-3 rounded-xl border font-bold text-xs flex flex-col items-center gap-1.5 transition-all ${
                      bookingType === 'hotel'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Building className="w-5 h-5" />
                    Verified Stay
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookingType('custom')}
                    className={`p-3 rounded-xl border font-bold text-xs flex flex-col items-center gap-1.5 transition-all ${
                      bookingType === 'custom'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <FileText className="w-5 h-5" />
                    Custom Trip
                  </button>
                </div>
              </div>

              {/* Specific Items Dropdowns */}
              {bookingType === 'tour' && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Choose Tour Programme
                  </label>
                  <select
                    value={itemId}
                    onChange={(e) => setItemId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-emerald-500 focus:bg-white transition-all"
                  >
                    {tours.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title} — Starting from ₹{t.price.toLocaleString('en-IN')}/person
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {bookingType === 'hotel' && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Choose Verified Hotel Room
                  </label>
                  <select
                    value={itemId}
                    onChange={(e) => setItemId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-emerald-500 focus:bg-white transition-all"
                  >
                    {hotels.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.name} ({h.location}) — ₹{h.pricePerNight.toLocaleString('en-IN')}/night
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {bookingType === 'custom' && (
                <div className="p-4 bg-emerald-50/40 border border-emerald-100 rounded-xl text-xs sm:text-sm text-emerald-800 leading-relaxed font-semibold">
                  ✨ Custom Itinerary Planning: Simply specify your desired travel destinations (e.g. Kashmir + Leh, Himachal tribal tours, Kerala beaches), budget limits, and counts in the special instructions box below. Our operator will plan and contact you!
                </div>
              )}

              {/* Quantitative values */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Date Picker */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                    Preferred Start Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-emerald-500 focus:bg-white transition-all font-mono"
                  />
                </div>

                {/* Travelers Count or Hotel Rooms */}
                {bookingType === 'tour' && (
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-emerald-600" />
                      Total Travelers
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={40}
                      value={travelersCount}
                      onChange={(e) => setTravelersCount(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-emerald-500 focus:bg-white transition-all font-mono"
                    />
                  </div>
                )}

                {bookingType === 'hotel' && (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Rooms Count
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={roomsCount}
                        onChange={(e) => setRoomsCount(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-emerald-500 focus:bg-white transition-all font-mono"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Nights Count
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={30}
                        value={nightsCount}
                        onChange={(e) => setNightsCount(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-emerald-500 focus:bg-white transition-all font-mono"
                      />
                    </div>
                  </div>
                )}

                {bookingType === 'custom' && (
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-emerald-600" />
                      Total Guests
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={40}
                      value={travelersCount}
                      onChange={(e) => setTravelersCount(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-emerald-500 focus:bg-white transition-all font-mono"
                    />
                  </div>
                )}
              </div>

              {/* Special Notes */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-emerald-600" />
                  Special Instructions / Custom Requests
                </label>
                <textarea
                  rows={3}
                  placeholder={
                    bookingType === 'custom'
                      ? 'e.g. Kashmir + Ladakh 10-day trip. Budget under 30k/person. Standard 3-star stay, pure vegetarian meals, need early morning airport pick-up.'
                      : 'e.g. Prefer lake view rooms if available, require baby crib, need pure veg breakfast, early arrival by 10 AM, extra mattress requested.'
                  }
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-emerald-500 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Action Button */}
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-4 rounded-xl text-base shadow-lg shadow-emerald-100 flex items-center justify-center gap-2 transition-all mt-6 cursor-pointer"
            >
              <span>{bookingType === 'custom' ? 'Submit Inquiry Desk' : 'Proceed to Checkout Gate'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>

          </form>
        </div>

        {/* Right Column: Dynamic Booking Review Sidebar (5/12 width) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6">
            <h3 className="text-md font-bold text-slate-900 border-b pb-3">Booking Order Review</h3>
            
            {/* Dynamic Card Display */}
            {bookingType === 'tour' && activeTour && (
              <div className="space-y-4">
                <div className="relative h-44 rounded-2xl overflow-hidden bg-slate-200 border">
                  <img 
                    src={activeTour.image} 
                    alt={activeTour.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono">
                    {activeTour.duration}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-emerald-600 font-mono tracking-widest uppercase">TOUR PACKAGE</p>
                  <h4 className="font-bold text-slate-900 text-base">{activeTour.title}</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    {activeTour.destination}
                  </p>
                </div>
              </div>
            )}

            {bookingType === 'hotel' && activeHotel && (
              <div className="space-y-4">
                <div className="relative h-44 rounded-2xl overflow-hidden bg-slate-200 border">
                  <img 
                    src={activeHotel.image} 
                    alt={activeHotel.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-yellow-500 text-white px-2 py-0.5 rounded-full text-[10px] font-bold">
                    ★ {activeHotel.rating} Vetted
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-emerald-600 font-mono tracking-widest uppercase">HOTEL STAY</p>
                  <h4 className="font-bold text-slate-900 text-base">{activeHotel.name}</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    {activeHotel.location}
                  </p>
                </div>
              </div>
            )}

            {bookingType === 'custom' && (
              <div className="space-y-4 bg-emerald-50/30 border border-emerald-100 p-5 rounded-2xl">
                <div className="p-3 bg-emerald-600 text-white w-fit rounded-xl">
                  <Compass className="w-5 h-5 animate-spin-slow" />
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-emerald-600 font-mono tracking-widest uppercase">BESPOKE ITINERARY</p>
                  <h4 className="font-bold text-slate-900 text-base">Custom Indian Holiday Programme</h4>
                  <p className="text-slate-500 text-xs">
                    Create a personalized trip tailored to your preferences, companions, dates, and budget.
                  </p>
                </div>
              </div>
            )}

            {/* Calculations widget */}
            {bookingType !== 'custom' ? (
              <div className="space-y-3 pt-4 border-t border-slate-200">
                <div className="space-y-2 text-xs text-slate-600 font-medium">
                  <div className="flex justify-between">
                    <span>Base Fare Rate</span>
                    <span className="font-mono">
                      ₹{(bookingType === 'tour' ? activeTour?.price : activeHotel?.pricePerNight)?.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Quantity Breakdown</span>
                    <span className="font-mono">
                      {bookingType === 'tour' 
                        ? `x ${travelersCount} Traveler${travelersCount > 1 ? 's' : ''}` 
                        : `x ${roomsCount} Room${roomsCount > 1 ? 's' : ''} x ${nightsCount} Night${nightsCount > 1 ? 's' : ''}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>GST & Agent Fees</span>
                    <span>Complimentary (₹0)</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-dashed flex justify-between items-center">
                  <span className="text-sm font-bold text-slate-900">Final Total Amount</span>
                  <span className="text-xl font-extrabold text-emerald-700 font-mono">
                    ₹{totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            ) : (
              <div className="pt-4 border-t border-slate-200 space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-bold text-slate-900">Total Estimation</span>
                  <span className="font-bold text-slate-400 uppercase tracking-wider font-mono text-xs">Custom Quote</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-normal">
                  No advance payments are required for custom tour co-creation. Our consultant compiles details and replies on WhatsApp with itineraries and direct pricing options.
                </p>
              </div>
            )}
          </div>

          {/* Vetted Travel trust guarantee card */}
          <div className="border border-slate-200/80 p-5 rounded-2xl bg-white space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">Our Operation Promises</h4>
            <ul className="space-y-2.5 text-xs text-slate-500">
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>No Hidden Charges</strong>: Final fares displayed include hotel breakfasts, driver allowances, and state taxes.</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>24/7 Helpline</strong>: A dedicated tour coordinator is assigned to handle your daily travel updates via WhatsApp.</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
