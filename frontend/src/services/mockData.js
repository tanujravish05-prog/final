export const MOCK_PROPERTIES = [
  { id: 1,  title: 'Luxury Villa in Bandra',    price: 85000,  location: 'Bandra West, Mumbai',    beds: 4, baths: 3, sqft: 3200, type: 'Villa',       image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80', available: true,  rating: 4.9,  reviews: 128 },
  { id: 2,  title: 'Modern Studio Apartment',   price: 18000,  location: 'Koregaon Park, Pune',    beds: 1, baths: 1, sqft: 650,  type: 'Apartment',   image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80', available: true,  rating: 4.6,  reviews: 87  },
  { id: 3,  title: 'Spacious 3BHK Flat',        price: 45000,  location: 'Indiranagar, Bangalore', beds: 3, baths: 2, sqft: 1850, type: 'Apartment',   image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80', available: true,  rating: 4.7,  reviews: 214 },
  { id: 4,  title: 'Sea-facing Penthouse',       price: 120000, location: 'Marine Drive, Mumbai',  beds: 5, baths: 4, sqft: 4500, type: 'Penthouse',   image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80', available: false, rating: 4.95, reviews: 43  },
  { id: 5,  title: 'Cozy 2BHK Cottage',         price: 25000,  location: 'Whitefield, Bangalore',  beds: 2, baths: 2, sqft: 1100, type: 'Cottage',     image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=600&q=80', available: true,  rating: 4.5,  reviews: 156 },
  { id: 6,  title: 'Premium Office Space',       price: 95000,  location: 'Cyber City, Gurgaon',   beds: 0, baths: 2, sqft: 2800, type: 'Commercial',  image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80', available: true,  rating: 4.8,  reviews: 32  },
  { id: 7,  title: 'Heritage Haveli Suite',      price: 35000,  location: 'Old City, Jaipur',       beds: 3, baths: 3, sqft: 2200, type: 'Villa',       image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80', available: true,  rating: 4.85, reviews: 91  },
  { id: 8,  title: 'Hilltop Retreat',            price: 22000,  location: 'Mashobra, Shimla',       beds: 2, baths: 1, sqft: 900,  type: 'Cottage',     image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=600&q=80', available: true,  rating: 4.75, reviews: 67  },
  { id: 9,  title: 'Downtown Loft',              price: 32000,  location: 'Connaught Place, Delhi', beds: 1, baths: 1, sqft: 850,  type: 'Apartment',   image: 'https://images.unsplash.com/photo-1502005097973-f11104e1bc2a?w=600&q=80', available: true,  rating: 4.6,  reviews: 55  },
  { id: 10, title: 'Lakeside Mansion',           price: 150000, location: 'Banjara Hills, Hyd',     beds: 6, baths: 5, sqft: 5200, type: 'Villa',       image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=600&q=80', available: true,  rating: 4.98, reviews: 14  },
  { id: 11, title: 'Minimalist Townhouse',       price: 41000,  location: 'Salt Lake City, Kol',    beds: 3, baths: 2, sqft: 1600, type: 'Townhouse',   image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80', available: false, rating: 4.4,  reviews: 102 }
]

export const MOCK_NEGOTIATIONS = [
  { id: 1, propertyId: 1, userId: 'u1', userName: 'Rahul Sharma', offerPrice: 78000, status: 'pending',  date: '2024-01-15' },
  { id: 2, propertyId: 3, userId: 'u2', userName: 'Priya Patel',  offerPrice: 40000, status: 'accepted', date: '2024-01-14' },
  { id: 3, propertyId: 5, userId: 'u3', userName: 'Amit Kumar',   offerPrice: 22000, status: 'rejected', date: '2024-01-13' },
]

export const MOCK_MESSAGES = [
  { id: 1, from: 'admin', text: 'Hello! Welcome to NestFind. How can I help you today?', time: '10:30 AM' },
  { id: 2, from: 'user',  text: "Hi, I'm interested in the Bandra villa.",                time: '10:31 AM' },
  { id: 3, from: 'admin', text: "Great choice! It's available. Would you like a tour?",  time: '10:32 AM' },
]