import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { config } from '../config/environment.js';
import User from '../models/User.js';
import Booking from '../models/Booking.js';
import Review from '../models/Review.js';
import Room from '../models/Room.js';

const seedUsers = async () => {
  try {
    // Connect to database
    await mongoose.connect(config.mongodb.uri);
    console.log('Connected to MongoDB');

    // Clear existing users, bookings, and reviews (but keep rooms)
    await User.deleteMany({});
    await Booking.deleteMany({});
    await Review.deleteMany({});
    console.log('Cleared existing users, bookings, and reviews');

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // Create Admin User
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@luxuryphhotel.com',
      password: hashedPassword,
      role: 'admin',
    });
    console.log('✓ Created admin user');

    // Create Customer Users
    const customer1 = await User.create({
      name: 'John Smith',
      email: 'john.smith@example.com',
      password: hashedPassword,
      role: 'guest',
    });
    console.log('✓ Created customer user 1');

    const customer2 = await User.create({
      name: 'Sarah Johnson',
      email: 'sarah.johnson@example.com',
      password: hashedPassword,
      role: 'guest',
    });
    console.log('✓ Created customer user 2');

    // Get rooms for bookings
    const rooms = await Room.find();
    if (rooms.length === 0) {
      console.log('⚠ No rooms found. Please run seedRooms.ts first.');
      process.exit(1);
    }

    // Create sample bookings
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);
    const nextMonth = new Date(today);
    nextMonth.setDate(nextMonth.getDate() + 30);

    // Booking 1: Confirmed booking for customer1
    const booking1 = await Booking.create({
      user: customer1._id,
      room: rooms[0]._id,
      checkIn: tomorrow,
      checkOut: nextWeek,
      guests: 2,
      totalPrice: rooms[0].price * 6,
      status: 'confirmed',
      guestInfo: {
        firstName: 'John',
        lastName: 'Smith',
        email: 'john.smith@example.com',
        phone: '+63 912 345 6789',
      },
      paymentInfo: {
        cardNumber: '**** **** **** 1234',
        cardHolder: 'John Smith',
        expiryDate: '12/25',
        cvv: '***',
      },
    });
    console.log('✓ Created confirmed booking for customer1');

    // Booking 2: Pending booking for customer1
    const booking2 = await Booking.create({
      user: customer1._id,
      room: rooms[1]._id,
      checkIn: nextMonth,
      checkOut: new Date(nextMonth.getTime() + 3 * 24 * 60 * 60 * 1000),
      guests: 2,
      totalPrice: rooms[1].price * 3,
      status: 'pending',
      guestInfo: {
        firstName: 'John',
        lastName: 'Smith',
        email: 'john.smith@example.com',
        phone: '+63 912 345 6789',
      },
    });
    console.log('✓ Created pending booking for customer1');

    // Booking 3: Completed booking for customer2
    const pastCheckIn = new Date(today);
    pastCheckIn.setDate(pastCheckIn.getDate() - 10);
    const pastCheckOut = new Date(today);
    pastCheckOut.setDate(pastCheckOut.getDate() - 7);

    const booking3 = await Booking.create({
      user: customer2._id,
      room: rooms[2]._id,
      checkIn: pastCheckIn,
      checkOut: pastCheckOut,
      guests: 2,
      totalPrice: rooms[2].price * 3,
      status: 'completed',
      guestInfo: {
        firstName: 'Sarah',
        lastName: 'Johnson',
        email: 'sarah.johnson@example.com',
        phone: '+63 987 654 3210',
      },
      paymentInfo: {
        cardNumber: '**** **** **** 5678',
        cardHolder: 'Sarah Johnson',
        expiryDate: '06/26',
        cvv: '***',
      },
    });
    console.log('✓ Created completed booking for customer2');

    // Booking 4: Confirmed booking for customer2
    const booking4 = await Booking.create({
      user: customer2._id,
      room: rooms[3]._id,
      checkIn: nextWeek,
      checkOut: new Date(nextWeek.getTime() + 5 * 24 * 60 * 60 * 1000),
      guests: 3,
      totalPrice: rooms[3].price * 5,
      status: 'confirmed',
      guestInfo: {
        firstName: 'Sarah',
        lastName: 'Johnson',
        email: 'sarah.johnson@example.com',
        phone: '+63 987 654 3210',
      },
    });
    console.log('✓ Created confirmed booking for customer2');

    // Create sample reviews
    const review1 = await Review.create({
      user: customer2._id,
      room: rooms[2]._id,
      rating: 5,
      comment: 'Absolutely amazing experience! The room was luxurious, the service was impeccable, and the views were breathtaking. Highly recommend!',
      guestName: 'Sarah Johnson',
      guestEmail: 'sarah.johnson@example.com',
    });
    console.log('✓ Created review 1');

    const review2 = await Review.create({
      user: customer1._id,
      room: rooms[0]._id,
      rating: 4,
      comment: 'Great stay overall. The room was clean and comfortable. The staff was very helpful. Would stay again.',
      guestName: 'John Smith',
      guestEmail: 'john.smith@example.com',
    });
    console.log('✓ Created review 2');

    const review3 = await Review.create({
      room: rooms[1]._id,
      rating: 5,
      comment: 'Perfect location and excellent amenities. The breakfast was delicious and the spa services were top-notch.',
      guestName: 'Anonymous Guest',
      guestEmail: 'guest@example.com',
    });
    console.log('✓ Created review 3');

    console.log('\n✅ Database seeded successfully!\n');
    console.log('═══════════════════════════════════════════════════════════');
    console.log('📋 TEST CREDENTIALS');
    console.log('═══════════════════════════════════════════════════════════\n');
    console.log('👑 ADMIN ACCOUNT:');
    console.log('   Email: admin@luxuryphhotel.com');
    console.log('   Password: password123');
    console.log('   Role: admin\n');
    console.log('👤 CUSTOMER ACCOUNT 1:');
    console.log('   Email: john.smith@example.com');
    console.log('   Password: password123');
    console.log('   Role: guest');
    console.log('   Bookings: 2 (1 confirmed, 1 pending)\n');
    console.log('👤 CUSTOMER ACCOUNT 2:');
    console.log('   Email: sarah.johnson@example.com');
    console.log('   Password: password123');
    console.log('   Role: guest');
    console.log('   Bookings: 2 (1 completed, 1 confirmed)');
    console.log('   Reviews: 1\n');
    console.log('═══════════════════════════════════════════════════════════\n');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedUsers();

