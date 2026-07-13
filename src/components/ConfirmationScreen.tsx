import React, { useState } from 'react';
import { Check, Mail, MessageSquare, Phone, MapPin, Printer, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';
import { Booking } from '../types';

interface ConfirmationScreenProps {
  booking: Booking;
  onRestart: () => void;
}

export default function ConfirmationScreen({ booking, onRestart }: ConfirmationScreenProps) {
  const [activeTab, setActiveTab] = useState<'receipt' | 'email'>('receipt');

  // Dynamic prefilled WhatsApp message
  const prefilledText = encodeURIComponent(
    `Hi Travel Time! My name is ${booking.customerName}. I have just completed a booking through your website.\n\n` +
    `*Booking ID:* ${booking.id}\n` +
    `*Category:* ${booking.type === 'tour' ? 'Tour Package' : booking.type === 'hotel' ? 'Hotel Booking' : 'Custom Request'}\n` +
    `*Item:* ${booking.itemTitle}\n` +
    `*Travel Date:* ${booking.travelDate}\n` +
    `*Travelers:* ${booking.travelersCount} Person(s)\n` +
    `*Total Paid:* ₹${booking.totalAmount.toLocaleString('en-IN')}\n` +
    `*Payment:* ${booking.paymentStatus === 'success' ? 'Successful via ' + (booking.paymentMethod || 'Razorpay') : 'Pending Operator Review'}\n\n` +
    `Please verify and send our travel voucher and hotel details.`
  );

  const whatsappUrl = `https://wa.me/917363941104?text=${prefilledText}`;

  // Print function simulator
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-fade-in">
      
      {/* 1. Celebratory Header Checkmark */}
      <div className="text-center space-y-4">
        <div className="mx-auto w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-md animate-scale-up border-4 border-white">
          <Check className="w-8 h-8 stroke-[3]" />
        </div>
        <div className="space-y-1.5">
          <span className="text-[10px] font-mono font-extrabold text-emerald-600 tracking-widest bg-emerald-50 px-3 py-1 rounded-full uppercase">
            ✓ Booking Received Successfully
          </span>
          <h1 className="text-3xl sm:text-4xl font-sans font-extrabold text-slate-900 tracking-tight">
            {booking.type === 'custom' ? 'Inquiry Submitted!' : 'Pack Your Bags, You\'re Going!'}
          </h1>
          <p className="text-slate-500 text-sm max-w-lg mx-auto">
            {booking.type === 'custom' 
              ? 'Your personalized holiday request is registered. No pre-payment required. See auto-response email below.'
              : `Your payment was processed successfully. Booking reference: ${booking.id}`}
          </p>
        </div>
      </div>

      {/* 2. Interactive Navigation tabs (Receipt vs Email) */}
      <div className="flex border-b border-slate-200 justify-center">
        <button
          onClick={() => setActiveTab('receipt')}
          className={`px-6 py-3 font-bold text-sm border-b-2 transition-all ${
            activeTab === 'receipt'
              ? 'border-emerald-600 text-emerald-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          📄 Digital Invoice Receipt
        </button>
        <button
          onClick={() => setActiveTab('email')}
          className={`px-6 py-3 font-bold text-sm border-b-2 transition-all ${
            activeTab === 'email'
              ? 'border-emerald-600 text-emerald-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          ✉ Simulated Auto-Response Email
        </button>
      </div>

      {/* 3. DIGITAL INVOICE RECEIPT VIEW */}
      {activeTab === 'receipt' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8 animate-fade-in">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-6 border-b border-dashed border-slate-200">
            <div>
              <h2 className="font-sans text-xl font-extrabold text-slate-900">TRAVEL TIME</h2>
              <p className="text-[10px] font-mono tracking-widest text-emerald-600 font-bold uppercase leading-none">Tour Operator & Hotel Bookings</p>
              <p className="text-xs text-slate-400 mt-2">Park Street, Sector 3, Kolkata, India</p>
            </div>
            <div className="text-right sm:text-right">
              <p className="text-xs text-slate-400">Invoice No: <span className="font-mono text-slate-900 font-bold">{booking.id}</span></p>
              <p className="text-xs text-slate-400 mt-1">Date Issued: <span className="font-mono text-slate-900 font-semibold">{new Date(booking.createdAt).toLocaleString()}</span></p>
              <p className="text-xs text-slate-400 mt-1">Payment Status: <span className={`font-bold uppercase tracking-wider text-[10px] px-2 py-0.5 rounded-full ${
                booking.paymentStatus === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
              }`}>{booking.paymentStatus}</span></p>
            </div>
          </div>

          {/* Customer & Booking breakdown Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 font-mono">Bill To Guest</h3>
              <ul className="space-y-1.5 font-semibold text-slate-800">
                <li>Name: <span className="font-normal text-slate-600">{booking.customerName}</span></li>
                <li>Email: <span className="font-normal text-slate-600">{booking.email}</span></li>
                <li>Phone: <span className="font-mono font-normal text-slate-600">+91 {booking.phone}</span></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 font-mono font-bold">Booking Details</h3>
              <ul className="space-y-1.5 font-semibold text-slate-800">
                <li className="truncate">Selection: <span className="font-normal text-slate-600">{booking.itemTitle}</span></li>
                <li>Type: <span className="font-normal text-slate-600 uppercase">{booking.type}</span></li>
                <li>Travel Start: <span className="font-normal text-slate-600 font-mono">{booking.travelDate}</span></li>
                <li>Breakdown: <span className="font-normal text-slate-600">
                  {booking.type === 'tour' 
                    ? `${booking.travelersCount} Traveler(s)` 
                    : `${booking.roomsCount} Room(s) for ${booking.nightsCount} Night(s)`}
                </span></li>
              </ul>
            </div>
          </div>

          {/* Line items details table */}
          <div className="border border-slate-100 rounded-2xl overflow-hidden">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 font-bold text-slate-500 border-b">
                  <th className="p-4">Item & Description</th>
                  <th className="p-4 text-center">Qty</th>
                  <th className="p-4 text-right">Rate</th>
                  <th className="p-4 text-right">Total Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b font-medium text-slate-700">
                  <td className="p-4">
                    <p className="font-bold text-slate-900">{booking.itemTitle}</p>
                    <p className="text-xs text-slate-400 mt-0.5">Vetted under Travel Time certified operators</p>
                  </td>
                  <td className="p-4 text-center font-mono">
                    {booking.type === 'tour' 
                      ? `${booking.travelersCount} guest(s)` 
                      : `${booking.roomsCount} room(s) x ${booking.nightsCount} night(s)`}
                  </td>
                  <td className="p-4 text-right font-mono">
                    ₹{(booking.totalAmount / (booking.type === 'tour' ? booking.travelersCount : (booking.roomsCount || 1) * (booking.nightsCount || 1))).toLocaleString('en-IN')}
                  </td>
                  <td className="p-4 text-right font-bold text-slate-900 font-mono">
                    ₹{booking.totalAmount.toLocaleString('en-IN')}
                  </td>
                </tr>
                <tr className="font-bold text-slate-800">
                  <td colSpan={2} className="p-4"></td>
                  <td className="p-4 text-right text-slate-500">CGST (0%) + SGST (0%)</td>
                  <td className="p-4 text-right text-emerald-600 font-mono">₹0</td>
                </tr>
                <tr className="font-bold text-slate-800 bg-slate-50/50">
                  <td colSpan={2} className="p-4"></td>
                  <td className="p-4 text-right text-base text-slate-900">Total Fares Paid</td>
                  <td className="p-4 text-right text-lg text-emerald-700 font-mono">
                    ₹{booking.totalAmount.toLocaleString('en-IN')}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Action buttons (Print, back) */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-between border-t border-slate-100">
            <button 
              onClick={handlePrint}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 justify-center"
            >
              <Printer className="w-4 h-4" />
              <span>Print/Download Invoice PDF</span>
            </button>
            <div className="flex gap-2">
              <button 
                onClick={onRestart}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1 justify-center"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Home Dashboard</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. SIMULATED AUTO-RESPONSE EMAIL VIEW */}
      {activeTab === 'email' && (
        <div className="bg-slate-100 border border-slate-200 rounded-3xl overflow-hidden shadow-xs font-sans animate-fade-in">
          {/* Email Header client */}
          <div className="bg-slate-800 text-white p-4 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-xs font-mono font-semibold text-slate-400 ml-4">Simulated Email Client (traveltime@booking.co.in)</span>
          </div>

          {/* Mail Fields */}
          <div className="bg-white p-5 border-b border-slate-100 text-xs sm:text-sm text-slate-600 space-y-2">
            <div><span className="font-bold text-slate-400">From:</span> Travel Time operator &lt;booking@traveltime.co.in&gt;</div>
            <div><span className="font-bold text-slate-400">To:</span> {booking.customerName} &lt;{booking.email}&gt;</div>
            <div><span className="font-bold text-slate-400">Subject:</span> Booking Confirmation & Custom Itinerary for {booking.itemTitle} - Reference: {booking.id}</div>
          </div>

          {/* Email Body Rich Card */}
          <div className="bg-white p-6 sm:p-10 text-slate-800 max-w-2xl mx-auto my-6 rounded-2xl shadow-xs border border-slate-100 space-y-6">
            <div className="text-center space-y-1">
              <h2 className="text-xl font-black text-emerald-700 tracking-tight">TRAVEL TIME TOURS</h2>
              <p className="text-[10px] font-mono tracking-widest text-slate-400 font-bold uppercase leading-none">Your Trusted India Travel Partner</p>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p>Dear <strong>{booking.customerName}</strong>,</p>
              <p>Thank you for choosing Travel Time. We have successfully registered your booking for the <strong>{booking.itemTitle}</strong> starting on <strong>{booking.travelDate}</strong>.</p>
              
              {/* Box of voucher */}
              <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl space-y-3">
                <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] font-mono text-emerald-800 border-b pb-1">Verified Stay Voucher details</h4>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-slate-400 uppercase text-[9px] font-bold">Booking Reference</p>
                    <p className="font-bold font-mono text-slate-800">{booking.id}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 uppercase text-[9px] font-bold">Preferred Date</p>
                    <p className="font-bold font-mono text-slate-800">{booking.travelDate}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 uppercase text-[9px] font-bold">Total Fare Amount</p>
                    <p className="font-extrabold font-mono text-emerald-700">₹{booking.totalAmount.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 uppercase text-[9px] font-bold">Status</p>
                    <p className="font-bold text-emerald-600 uppercase text-[10px]">✓ PAID & CONFIRMED</p>
                  </div>
                </div>
              </div>

              {/* Itinerary Advisory */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">🎒 Quick Pre-Trip Advisory</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-500 text-xs">
                  <li><strong>What to Carry</strong>: Please pack loose cotton clothing for Goa, light jackets for Rajasthan, and heavy thermals for Srinagar/Kashmir as nighttime temperatures can dip sharply.</li>
                  <li><strong>Voucher Documents</strong>: Your formal hotel vouchers will be sent within 24 hours of local operator desk approval. Keep a soft copy on your phone.</li>
                  <li><strong>Driver Details</strong>: Name and mobile coordinates of your dedicated chauffeur will be messaged 12 hours prior to pick-up.</li>
                </ul>
              </div>

              <div className="border-t pt-5 text-center space-y-1.5">
                <p className="font-bold text-slate-900 text-xs">Need instant assistance? Contact our WhatsApp desk immediately.</p>
                <p className="text-[11px] text-slate-400">Warm Regards,<br />Booking desk, Travel Time Operations India</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. BIG REDIRECT BUTTONS FOR WHATSAPP INTEGRATION AND GENERAL CTA */}
      <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-6 shadow-sm">
        <div className="space-y-2">
          <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-800 font-bold font-mono text-[10px] rounded-full uppercase">
            🚀 Next Immediate Step
          </span>
          <h3 className="text-lg font-bold text-slate-900">Synchronize Booking on WhatsApp</h3>
          <p className="text-slate-500 text-xs sm:text-sm max-w-xl">
            Clicking the button below instantly opens WhatsApp with a fully formatted summary. Our operator desk will verify your payment and dispatch reservation vouchers immediately!
          </p>
        </div>
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-4 rounded-2xl shadow-lg shadow-emerald-200 text-sm flex justify-center items-center gap-2 transition-all shrink-0 w-full md:w-auto"
        >
          <MessageSquare className="w-5 h-5 fill-white" />
          <span>Sync WhatsApp Operators</span>
        </a>
      </div>

    </div>
  );
}
