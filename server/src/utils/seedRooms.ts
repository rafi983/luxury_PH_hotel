import mongoose from 'mongoose';
import { config } from '../config/environment.js';
import Room from '../models/Room.js';

const rooms = [
  {
    name: 'Deluxe Suite',
    description: 'Spacious and elegantly appointed, our Deluxe Suites offer stunning city views and premium amenities. Perfect for extended stays or those seeking extra comfort.',
    type: 'suite',
    price: 450,
    capacity: 2,
    size: '65 sqm',
    beds: 'King Bed',
    amenities: ['City View', 'Marble Bathroom', 'Separate Living Area', 'Premium Toiletries', 'Minibar', '24/7 Room Service'],
    highlights: ['Spacious 65 sqm suite', 'Floor-to-ceiling windows', 'Premium bedding'],
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2070',
    ],
    availability: true,
  },
  {
    name: 'Presidential Suite',
    description: 'The ultimate in luxury accommodation. Our Presidential Suite features a private terrace, separate living and dining areas, and dedicated butler service. An unparalleled experience of sophistication and comfort.',
    type: 'suite',
    price: 1200,
    capacity: 4,
    size: '150 sqm',
    beds: 'King Bed + Sofa Bed',
    amenities: ['Private Terrace', 'Butler Service', 'Separate Dining Room', 'Private Bar', 'Jacuzzi', 'Premium Views', 'Personalized Service'],
    highlights: ['Private outdoor terrace', 'Dedicated butler service', 'Premium panoramic views'],
    images: [
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074',
    ],
    availability: true,
  },
  {
    name: 'Executive Room',
    description: 'Elegant and comfortable, our Executive Rooms provide a serene retreat with modern amenities and thoughtful touches for a relaxing stay.',
    type: 'standard',
    price: 320,
    capacity: 2,
    size: '40 sqm',
    beds: 'Queen Bed',
    amenities: ['Work Desk', 'High-Speed Wi-Fi', 'Rain Shower', 'Coffee Maker', 'Soundproofing'],
    highlights: ['Modern design', 'Comfortable workspace', 'Quiet environment'],
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070',
      'https://images.unsplash.com/photo-1590490359898-e92d7d261170?q=80&w=2070',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2070',
    ],
    availability: true,
  },
  {
    name: 'Ocean View Suite',
    description: "Wake up to breathtaking ocean views in our luxurious Ocean View Suites. Featuring a private balcony and spacious interiors, it's perfect for a tranquil escape.",
    type: 'suite',
    price: 650,
    capacity: 3,
    size: '70 sqm',
    beds: 'King Bed + Sofa Bed',
    amenities: ['Ocean View', 'Private Balcony', 'Separate Living Area', 'Walk-in Closet', 'Espresso Machine'],
    highlights: ['Stunning ocean panorama', 'Private outdoor space', 'Luxurious comfort'],
    images: [
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1949',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2070',
    ],
    availability: true,
  },
  {
    name: 'Junior Suite',
    description: 'A charming and intimate suite offering a blend of comfort and style. Ideal for couples seeking a romantic getaway with all the essential luxuries.',
    type: 'suite',
    price: 520,
    capacity: 2,
    size: '55 sqm',
    beds: 'Queen Bed',
    amenities: ['Cozy Living Space', 'King Bed', 'Luxury Linens', 'Smart TV', 'Complimentary Breakfast'],
    highlights: ['Intimate and stylish', 'Perfect for couples', 'Thoughtful amenities'],
    images: [
      'https://images.unsplash.com/photo-1592595896555-c38720727116?q=80&w=2070',
      'https://images.unsplash.com/photo-1596394533928-a8732f52f92c?q=80&w=2070',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2070',
    ],
    availability: true,
  },
  {
    name: 'Grand Deluxe Room',
    description: 'Experience elevated comfort in our Grand Deluxe Rooms, featuring enhanced space and premium finishes throughout.',
    type: 'deluxe',
    price: 380,
    capacity: 2,
    size: '48 sqm',
    beds: 'King Bed',
    amenities: ['Premium Views', 'Spacious Layout', 'Marble Bathroom', 'Premium Toiletries', 'Minibar', 'Smart TV'],
    highlights: ['Enhanced space', 'Premium finishes', 'Modern amenities'],
    images: [
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2070',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2070',
    ],
    availability: true,
  },
];

const seedDatabase = async () => {
  try {
    // Connect to database
    await mongoose.connect(config.mongodb.uri);
    console.log('Connected to MongoDB');

    // Clear existing rooms
    await Room.deleteMany({});
    console.log('Cleared existing rooms');

    // Insert seed data
    await Room.insertMany(rooms);
    console.log(`Seeded ${rooms.length} rooms successfully`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

