import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Property from '../models/Property.js';
import Booking from '../models/Booking.js';
import Review from '../models/Review.js';

// Load environment variables
dotenv.config();

// Sample data
const sampleUsers = [
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    phone: '+1234567890',
    university: 'University of Technology',
    studentId: 'STU001',
    accommodationType: 'Hostel',
    budget: 25000,
    role: 'student',
    isVerified: true
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    phone: '+1234567891',
    university: 'State University',
    studentId: 'STU002',
    accommodationType: 'Apartment',
    budget: 35000,
    role: 'student',
    isVerified: true
  },
  {
    name: 'Mike Johnson',
    email: 'mike@example.com',
    password: 'password123',
    phone: '+1234567892',
    university: 'City College',
    studentId: 'STU003',
    accommodationType: 'Shared Room',
    budget: 20000,
    role: 'student',
    isVerified: true
  },
  {
    name: 'Sarah Wilson',
    email: 'sarah@example.com',
    password: 'password123',
    phone: '+1234567893',
    university: 'Metro University',
    studentId: 'STU004',
    accommodationType: 'Private Room',
    budget: 40000,
    role: 'student',
    isVerified: true
  },
  {
    name: 'David Brown',
    email: 'david@landlord.com',
    password: 'password123',
    phone: '+1234567894',
    university: 'N/A',
    studentId: 'N/A',
    accommodationType: 'N/A',
    budget: 0,
    role: 'landlord',
    isVerified: true
  },
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123',
    phone: '+1234567895',
    university: 'N/A',
    studentId: 'N/A',
    accommodationType: 'N/A',
    budget: 0,
    role: 'admin',
    isVerified: true
  }
];

const sampleProperties = [
  {
    title: 'The Urban Refuge',
    description: 'Welcome to The Urban Refuge, a modern student accommodation designed for comfort and convenience. This beautifully furnished 3-bedroom apartment offers the perfect blend of style and functionality for university students.',
    fullDescription: [
      'Welcome to The Urban Refuge, a modern student accommodation designed for comfort and convenience. This beautifully furnished 3-bedroom apartment offers the perfect blend of style and functionality for university students.',
      'Located just 5 minutes from the university campus, this property provides easy access to academic buildings, libraries, and student facilities. The apartment features spacious bedrooms, a fully equipped kitchen, and a comfortable living area perfect for studying and relaxation.',
      'Our modern amenities include high-speed internet, on-site fitness center, laundry facilities, and 24/7 security to ensure your safety and peace of mind. The building also features a rooftop garden where you can unwind after a long day of classes.',
      'The Urban Refuge is more than just accommodation - it\'s a community where students can thrive academically and socially. Join our vibrant student community and make this your home away from home.'
    ],
    location: {
      address: '123 University Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400001',
      coordinates: {
        latitude: 19.0760,
        longitude: 72.8777
      }
    },
    price: 28500,
    bedrooms: 3,
    bathrooms: 2,
    maxOccupants: 6,
    propertyType: 'Hostel',
    amenities: [
      { name: 'High-Speed Wi-Fi', icon: '📶', description: 'Unlimited internet access' },
      { name: 'Fitness Center', icon: '🏋️', description: '24/7 gym access' },
      { name: 'Fully Equipped Kitchen', icon: '🍳', description: 'Modern kitchen appliances' },
      { name: 'Laundry Facilities', icon: '🧺', description: 'On-site laundry' },
      { name: 'Parking Available', icon: '🅿️', description: 'Secure parking space' },
      { name: '24/7 Security', icon: '🔒', description: 'Round-the-clock security' }
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
        alt: 'Modern student accommodation exterior',
        isPrimary: true
      },
      {
        url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
        alt: 'Spacious living room',
        isPrimary: false
      }
    ],
    availability: {
      isAvailable: true,
      availableFrom: new Date(),
      availableUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) // 1 year from now
    },
    rules: [
      'No smoking allowed',
      'No pets allowed',
      'No parties after 10 PM',
      'Keep common areas clean',
      'Respect other residents'
    ],
    policies: {
      cancellation: 'Free cancellation up to 24 hours before check-in',
      checkIn: '3:00 PM',
      checkOut: '11:00 AM',
      smoking: false,
      pets: false,
      parties: false
    },
    features: {
      furnished: true,
      airConditioning: true,
      heating: true,
      parking: true,
      laundry: true,
      internet: true,
      security: true
    },
    isFeatured: true,
    ribbon: 'Best Match',
    tags: ['modern', 'campus', 'furnished', 'secure']
  },
  {
    title: 'Campus View Residency',
    description: 'A cozy student residence with excellent campus connectivity and modern amenities.',
    fullDescription: [
      'Campus View Residency offers comfortable living spaces with stunning views of the university campus.',
      'Located just 5 minutes walk from the main university entrance, this property provides easy access to all academic facilities.',
      'The residence features modern amenities and a friendly community atmosphere perfect for students.'
    ],
    location: {
      address: '456 Campus Road',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400002',
      coordinates: {
        latitude: 19.0760,
        longitude: 72.8777
      }
    },
    price: 22000,
    bedrooms: 3,
    bathrooms: 2,
    maxOccupants: 6,
    propertyType: 'Hostel',
    amenities: [
      { name: 'WiFi', icon: '📶', description: 'High-speed internet' },
      { name: 'Study Room', icon: '📚', description: 'Quiet study space' },
      { name: 'Laundry', icon: '🧺', description: 'Laundry facilities' },
      { name: 'Security', icon: '🔒', description: '24/7 security' },
      { name: 'Parking', icon: '🅿️', description: 'Parking available' }
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
        alt: 'Campus view residence',
        isPrimary: true
      }
    ],
    availability: {
      isAvailable: true,
      availableFrom: new Date(),
      availableUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
    },
    rules: ['No smoking', 'No pets', 'Keep noise levels low'],
    policies: {
      cancellation: 'Free cancellation up to 48 hours before check-in',
      checkIn: '2:00 PM',
      checkOut: '12:00 PM',
      smoking: false,
      pets: false,
      parties: false
    },
    features: {
      furnished: true,
      airConditioning: false,
      heating: true,
      parking: true,
      laundry: true,
      internet: true,
      security: true
    },
    tags: ['campus', 'affordable', 'study']
  },
  {
    title: 'Student Hub Apartments',
    description: 'Premium student accommodation in the heart of the city with luxury amenities.',
    fullDescription: [
      'Student Hub Apartments offers premium living experience with luxury amenities and modern facilities.',
      'Located in the heart of the city, this property provides easy access to shopping, dining, and entertainment.',
      'The apartments feature modern design, high-end appliances, and premium finishes throughout.'
    ],
    location: {
      address: '789 Downtown Avenue',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400003',
      coordinates: {
        latitude: 19.0760,
        longitude: 72.8777
      }
    },
    price: 35000,
    bedrooms: 4,
    bathrooms: 3,
    maxOccupants: 8,
    propertyType: 'Apartment',
    amenities: [
      { name: 'WiFi', icon: '📶', description: 'High-speed internet' },
      { name: 'Gym', icon: '🏋️', description: 'Fitness center' },
      { name: 'Pool', icon: '🏊', description: 'Swimming pool' },
      { name: 'Cafeteria', icon: '🍽️', description: 'On-site dining' },
      { name: 'Parking', icon: '🅿️', description: 'Underground parking' }
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop',
        alt: 'Luxury apartment building',
        isPrimary: true
      }
    ],
    availability: {
      isAvailable: true,
      availableFrom: new Date(),
      availableUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
    },
    rules: ['No smoking', 'No pets', 'Respect building rules'],
    policies: {
      cancellation: 'Free cancellation up to 7 days before check-in',
      checkIn: '4:00 PM',
      checkOut: '11:00 AM',
      smoking: false,
      pets: false,
      parties: false
    },
    features: {
      furnished: true,
      airConditioning: true,
      heating: true,
      parking: true,
      laundry: true,
      internet: true,
      security: true
    },
    isFeatured: true,
    ribbon: 'New',
    tags: ['luxury', 'downtown', 'premium', 'modern']
  }
];

// Connect to database
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

// Clear existing data
const clearData = async () => {
  try {
    await Review.deleteMany({});
    await Booking.deleteMany({});
    await Property.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};

// Seed users
const seedUsers = async () => {
  try {
    const users = await User.insertMany(sampleUsers);
    console.log(`Seeded ${users.length} users`);
    return users;
  } catch (error) {
    console.error('Error seeding users:', error);
  }
};

// Seed properties
const seedProperties = async (users) => {
  try {
    const landlord = users.find(user => user.role === 'landlord');
    const propertiesWithLandlord = sampleProperties.map(property => ({
      ...property,
      landlord: landlord._id
    }));
    
    const properties = await Property.insertMany(propertiesWithLandlord);
    console.log(`Seeded ${properties.length} properties`);
    return properties;
  } catch (error) {
    console.error('Error seeding properties:', error);
  }
};

// Seed bookings
const seedBookings = async (users, properties) => {
  try {
    const students = users.filter(user => user.role === 'student');
    const sampleBookings = [
      {
        property: properties[0]._id,
        user: students[0]._id,
        landlord: properties[0].landlord,
        checkIn: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        checkOut: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        duration: 7,
        totalAmount: 28500 * 7,
        status: 'confirmed',
        paymentStatus: 'paid',
        guests: { adults: 2, children: 0 },
        contactInfo: {
          phone: students[0].phone,
          email: students[0].email
        }
      },
      {
        property: properties[1]._id,
        user: students[1]._id,
        landlord: properties[1].landlord,
        checkIn: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        checkOut: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 21 days from now
        duration: 7,
        totalAmount: 22000 * 7,
        status: 'pending',
        paymentStatus: 'pending',
        guests: { adults: 1, children: 0 },
        contactInfo: {
          phone: students[1].phone,
          email: students[1].email
        }
      }
    ];

    const bookings = await Booking.insertMany(sampleBookings);
    console.log(`Seeded ${bookings.length} bookings`);
    return bookings;
  } catch (error) {
    console.error('Error seeding bookings:', error);
  }
};

// Seed reviews
const seedReviews = async (users, properties, bookings) => {
  try {
    const sampleReviews = [
      {
        property: properties[0]._id,
        user: users[0]._id,
        booking: bookings[0]._id,
        rating: 5,
        title: 'Excellent accommodation!',
        comment: 'The Urban Refuge exceeded my expectations. Clean, modern, and perfectly located near campus. The amenities are top-notch and the landlord is very responsive.',
        aspects: {
          cleanliness: 5,
          location: 5,
          value: 4,
          amenities: 5,
          communication: 5
        }
      }
    ];

    const reviews = await Review.insertMany(sampleReviews);
    console.log(`Seeded ${reviews.length} reviews`);
    return reviews;
  } catch (error) {
    console.error('Error seeding reviews:', error);
  }
};

// Main seeding function
const seedDatabase = async () => {
  try {
    await connectDB();
    await clearData();
    
    const users = await seedUsers();
    const properties = await seedProperties(users);
    const bookings = await seedBookings(users, properties);
    const reviews = await seedReviews(users, properties, bookings);
    
    console.log('Database seeding completed successfully!');
    console.log(`Created: ${users.length} users, ${properties.length} properties, ${bookings.length} bookings, ${reviews.length} reviews`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeding if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase();
}

export default seedDatabase;
