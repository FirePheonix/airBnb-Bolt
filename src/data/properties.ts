import { Property } from '../types/Property';

export const sampleProperties: Property[] = [
  {
    id: '1',
    title: 'Stunning Ocean View Villa in Santorini',
    location: {
      city: 'Santorini',
      country: 'Greece',
      coordinates: { lat: 36.3932, lng: 25.4615 }
    },
    images: [
      'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2096983/pexels-photo-2096983.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    price: 450,
    rating: 4.9,
    reviewCount: 127,
    propertyType: 'villa',
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    amenities: ['WiFi', 'Pool', 'Kitchen', 'Air conditioning', 'Ocean view', 'Parking'],
    host: {
      id: 'h1',
      name: 'Maria Papadopoulos',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
      isSuperhost: true,
      joinedDate: '2018'
    },
    description: 'Experience the magic of Santorini from this breathtaking villa perched on the cliffs of Oia. Wake up to stunning sunrises over the Aegean Sea and unwind in your private infinity pool.',
    houseRules: ['No smoking', 'No pets', 'No parties'],
    cancellationPolicy: 'moderate',
    instantBook: true,
    isNew: false
  },
  {
    id: '2',
    title: 'Modern Loft in Downtown Manhattan',
    location: {
      city: 'New York',
      country: 'United States',
      coordinates: { lat: 40.7589, lng: -73.9851 }
    },
    images: [
      'https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    price: 280,
    rating: 4.7,
    reviewCount: 89,
    propertyType: 'loft',
    bedrooms: 2,
    bathrooms: 1,
    guests: 4,
    amenities: ['WiFi', 'Kitchen', 'Workspace', 'Gym', 'City view', 'Elevator'],
    host: {
      id: 'h2',
      name: 'David Chen',
      avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=100',
      isSuperhost: false,
      joinedDate: '2020'
    },
    description: 'Stylish industrial loft in the heart of Manhattan. Perfect for business travelers and urban explorers. Walking distance to Times Square and Central Park.',
    houseRules: ['No smoking', 'Quiet hours after 10 PM'],
    cancellationPolicy: 'flexible',
    instantBook: false,
    isNew: true
  },
  {
    id: '3',
    title: 'Charming Cottage in Cotswolds',
    location: {
      city: 'Chipping Campden',
      country: 'United Kingdom',
      coordinates: { lat: 52.0412, lng: -1.7804 }
    },
    images: [
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1475938/pexels-photo-1475938.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    price: 190,
    rating: 4.8,
    reviewCount: 156,
    propertyType: 'house',
    bedrooms: 2,
    bathrooms: 1,
    guests: 4,
    amenities: ['WiFi', 'Garden', 'Fireplace', 'Pet friendly', 'Parking', 'Kitchen'],
    host: {
      id: 'h3',
      name: 'Elizabeth Thompson',
      avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100',
      isSuperhost: true,
      joinedDate: '2016'
    },
    description: 'Traditional English cottage dating back to the 17th century. Nestled in the heart of the Cotswolds with beautiful gardens and original features throughout.',
    houseRules: ['No smoking indoors', 'Pets welcome', 'Respect the neighbors'],
    cancellationPolicy: 'moderate',
    instantBook: true,
    isNew: false
  },
  {
    id: '4',
    title: 'Beachfront Apartment in Barcelona',
    location: {
      city: 'Barcelona',
      country: 'Spain',
      coordinates: { lat: 41.3851, lng: 2.1734 }
    },
    images: [
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2227832/pexels-photo-2227832.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    price: 220,
    rating: 4.6,
    reviewCount: 203,
    propertyType: 'apartment',
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    amenities: ['WiFi', 'Beach access', 'Air conditioning', 'Balcony', 'Kitchen'],
    host: {
      id: 'h4',
      name: 'Carlos Rodriguez',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100',
      isSuperhost: true,
      joinedDate: '2019'
    },
    description: 'Modern beachfront apartment with stunning Mediterranean views. Located in Barceloneta, just steps from the beach and vibrant nightlife.',
    houseRules: ['No smoking', 'No parties', 'Beach towels provided'],
    cancellationPolicy: 'strict',
    instantBook: false,
    isNew: false
  },
  {
    id: '5',
    title: 'Mountain Cabin Retreat in Aspen',
    location: {
      city: 'Aspen',
      country: 'United States',
      coordinates: { lat: 39.1911, lng: -106.8175 }
    },
    images: [
      'https://images.pexels.com/photos/1643389/pexels-photo-1643389.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    price: 380,
    rating: 4.9,
    reviewCount: 94,
    propertyType: 'cabin',
    bedrooms: 3,
    bathrooms: 2,
    guests: 8,
    amenities: ['WiFi', 'Hot tub', 'Fireplace', 'Ski storage', 'Mountain view', 'Parking'],
    host: {
      id: 'h5',
      name: 'Sarah Johnson',
      avatar: 'https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg?auto=compress&cs=tinysrgb&w=100',
      isSuperhost: true,
      joinedDate: '2017'
    },
    description: 'Luxurious mountain cabin with breathtaking views of the Rocky Mountains. Perfect for skiing in winter and hiking in summer. Features a private hot tub and cozy fireplace.',
    houseRules: ['No smoking', 'No pets', 'Quiet hours after 9 PM'],
    cancellationPolicy: 'moderate',
    instantBook: true,
    isNew: false
  },
  {
    id: '6',
    title: 'Historic Townhouse in Paris',
    location: {
      city: 'Paris',
      country: 'France',
      coordinates: { lat: 48.8566, lng: 2.3522 }
    },
    images: [
      'https://images.pexels.com/photos/1571461/pexels-photo-1571461.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2227832/pexels-photo-2227832.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    price: 320,
    rating: 4.7,
    reviewCount: 178,
    propertyType: 'townhouse',
    bedrooms: 2,
    bathrooms: 2,
    guests: 4,
    amenities: ['WiFi', 'Kitchen', 'Courtyard', 'Historic features', 'Central location'],
    host: {
      id: 'h6',
      name: 'Pierre Dubois',
      avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=100',
      isSuperhost: false,
      joinedDate: '2021'
    },
    description: '18th-century townhouse in the Marais district. Experience authentic Parisian living with modern amenities. Walking distance to Notre-Dame and the Louvre.',
    houseRules: ['No smoking', 'Respect historic features', 'Quiet building'],
    cancellationPolicy: 'flexible',
    instantBook: false,
    isNew: true
  }
];

export const featuredProperties = sampleProperties.slice(0, 3);
export const newProperties = sampleProperties.filter(p => p.isNew);