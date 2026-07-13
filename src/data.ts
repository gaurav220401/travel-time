import { Tour, Hotel, Testimonial } from './types';

export const TOURS_DATA: Tour[] = [
  {
    id: 'tour-kashmir',
    title: 'Enchanting Kashmir Valley & Houseboat Retreat',
    destination: 'Kashmir (Srinagar, Gulmarg, Pahalgam)',
    duration: '6 Days / 5 Nights',
    price: 18500,
    rating: 4.9,
    reviewsCount: 148,
    image: 'https://images.unsplash.com/photo-1566228015668-4c45dbc4e2f5?auto=format&fit=crop&w=1200&q=80',
    description: 'Experience paradise on Earth. Fly into Srinagar, sail on the peaceful waters of Dal Lake, stay in an authentic luxury carved-wooden houseboat, and admire the majestic snow-capped mountains of Gulmarg and Pahalgam.',
    highlights: [
      'Stay in a Luxury Carved-Wooden Houseboat on Dal Lake',
      'Scenic Shikara Boat Ride during golden hour sunset',
      'Ascend the Gulmarg Gondola - one of the highest cable cars in Asia',
      'Stroll through the historical Mughal Gardens (Shalimar & Nishat)',
      'Scenic drive along the lidder river in Pahalgam'
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Srinagar & Dal Lake Shikara', description: 'Arrive at Srinagar airport. Meet our executive and transfer to your luxury Houseboat. In the evening, enjoy a 2-hour Shikara ride on Dal Lake, visiting floating gardens.' },
      { day: 2, title: 'Srinagar Local Sightseeing', description: 'Explore the famous Mughal Gardens: Nishat Bagh (Garden of Pleasure) and Shalimar Bagh (Abode of Love). Visit the historical Shankaracharya Temple on a hilltop.' },
      { day: 3, title: 'Excursion to Meadow of Flowers (Gulmarg)', description: 'Drive to Gulmarg, a meadow of wildflowers and pine trees. Take the famous Gondola Cable Car Ride to Phase 1 & 2 for panoramic Himalayan views.' },
      { day: 4, title: 'Srinagar to Valley of Shepherds (Pahalgam)', description: 'Depart Srinagar for Pahalgam. En route, visit the saffron fields of Pampore and the ancient ruins of Avantipur. Check in to your hotel by the roaring Lidder River.' },
      { day: 5, title: 'Leisure & Local Valleys in Pahalgam', description: 'Explore Pahalgam at leisure. You can hire local cabs or ponies to visit the magnificent Betaab Valley (named after the Bollywood movie), Aru Valley, or Chandanwari.' },
      { day: 6, title: 'Departure from Srinagar', description: 'Drive back to Srinagar Airport for your onward flight home with sweet memories of the valley.' }
    ],
    included: [
      'Airport pick-up and drop-off in private AC vehicle',
      '1 Night accommodation in Luxury Houseboat, 4 Nights in 4-Star hotels',
      'Daily Breakfast and Dinner (Veg/Non-Veg)',
      'Complimentary 1-hour Shikara Ride on Dal Lake',
      'All toll taxes, parking, driver allowance, and fuel charges'
    ],
    category: 'nature'
  },
  {
    id: 'tour-kerala',
    title: 'Kerala Backwaters & Tea Gardens Panorama',
    destination: 'Kerala (Kochi, Munnar, Thekkady, Alleppey)',
    duration: '5 Days / 4 Nights',
    price: 14200,
    rating: 4.8,
    reviewsCount: 194,
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80',
    description: 'Immerse yourself in God\'s Own Country. Explore the mist-covered tea plantations of Munnar, go on an elephant safari in Thekkady, and cruise the silent coconut-lined backwaters in a traditional luxury Kettuvallam (houseboat).',
    highlights: [
      'Full-day cruise and overnight stay in a private Backwater Houseboat',
      'Guided tour of Munnar\'s sprawling organic Tea estates and museum',
      'Spice plantation walk and Ayurvedic wellness massage demonstration',
      'Explore Kochi’s Dutch Palace, Jewish Synagogue, and Chinese Fishing Nets'
    ],
    itinerary: [
      { day: 1, title: 'Arrive Kochi & Drive to Munnar', description: 'Land in historic Kochi. Enjoy a scenic 4-hour drive up into the Western Ghats past waterfalls and cardamom hills to Munnar. Check-in to your resort.' },
      { day: 2, title: 'Munnar Tea Estates & Hills Tour', description: 'Visit Mattupetty Dam, Echo Point, and Kundala Lake. Tour a tea processing factory and stroll through rolling green hills.' },
      { day: 3, title: 'Munnar to Spice Capital (Thekkady)', description: 'Drive to Thekkady (Periyar). In the afternoon, take a guided tour of a spice garden to see cardamom, pepper, and cinnamon growing. Enjoy an evening martial arts (Kalaripayattu) show.' },
      { day: 4, title: 'Thekkady to Alleppey Houseboat', description: 'Drive to Alleppey. Board your traditional luxury Houseboat. Drift past quiet villages, local fishermen, and coir industries while enjoying fresh-cooked Kerala cuisine.' },
      { day: 5, title: 'Alleppey to Kochi Airport Departure', description: 'After breakfast on the houseboat, disembark and transfer to Kochi Airport for your return flight.' }
    ],
    included: [
      'Private AC sedan for the entire itinerary',
      'Accommodation with breakfast (Hotels) + All meals (Houseboat)',
      'Guided Spice Plantation walk fee',
      'All toll taxes, fuel, and state entry permits'
    ],
    category: 'nature'
  },
  {
    id: 'tour-rajasthan',
    title: 'Royal Rajasthan Heritage & Sand Dunes Safari',
    destination: 'Rajasthan (Jaipur, Jodhpur, Udaipur)',
    duration: '7 Days / 6 Nights',
    price: 17500,
    rating: 4.9,
    reviewsCount: 210,
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    description: 'Experience the regal elegance of India\'s royal state. Gaze in awe at the massive hill forts of Jaipur, witness the deep blue cityscape of Jodhpur, ride camels in the Thar Desert sands, and enjoy romance in lake-studded Udaipur.',
    highlights: [
      'Elephant-themed or Jeep ride up the ramparts of Amber Fort in Jaipur',
      'Stunning sunset boat ride on Lake Pichola in Udaipur',
      'Stay in luxury desert tents with folk music, dance, and bonfire',
      'Explore the imposing Mehrangarh Fort towering over the Blue City'
    ],
    itinerary: [
      { day: 1, title: 'Arrive in the Pink City (Jaipur)', description: 'Arrive in Jaipur and transfer to your heritage hotel. In the evening, visit Chokhi Dhani for an immersive Rajasthani cultural village experience.' },
      { day: 2, title: 'Jaipur Forts & Palaces Explorer', description: 'Visit Amber Fort, Hawa Mahal (Palace of Winds), City Palace, and the ancient stone observatory Jantar Mantar.' },
      { day: 3, title: 'Jaipur to Jodhpur (The Blue City)', description: 'Drive to Jodhpur. Visit the massive Mehrangarh Fort, Jaswant Thada cenotaph, and browse the colourful local clock tower markets.' },
      { day: 4, title: 'Jodhpur to desert sands of Jaisalmer', description: 'Drive into the Thar desert to Jaisalmer. Check in to luxury Swiss-style tents. Enjoy a camel safari over Sam sand dunes at sunset, followed by local folk dances.' },
      { day: 5, title: 'Jaisalmer Golden Fort to Romantic Udaipur', description: 'Tour the living Golden Fort of Jaisalmer, then embark on a scenic drive to Udaipur, the City of Lakes.' },
      { day: 6, title: 'Udaipur City of Lakes Sightseeing', description: 'Explore the majestic City Palace, Jagdish Temple, and Saheliyon-ki-Bari. End the day with a romantic boat cruise on Lake Pichola.' },
      { day: 7, title: 'Udaipur Departure', description: 'Transfer to Udaipur airport/railway station for your departure.' }
    ],
    included: [
      'Private AC SUV with professional english/hindi speaking driver',
      '6 Nights accommodation in traditional Heritage Hotels and Desert Camp',
      'Daily breakfast at all hotels, plus full traditional Dinner in Desert Camp',
      'Sunset boat cruise on Lake Pichola, Udaipur',
      'Jeep safari tickets in the desert dunes'
    ],
    category: 'heritage'
  },
  {
    id: 'tour-goa',
    title: 'Vibrant Goa Beach Adventure & Watersports Cruise',
    destination: 'Goa (North Goa & South Goa Beaches)',
    duration: '4 Days / 3 Nights',
    price: 11200,
    rating: 4.7,
    reviewsCount: 312,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    description: 'Bask under the warm sun. Unwind on the golden beaches of North Goa, join in high-thrill watersports (jet-skiing, parasailing), explore ancient Portuguese churches, and enjoy a vibrant sunset yacht cruise.',
    highlights: [
      'Comprehensive watersports package (Parasailing, Jet Ski, Banana ride)',
      'Romantic sunset river cruise with traditional Goan folk dances',
      'Tour of UNESCO World Heritage churches in Old Goa and spice farm',
      'Unwind at lively beach shacks with fresh seafood and live music'
    ],
    itinerary: [
      { day: 1, title: 'Arrive Goa & Beachside Sunset', description: 'Arrive at Goa Airport/Station. Check into your tropical resort near Calangute beach. Spend the evening relaxing by the beach or enjoying live music at a beach shack.' },
      { day: 2, title: 'North Goa Forts & High-Speed Watersports', description: 'Visit historical Aguada Fort. Head to Anjuna and Baga beaches. Participate in an exciting watersports session including parasailing and speed boating.' },
      { day: 3, title: 'Heritage Churches of South Goa & Cruise', description: 'Visit Basilica of Bom Jesus and Se Cathedral in Old Goa. Experience a refreshing walk through an organic spice plantation with traditional buffet lunch. Evening sunset cruise on Mandovi River.' },
      { day: 4, title: 'Departure from Goa', description: 'Enjoy a leisurely breakfast. Shop for souvenirs at Panaji local market, then transfer to the airport/station for departure.' }
    ],
    included: [
      'Airport/Station pick-up & drop in private vehicle',
      '3 Nights stay in a premium resort with swimming pool near Calangute',
      'Daily buffet breakfast',
      'Mandovi River Sunset Cruise entry passes',
      'Spice Plantation guided tour with authentic lunch'
    ],
    category: 'beach'
  },
  {
    id: 'tour-ladakh',
    title: 'Majestic Ladakh Mountain Adventure & Lakes',
    destination: 'Ladakh (Leh, Nubra Valley, Pangong Lake)',
    duration: '7 Days / 6 Nights',
    price: 19800,
    rating: 4.9,
    reviewsCount: 95,
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80',
    description: 'The ultimate high-altitude mountain escape. Traverse Khardung La, one of the highest motorable roads in the world, ride double-humped camels in Nubra desert, and stay by the brilliant blue waters of high-altitude Pangong Lake.',
    highlights: [
      'Drive across the legendary Khardung La Pass (17,582 ft)',
      'Stay overnight in deluxe camps right beside the turquoise Pangong Lake',
      'Double-humped Bactrian Camel ride in Nubra Valley sand dunes',
      'Visit gravity-defying Magnetic Hill and scenic Thiksey Monastery'
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Leh & Rest for Acclimatization', description: 'Land at Kushok Bakula Rimpochee Airport. Transfer to your hotel. REST is mandatory for the entire day to adapt to high altitude (11,500 ft).' },
      { day: 2, title: 'Leh Monasteries & Magnetic Hill Tour', description: 'Visit the Hall of Fame museum, Gurudwara Pathar Sahib, the optical illusion Magnetic Hill, and Indus-Zanskar River Confluence. Explore Leh Market in the evening.' },
      { day: 3, title: 'Leh to Nubra Valley via Khardung La', description: 'Embark on a spectacular drive over Khardung La Pass. Descend into Nubra Valley. Visit Diskit Monastery and ride Bactrian camels in the cold desert sand dunes of Hunder.' },
      { day: 4, title: 'Nubra Valley to Pangong Lake via Shyok', description: 'Take the scenic route along the Shyok River to Pangong Lake. Admire the lake changing its colors from azure to green as sunset approaches. Sleep in cozy lakeview dome tents.' },
      { day: 5, title: 'Pangong Lake back to Leh via Chang La', description: 'Witness sunrise over Pangong Lake. Drive back to Leh crossing Chang La Pass (17,590 ft). En route visit Hemis Monastery, the wealthiest monastery in Ladakh.' },
      { day: 6, title: 'Free Day in Leh for Shopping', description: 'A relaxed day to explore Leh town. Buy local woollens, apricots, and tibetan artifacts. Enjoy local Ladakhi cuisine (Thukpa & Momos) at rooftop cafes.' },
      { day: 7, title: 'Airport Departure', description: 'Early morning transfer to Leh airport for your flight back to the plains.' }
    ],
    included: [
      'Airport transfers and internal transport in robust 4x4 Scorpio/Innova',
      '6 Nights accommodation in standard deluxe hotels & premium luxury tents',
      'Daily breakfast and dinner at all camps and hotels',
      'Inner Line Permits, environment fees, and Wildlife Fee for protected areas',
      'Oxygen cylinder backup in the vehicle for high-altitude safety'
    ],
    category: 'adventure'
  }
];

export const HOTELS_DATA: Hotel[] = [
  {
    id: 'hotel-grand-palace',
    name: 'The Grand Mewar Heritage Palace',
    location: 'Udaipur, Rajasthan',
    rating: 4.9,
    reviewsCount: 342,
    pricePerNight: 7500,
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
    description: 'A breathtaking 18th-century palace converted into a luxury heritage hotel. Positioned on the banks of Lake Pichola, it offers royal hospitality, ornate marble carvings, and grand terraces overseeing historical domes.',
    amenities: ['Lake View Suites', 'Infinity Pool', 'Royal Spa & Wellness', 'Fine Dining Restaurant', '24/7 Butler Service', 'Free WiFi'],
    roomsAvailable: 8
  },
  {
    id: 'hotel-pine-suites',
    name: 'Pine & Snow Mountain Luxury Lodge',
    location: 'Srinagar, Kashmir',
    rating: 4.8,
    reviewsCount: 184,
    pricePerNight: 5500,
    image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=800&q=80',
    description: 'A wood-and-stone classic alpine lodge situated amidst tall pine trees with a clear, uninterrupted view of snowy Himalayan peaks. Features heated stone flooring, custom log fires, and private apple orchards.',
    amenities: ['Room Heaters', 'Mountain-View Balcony', 'Central Fireplace Lounge', 'Trout Fishing Gear', 'In-house Multicuisine Cafe', 'Free Valet Parking'],
    roomsAvailable: 12
  },
  {
    id: 'hotel-coconut-grove',
    name: 'Coconut Grove Sunset Beach Resort',
    location: 'Calangute, Goa',
    rating: 4.7,
    reviewsCount: 412,
    pricePerNight: 6200,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    description: 'Nestled right along the white sands of North Goa, this boutique resort blends tropical comfort with exciting beachside fun. Dive into our giant outdoor pool, sip coconut mocktails, and listen to the waves crash.',
    amenities: ['Direct Beach Access', 'Olympic Pool', 'Sunset Cocktails Bar', 'Live Seafood Shack', 'Watersports Desk', 'Fitness Gym'],
    roomsAvailable: 15
  },
  {
    id: 'hotel-whispering-palms',
    name: 'Whispering Palms Backwater Resort',
    location: 'Alleppey, Kerala',
    rating: 4.8,
    reviewsCount: 226,
    pricePerNight: 5800,
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
    description: 'A tranquil tropical sanctuary surrounded by canals, coconut palms, and peaceful backwaters. Stroll on beautiful wooden bridges, experience classic Ayurvedic herbal oil massages, or take private canoes into sunset waters.',
    amenities: ['Canal View Terraces', 'Traditional Ayur Spa', 'Canoe & Kayak Rentals', 'Daily Kathakali Dance Shows', 'Open-air Seafood Dining', 'Complimentary Breakfast'],
    roomsAvailable: 6
  },
  {
    id: 'hotel-himalayan-retreat',
    name: 'The Himalayan Peaks Wooden Chalet',
    location: 'Manali, Himachal Pradesh',
    rating: 4.6,
    reviewsCount: 156,
    pricePerNight: 4200,
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80',
    description: 'An elegant high-ceiling wooden chalet combining cozy rustic comfort with majestic vistas of snow-covered peaks. Excellent base for treks, paragliding, and rafting, complete with warm mountain hospitality.',
    amenities: ['Panoramic Glass Balcony', 'Outdoor Bonfire & Music', 'Adventure Sports Desk', 'Steam Bath Room', 'Organic Tea Lounge', 'Kids Play Zone'],
    roomsAvailable: 10
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Amit Sharma',
    location: 'New Delhi, India',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    text: 'Our Kashmir family package was outstanding! From the warm houseboats to the snowy rides in Gulmarg, everything was handled perfectly. The local driver was extremely polite and resourceful. Travel Time is our permanent partner now!',
    date: 'June 18, 2026'
  },
  {
    id: 'test-2',
    name: 'Priyah Patel',
    location: 'Mumbai, India',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    text: 'We booked the Kerala Backwaters honeymoon tour. The houseboat stay in Alleppey was beautiful. Fresh food cooked on board was delightful, and the spice tour in Thekkady was educational. Outstanding customer support throughout!',
    date: 'July 2, 2026'
  },
  {
    id: 'test-3',
    name: 'Rajesh Nair',
    location: 'Bangalore, India',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    text: 'Travel Time organized a corporate team trip to Goa. Their customized booking system, quick WhatsApp query response, and seamless payment collection process made coordinating for 25 people absolutely stress-free. Splendid work!',
    date: 'May 28, 2026'
  }
];
