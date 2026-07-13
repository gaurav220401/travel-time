export interface Tour {
  id: string;
  title: string;
  destination: string;
  duration: string;
  price: number; // in INR
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  highlights: string[];
  itinerary: { day: number; title: string; description: string }[];
  included: string[];
  category: 'nature' | 'heritage' | 'beach' | 'adventure';
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviewsCount: number;
  pricePerNight: number; // in INR
  image: string;
  description: string;
  amenities: string[];
  roomsAvailable: number;
}

export interface Booking {
  id: string;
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
  paymentStatus: 'pending' | 'success' | 'failed';
  paymentMethod?: string;
  bookingStatus: 'pending' | 'approved' | 'cancelled';
  createdAt: string;
  notes?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
}
