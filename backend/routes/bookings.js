import express from 'express';
import { body, validationResult } from 'express-validator';
import Booking from '../models/Booking.js';
import Property from '../models/Property.js';
import User from '../models/User.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
router.post('/', protect, [
  body('property')
    .notEmpty()
    .withMessage('Property ID is required'),
  body('checkIn')
    .isISO8601()
    .withMessage('Check-in date must be valid'),
  body('checkOut')
    .isISO8601()
    .withMessage('Check-out date must be valid'),
  body('guests.adults')
    .isInt({ min: 1, max: 10 })
    .withMessage('Adults must be between 1 and 10'),
  body('guests.children')
    .optional()
    .isInt({ min: 0, max: 5 })
    .withMessage('Children must be between 0 and 5'),
  body('contactInfo.phone')
    .notEmpty()
    .withMessage('Phone number is required'),
  body('contactInfo.email')
    .isEmail()
    .withMessage('Valid email is required'),
  body('specialRequests')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Special requests cannot exceed 500 characters')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { property, checkIn, checkOut, guests, contactInfo, specialRequests } = req.body;

    // Validate dates
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const today = new Date();

    if (checkInDate < today) {
      return res.status(400).json({
        success: false,
        message: 'Check-in date cannot be in the past'
      });
    }

    if (checkOutDate <= checkInDate) {
      return res.status(400).json({
        success: false,
        message: 'Check-out date must be after check-in date'
      });
    }

    // Get property details
    const propertyData = await Property.findById(property);
    if (!propertyData) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    if (!propertyData.isActive || !propertyData.availability.isAvailable) {
      return res.status(400).json({
        success: false,
        message: 'Property is not available for booking'
      });
    }

    // Check if property can accommodate the number of guests
    if (guests.adults > propertyData.maxOccupants) {
      return res.status(400).json({
        success: false,
        message: `Property can only accommodate ${propertyData.maxOccupants} people`
      });
    }

    // Check for existing bookings that overlap
    const existingBooking = await Booking.findOne({
      property,
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        {
          checkIn: { $lte: checkInDate },
          checkOut: { $gt: checkInDate }
        },
        {
          checkIn: { $lt: checkOutDate },
          checkOut: { $gte: checkOutDate }
        },
        {
          checkIn: { $gte: checkInDate },
          checkOut: { $lte: checkOutDate }
        }
      ]
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: 'Property is not available for the selected dates'
      });
    }

    // Calculate total amount
    const duration = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
    const totalAmount = propertyData.price * duration;

    // Create booking
    const bookingData = {
      property,
      user: req.user.id,
      landlord: propertyData.landlord,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      duration,
      totalAmount,
      guests,
      contactInfo,
      specialRequests,
      paymentStatus: 'pending'
    };

    const booking = await Booking.create(bookingData);

    // Populate the booking with property and user details
    await booking.populate([
      { path: 'property', select: 'title location price images landlord' },
      { path: 'user', select: 'name email phone' },
      { path: 'landlord', select: 'name email phone' }
    ]);

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: booking
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating booking'
    });
  }
});

// @desc    Get all bookings for user
// @route   GET /api/bookings
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const status = req.query.status;

    const filter = { user: req.user.id };
    if (status) {
      filter.status = status;
    }

    const bookings = await Booking.find(filter)
      .populate('property', 'title location price images')
      .populate('landlord', 'name email phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Booking.countDocuments(filter);

    res.json({
      success: true,
      count: bookings.length,
      total,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page < Math.ceil(total / limit),
        hasPrevPage: page > 1,
        limit
      },
      data: bookings
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching bookings'
    });
  }
});

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('property', 'title location price images amenities features')
      .populate('user', 'name email phone')
      .populate('landlord', 'name email phone');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user owns the booking or is landlord/admin
    if (booking.user._id.toString() !== req.user.id && 
        booking.landlord._id.toString() !== req.user.id && 
        req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this booking'
      });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching booking'
    });
  }
});

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private
router.put('/:id/status', protect, [
  body('status')
    .isIn(['pending', 'confirmed', 'cancelled', 'completed'])
    .withMessage('Invalid status'),
  body('reason')
    .optional()
    .isLength({ max: 200 })
    .withMessage('Reason cannot exceed 200 characters')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { status, reason } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check authorization
    const isUser = booking.user.toString() === req.user.id;
    const isLandlord = booking.landlord.toString() === req.user.id;
    const isAdmin = req.user.role === 'admin';

    if (!isUser && !isLandlord && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this booking'
      });
    }

    // Validate status transitions
    const currentStatus = booking.status;
    const validTransitions = {
      pending: ['confirmed', 'cancelled'],
      confirmed: ['cancelled', 'completed'],
      cancelled: [],
      completed: [],
      expired: []
    };

    if (!validTransitions[currentStatus]?.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Cannot change status from ${currentStatus} to ${status}`
      });
    }

    // Update booking
    booking.status = status;
    
    if (status === 'cancelled') {
      booking.cancellation = {
        ...booking.cancellation,
        cancelledAt: new Date(),
        cancelledBy: isUser ? 'user' : (isLandlord ? 'landlord' : 'admin'),
        reason: reason || 'No reason provided'
      };
    }

    await booking.save();

    res.json({
      success: true,
      message: 'Booking status updated successfully',
      data: booking
    });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating booking status'
    });
  }
});

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
router.put('/:id/cancel', protect, [
  body('reason')
    .optional()
    .isLength({ max: 200 })
    .withMessage('Reason cannot exceed 200 characters')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { reason } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user owns the booking
    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this booking'
      });
    }

    // Check if booking can be cancelled
    if (!booking.canBeCancelled()) {
      return res.status(400).json({
        success: false,
        message: 'Booking cannot be cancelled at this time'
      });
    }

    // Update booking
    booking.status = 'cancelled';
    booking.cancellation = {
      ...booking.cancellation,
      cancelledAt: new Date(),
      cancelledBy: 'user',
      reason: reason || 'Cancelled by user'
    };

    await booking.save();

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: booking
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while cancelling booking'
    });
  }
});

// @desc    Get landlord bookings
// @route   GET /api/bookings/landlord/all
// @access  Private (Landlord/Admin)
router.get('/landlord/all', protect, authorize('landlord', 'admin'), async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const status = req.query.status;

    const filter = { landlord: req.user.id };
    if (status) {
      filter.status = status;
    }

    const bookings = await Booking.find(filter)
      .populate('property', 'title location price images')
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Booking.countDocuments(filter);

    res.json({
      success: true,
      count: bookings.length,
      total,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page < Math.ceil(total / limit),
        hasPrevPage: page > 1,
        limit
      },
      data: bookings
    });
  } catch (error) {
    console.error('Get landlord bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching landlord bookings'
    });
  }
});

// @desc    Add message to booking
// @route   POST /api/bookings/:id/messages
// @access  Private
router.post('/:id/messages', protect, [
  body('message')
    .notEmpty()
    .isLength({ max: 1000 })
    .withMessage('Message is required and cannot exceed 1000 characters')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { message } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user is involved in the booking
    const isUser = booking.user.toString() === req.user.id;
    const isLandlord = booking.landlord.toString() === req.user.id;

    if (!isUser && !isLandlord && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to send messages for this booking'
      });
    }

    // Add message
    booking.messages.push({
      sender: req.user.id,
      message,
      timestamp: new Date()
    });

    await booking.save();

    res.json({
      success: true,
      message: 'Message sent successfully',
      data: booking.messages[booking.messages.length - 1]
    });
  } catch (error) {
    console.error('Add message error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while sending message'
    });
  }
});

// @desc    Get booking statistics
// @route   GET /api/bookings/stats
// @access  Private
router.get('/stats', protect, async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;

    // Get booking stats
    const stats = await Booking.getStats(userId, 'user');

    // If user is landlord, get landlord stats too
    let landlordStats = {};
    if (userRole === 'landlord' || userRole === 'admin') {
      landlordStats = await Booking.getStats(userId, 'landlord');
    }

    res.json({
      success: true,
      data: {
        userStats: stats,
        ...(Object.keys(landlordStats).length > 0 && { landlordStats })
      }
    });
  } catch (error) {
    console.error('Get booking stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching booking statistics'
    });
  }
});

export default router;
