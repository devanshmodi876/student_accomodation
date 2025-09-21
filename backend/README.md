# Student Accommodation App - Backend API

A comprehensive backend API for a student accommodation platform built with Node.js, Express, and MongoDB.

## Features

- **User Management**: Registration, authentication, profile management
- **Property Management**: CRUD operations for properties with advanced filtering
- **Booking System**: Complete booking and reservation management
- **Review System**: Property reviews and ratings
- **File Upload**: Image upload using Cloudinary
- **Email Notifications**: Automated email notifications
- **Search & Filtering**: Advanced search with multiple filters
- **Security**: JWT authentication, rate limiting, input validation

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer + Cloudinary
- **Email**: Nodemailer
- **Validation**: Express-validator
- **Security**: Helmet, CORS, Rate Limiting

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/password` - Change password

### Properties
- `GET /api/properties` - Get all properties with filtering
- `GET /api/properties/:id` - Get single property
- `POST /api/properties` - Create new property (Landlord/Admin)
- `PUT /api/properties/:id` - Update property (Landlord/Admin)
- `DELETE /api/properties/:id` - Delete property (Landlord/Admin)
- `GET /api/properties/featured` - Get featured properties
- `POST /api/properties/search` - Advanced search

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/favorites` - Get user favorites
- `POST /api/users/favorites/:propertyId` - Add to favorites
- `DELETE /api/users/favorites/:propertyId` - Remove from favorites
- `GET /api/users/bookings` - Get user bookings
- `GET /api/users/dashboard` - Get user dashboard

### Bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings` - Get user bookings
- `GET /api/bookings/:id` - Get single booking
- `PUT /api/bookings/:id/status` - Update booking status
- `PUT /api/bookings/:id/cancel` - Cancel booking
- `POST /api/bookings/:id/messages` - Add message to booking

### Reviews
- `POST /api/reviews` - Create review
- `GET /api/reviews/property/:propertyId` - Get property reviews
- `GET /api/reviews/user` - Get user reviews
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review
- `POST /api/reviews/:id/helpful` - Mark review as helpful

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd student-accommodation-app/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/student-accommodation
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRE=7d
   CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
   CLOUDINARY_API_KEY=your-cloudinary-api-key
   CLOUDINARY_API_SECRET=your-cloudinary-api-secret
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   FRONTEND_URL=http://localhost:5173
   ```

4. **Database Setup**
   - Install MongoDB locally or use MongoDB Atlas
   - Update `MONGODB_URI` in your `.env` file

5. **Cloudinary Setup** (for image uploads)
   - Create a Cloudinary account
   - Get your cloud name, API key, and API secret
   - Update the Cloudinary variables in your `.env` file

6. **Email Setup** (for notifications)
   - Configure your email service (Gmail example provided)
   - Update the email variables in your `.env` file

## Running the Application

1. **Development Mode**
   ```bash
   npm run dev
   ```

2. **Production Mode**
   ```bash
   npm start
   ```

3. **Seed Database** (Optional)
   ```bash
   npm run seed
   ```

## API Documentation

### Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

### Response Format

All API responses follow this format:
```json
{
  "success": true/false,
  "message": "Response message",
  "data": {}, // Response data (if any)
  "errors": [] // Validation errors (if any)
}
```

### Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

### Pagination

List endpoints support pagination:
```json
{
  "success": true,
  "count": 10,
  "total": 100,
  "pagination": {
    "currentPage": 1,
    "totalPages": 10,
    "hasNextPage": true,
    "hasPrevPage": false,
    "limit": 10
  },
  "data": []
}
```

## Database Models

### User
- Personal information (name, email, phone)
- University details (university, student ID)
- Preferences (accommodation type, budget, amenities)
- Role-based access (student, landlord, admin)

### Property
- Basic information (title, description, location)
- Pricing and capacity (price, bedrooms, max occupants)
- Amenities and features
- Availability and policies
- Images and media

### Booking
- Property and user references
- Dates and duration
- Payment information
- Status tracking
- Guest information
- Communication messages

### Review
- Property and user references
- Rating and comments
- Aspect-based ratings
- Helpful votes
- Landlord responses

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt for password security
- **Input Validation**: Express-validator for request validation
- **Rate Limiting**: Prevent API abuse
- **CORS**: Cross-origin resource sharing configuration
- **Helmet**: Security headers
- **Data Sanitization**: Prevent injection attacks

## Testing

Run tests using Jest:
```bash
npm test
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email support@studentaccommodation.com or create an issue in the repository.
