import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeDashboard from './components/HomeDashboard';
import ToursPage from './components/ToursPage';
import HotelsPage from './components/HotelsPage';
import BookingForm from './components/BookingForm';
import TourDetailsModal from './components/TourDetailsModal';
import HotelDetailsModal from './components/HotelDetailsModal';
import PaymentModal from './components/PaymentModal';
import ConfirmationScreen from './components/ConfirmationScreen';

import { TOURS_DATA, HOTELS_DATA } from './data';
import { Tour, Hotel, Booking } from './types';

const MOCK_INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'REF-8321049512',
    customerName: 'Amit Sharma',
    email: 'amit.sharma@gmail.com',
    phone: '9876543210',
    type: 'tour',
    itemId: 'tour-kashmir',
    itemTitle: 'Enchanting Kashmir Valley & Houseboat Retreat',
    travelDate: '2026-07-20',
    travelersCount: 2,
    totalAmount: 37000,
    paymentStatus: 'success',
    paymentMethod: 'UPI (GPAY)',
    bookingStatus: 'approved',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Prefer lake view houseboat, non-spicy veg meals requested.'
  },
  {
    id: 'REF-2910481231',
    customerName: 'Priyah Patel',
    email: 'priyah.patel@hotmail.com',
    phone: '8765432109',
    type: 'hotel',
    itemId: 'hotel-whispering-palms',
    itemTitle: 'Whispering Palms Backwater Resort',
    travelDate: '2026-08-02',
    travelersCount: 2,
    roomsCount: 2,
    nightsCount: 3,
    totalAmount: 34800,
    paymentStatus: 'success',
    paymentMethod: 'Visa Card',
    bookingStatus: 'approved',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    notes: 'An anniversary stay, please provide a complimentary cake if possible.'
  },
  {
    id: 'REF-7363941104',
    customerName: 'Gaurav Haldar',
    email: 'haldargaurav9@gmail.com',
    phone: '7363941104',
    type: 'tour',
    itemId: 'tour-rajasthan',
    itemTitle: 'Royal Rajasthan Heritage & Sand Dunes Safari',
    travelDate: '2026-09-10',
    travelersCount: 3,
    totalAmount: 52500,
    paymentStatus: 'success',
    paymentMethod: 'UPI (PhonePe)',
    bookingStatus: 'pending',
    createdAt: new Date().toISOString(),
    notes: 'Please arrange high-ground Swiss tents in Jaisalmer dunes. Group of 3 adults.'
  }
];

export default function App() {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'home' | 'tours' | 'hotels' | 'booking'>('home');

  // Search state passed from Home Dashboard to child lists
  const [searchQuery, setSearchQuery] = useState<{ destination: string; type: 'all' | 'tour' | 'hotel' }>({
    destination: '',
    type: 'all'
  });

  // Modal details overlay
  const [viewingTour, setViewingTour] = useState<Tour | null>(null);
  const [viewingHotel, setViewingHotel] = useState<Hotel | null>(null);

  // Pre-selected parameters for Booking Form
  const [preSelectedFormItem, setPreSelectedFormItem] = useState<{
    type: 'tour' | 'hotel';
    id: string;
    count1?: number; // travelers or rooms
    count2?: number; // nights
  } | undefined>(undefined);

  // Core Bookings local store state
  const [bookings, setBookings] = useState<Booking[]>([]);
  
  // State for active booking and Checkout Modal
  const [currentBooking, setCurrentBooking] = useState<Booking | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showSuccessPage, setShowSuccessPage] = useState(false);

  // Scroll to top whenever tab, modal, or success screen changes to ensure no viewport scroll-offset issues
  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    // Multi-stage fallback to ensure layout-painting doesn't override the scroll action
    const t1 = setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 50);
    
    const t2 = setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 150);
    
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [activeTab, showSuccessPage, viewingTour, viewingHotel]);

  // Load bookings on mount
  useEffect(() => {
    const saved = localStorage.getItem('travel_time_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        setBookings(MOCK_INITIAL_BOOKINGS);
        localStorage.setItem('travel_time_bookings', JSON.stringify(MOCK_INITIAL_BOOKINGS));
      }
    } else {
      setBookings(MOCK_INITIAL_BOOKINGS);
      localStorage.setItem('travel_time_bookings', JSON.stringify(MOCK_INITIAL_BOOKINGS));
    }
  }, []);

  // Sync state helper
  const syncBookings = (newBookings: Booking[]) => {
    setBookings(newBookings);
    localStorage.setItem('travel_time_bookings', JSON.stringify(newBookings));
  };

  // Quick book triggered from homepage or listings
  const handleQuickBook = (type: 'tour' | 'hotel', id: string, count1?: number, count2?: number) => {
    setViewingTour(null);
    setViewingHotel(null);
    setPreSelectedFormItem({ type, id, count1, count2 });
    setActiveTab('booking');
  };

  // Form submit handler
  const handleFormSubmission = (details: {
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
  }) => {
    const newRefId = 'REF-' + Math.floor(1000000000 + Math.random() * 9000000000);
    const newBooking: Booking = {
      id: newRefId,
      ...details,
      paymentStatus: details.type === 'custom' ? 'pending' : 'pending',
      bookingStatus: 'pending',
      createdAt: new Date().toISOString()
    };

    setCurrentBooking(newBooking);

    if (details.type === 'custom') {
      // Custom inquiries don't require payments, slide directly into success screen
      const updatedBookings = [newBooking, ...bookings];
      syncBookings(updatedBookings);
      setShowSuccessPage(true);
    } else {
      // Standard packages/hotels display the simulated payments modal
      setShowPaymentModal(true);
    }
  };

  // Payment success handler
  const handlePaymentSuccess = (paymentDetails: { method: string; transactionId: string }) => {
    if (currentBooking) {
      const finalizedBooking: Booking = {
        ...currentBooking,
        paymentStatus: 'success',
        paymentMethod: paymentDetails.method,
        notes: (currentBooking.notes || '') + ` (TransID: ${paymentDetails.transactionId})`
      };

      setCurrentBooking(finalizedBooking);
      const updatedBookings = [finalizedBooking, ...bookings];
      syncBookings(updatedBookings);
      setShowPaymentModal(false);
      setShowSuccessPage(true);
    }
  };

  // Administrative actions
  const handleApproveBooking = (id: string) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, bookingStatus: 'approved' as const } : b));
    syncBookings(updated);
  };

  const handleCancelBooking = (id: string) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, bookingStatus: 'cancelled' as const } : b));
    syncBookings(updated);
  };

  const handleDeleteBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    syncBookings(updated);
  };

  const handleResetBookings = () => {
    syncBookings(MOCK_INITIAL_BOOKINGS);
  };

  const handleRestartAfterBooking = () => {
    setCurrentBooking(null);
    setShowSuccessPage(false);
    setPreSelectedFormItem(undefined);
    setActiveTab('home');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans antialiased text-slate-800">
      
      {/* 1. Nav header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          // Clean pre-selected items on voluntary tab shifts
          if (tab !== 'booking') {
            setPreSelectedFormItem(undefined);
          }
        }} 
        bookingCount={bookings.length}
      />

      {/* 2. Main content view routing */}
      <main className="flex-1 flex flex-col">
        <div 
          key={activeTab + (showSuccessPage ? '-success' : '-main')} 
          className="animate-fade-in flex-1 flex flex-col"
        >
          {showSuccessPage && currentBooking ? (
            <ConfirmationScreen 
              booking={currentBooking} 
              onRestart={handleRestartAfterBooking} 
            />
          ) : (
            <>
              {activeTab === 'home' && (
                <HomeDashboard
                  tours={TOURS_DATA}
                  hotels={HOTELS_DATA}
                  onViewTourDetails={(t) => setViewingTour(t)}
                  onViewHotelDetails={(h) => setViewingHotel(h)}
                  onQuickBook={(type, id) => handleQuickBook(type, id)}
                  setActiveTab={setActiveTab}
                  setSearchQuery={(query) => {
                    setSearchQuery(query);
                  }}
                />
              )}

              {activeTab === 'tours' && (
                <ToursPage
                  tours={TOURS_DATA}
                  onViewDetails={(t) => setViewingTour(t)}
                  onBookNow={(id) => handleQuickBook('tour', id)}
                  initialSearchQuery={searchQuery.type === 'tour' || searchQuery.type === 'all' ? searchQuery.destination : ''}
                />
              )}

              {activeTab === 'hotels' && (
                <HotelsPage
                  hotels={HOTELS_DATA}
                  onViewDetails={(h) => setViewingHotel(h)}
                  onBookNow={(id) => handleQuickBook('hotel', id)}
                  initialSearchQuery={searchQuery.type === 'hotel' ? searchQuery.destination : ''}
                />
              )}

              {activeTab === 'booking' && (
                <BookingForm
                  tours={TOURS_DATA}
                  hotels={HOTELS_DATA}
                  selectedItem={preSelectedFormItem}
                  onSubmitBooking={handleFormSubmission}
                />
              )}
            </>
          )}
        </div>
      </main>

      {/* 3. Footer */}
      <Footer setActiveTab={(tab) => {
        setActiveTab(tab);
        if (tab !== 'booking') setPreSelectedFormItem(undefined);
      }} />

      {/* 4. MODALS OVERLAYS */}
      
      {/* Tour details modal */}
      {viewingTour && (
        <TourDetailsModal
          tour={viewingTour}
          onClose={() => setViewingTour(null)}
          onBook={(tourId, travelers) => handleQuickBook('tour', tourId, travelers)}
        />
      )}

      {/* Hotel details modal */}
      {viewingHotel && (
        <HotelDetailsModal
          hotel={viewingHotel}
          onClose={() => setViewingHotel(null)}
          onBook={(hotelId, rooms, nights) => handleQuickBook('hotel', hotelId, rooms, nights)}
        />
      )}

      {/* Razorpay Simulated payment gateway modal */}
      {showPaymentModal && currentBooking && (
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => {
            setShowPaymentModal(false);
            setCurrentBooking(null);
          }}
          totalAmount={currentBooking.totalAmount}
          customerName={currentBooking.customerName}
          itemTitle={currentBooking.itemTitle}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

    </div>
  );
}
