import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();

// Security middleware
app.use(helmet());
app.use(compression());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// CORS configuration
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:3001', 
    'http://localhost:3002',
    'http://localhost:5173',
    process.env.FRONTEND_URL
  ].filter(Boolean),
  credentials: true
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Student Accommodation API is running',
    timestamp: new Date().toISOString(),
    note: 'Running without database - install MongoDB to enable full functionality'
  });
});

// Sample data endpoints (for testing without database)
app.get('/api/properties', (req, res) => {
  const sampleProperties = [
    {
      id: 1,
      title: "The Urban Refuge",
      location: "Near University Campus",
      price: 28500,
      bedrooms: 3,
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
      amenities: ["WiFi", "Gym", "Kitchen", "Bathroom", "Parking", "Bedroom"],
      ribbon: "Best Match",
      description: "Welcome to The Urban Refuge, a modern student accommodation designed for comfort and convenience."
    },
    {
      id: 2,
      title: "Campus View Residency",
      location: "5 min from University",
      price: 22000,
      bedrooms: 3,
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
      amenities: ["WiFi", "Study Room", "Laundry", "Security", "Parking", "Bedroom"],
      description: "A cozy student residence with excellent campus connectivity and modern amenities."
    }
  ];
  
  res.json({
    success: true,
    count: sampleProperties.length,
    data: sampleProperties
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    ...(process.env.NODE_ENV === 'development' && { error: err.message })
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
  console.log(`📡 API Health Check: http://localhost:${PORT}/api/health`);
  console.log(`🏠 Sample Properties: http://localhost:${PORT}/api/properties`);
  console.log(`\n⚠️  Note: Running without database. Install MongoDB for full functionality.`);
  console.log(`📖 To install MongoDB:`);
  console.log(`   1. Download from: https://www.mongodb.com/try/download/community`);
  console.log(`   2. Install with default settings`);
  console.log(`   3. Start MongoDB service`);
  console.log(`   4. Run: npm run dev (instead of node server-simple.js)`);
});
