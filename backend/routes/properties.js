import express from 'express';
import { body, validationResult, query } from 'express-validator';
import Property from '../models/Property.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// @desc    Get all properties with filtering and search
// @route   GET /api/properties
// @access  Public
router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 50 }).withMessage('Limit must be between 1 and 50'),
  query('search').optional().isString().withMessage('Search must be a string'),
  query('minPrice').optional().isNumeric().withMessage('Min price must be a number'),
  query('maxPrice').optional().isNumeric().withMessage('Max price must be a number'),
  query('bedrooms').optional().isInt({ min: 1 }).withMessage('Bedrooms must be a positive integer'),
  query('propertyType').optional().isString().withMessage('Property type must be a string'),
  query('city').optional().isString().withMessage('City must be a string'),
  query('amenities').optional().isString().withMessage('Amenities must be a string'),
  query('sortBy').optional().isIn(['price-low', 'price-high', 'newest', 'oldest', 'rating', 'popular']).withMessage('Invalid sort option')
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

    const {
      page = 1,
      limit = 10,
      search,
      minPrice,
      maxPrice,
      bedrooms,
      propertyType,
      city,
      amenities,
      sortBy = 'newest'
    } = req.query;

    // Build filter object
    const filter = { isActive: true, 'availability.isAvailable': true };

    // Search filter
    if (search) {
      filter.$text = { $search: search };
    }

    // Price filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }

    // Bedrooms filter
    if (bedrooms) {
      filter.bedrooms = parseInt(bedrooms);
    }

    // Property type filter
    if (propertyType) {
      filter.propertyType = propertyType;
    }

    // City filter
    if (city) {
      filter['location.city'] = new RegExp(city, 'i');
    }

    // Amenities filter
    if (amenities) {
      const amenityList = amenities.split(',').map(a => a.trim());
      filter['amenities.name'] = { $in: amenityList };
    }

    // Build sort object
    let sort = {};
    switch (sortBy) {
      case 'price-low':
        sort = { price: 1 };
        break;
      case 'price-high':
        sort = { price: -1 };
        break;
      case 'newest':
        sort = { createdAt: -1 };
        break;
      case 'oldest':
        sort = { createdAt: 1 };
        break;
      case 'rating':
        sort = { 'ratings.average': -1 };
        break;
      case 'popular':
        sort = { views: -1 };
        break;
      default:
        sort = { createdAt: -1 };
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const properties = await Property.find(filter)
      .populate('landlord', 'name email phone')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    // Get total count for pagination
    const total = await Property.countDocuments(filter);

    // Calculate pagination info
    const totalPages = Math.ceil(total / parseInt(limit));
    const hasNextPage = parseInt(page) < totalPages;
    const hasPrevPage = parseInt(page) > 1;

    res.json({
      success: true,
      count: properties.length,
      total,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        hasNextPage,
        hasPrevPage,
        limit: parseInt(limit)
      },
      data: properties
    });
  } catch (error) {
    console.error('Get properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching properties'
    });
  }
});

// @desc    Get single property
// @route   GET /api/properties/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('landlord', 'name email phone avatar')
      .populate({
        path: 'reviews',
        populate: {
          path: 'user',
          select: 'name avatar'
        },
        options: { sort: { createdAt: -1 }, limit: 10 }
      });

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    if (!property.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Property not available'
      });
    }

    // Increment view count
    property.views += 1;
    await property.save();

    res.json({
      success: true,
      data: property
    });
  } catch (error) {
    console.error('Get property error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching property'
    });
  }
});

// @desc    Create new property
// @route   POST /api/properties
// @access  Private (Landlord/Admin)
router.post('/', protect, authorize('landlord', 'admin'), [
  body('title')
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('Title must be between 5 and 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters'),
  body('price')
    .isNumeric()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('bedrooms')
    .isInt({ min: 1 })
    .withMessage('Bedrooms must be at least 1'),
  body('bathrooms')
    .isInt({ min: 1 })
    .withMessage('Bathrooms must be at least 1'),
  body('maxOccupants')
    .isInt({ min: 1 })
    .withMessage('Max occupants must be at least 1'),
  body('propertyType')
    .isIn(['Hostel', 'Apartment', 'House', 'Studio', 'Shared Room'])
    .withMessage('Invalid property type'),
  body('location.address')
    .trim()
    .notEmpty()
    .withMessage('Address is required'),
  body('location.city')
    .trim()
    .notEmpty()
    .withMessage('City is required'),
  body('location.state')
    .trim()
    .notEmpty()
    .withMessage('State is required'),
  body('location.zipCode')
    .trim()
    .notEmpty()
    .withMessage('Zip code is required')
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

    const propertyData = {
      ...req.body,
      landlord: req.user.id
    };

    const property = await Property.create(propertyData);

    res.status(201).json({
      success: true,
      message: 'Property created successfully',
      data: property
    });
  } catch (error) {
    console.error('Create property error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating property'
    });
  }
});

// @desc    Update property
// @route   PUT /api/properties/:id
// @access  Private (Landlord/Admin)
router.put('/:id', protect, [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('Title must be between 5 and 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters'),
  body('price')
    .optional()
    .isNumeric()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('bedrooms')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Bedrooms must be at least 1'),
  body('bathrooms')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Bathrooms must be at least 1'),
  body('maxOccupants')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Max occupants must be at least 1')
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

    let property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Check if user owns the property or is admin
    if (property.landlord.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this property'
      });
    }

    property = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Property updated successfully',
      data: property
    });
  } catch (error) {
    console.error('Update property error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating property'
    });
  }
});

// @desc    Delete property
// @route   DELETE /api/properties/:id
// @access  Private (Landlord/Admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Check if user owns the property or is admin
    if (property.landlord.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this property'
      });
    }

    // Soft delete - set isActive to false
    property.isActive = false;
    await property.save();

    res.json({
      success: true,
      message: 'Property deleted successfully'
    });
  } catch (error) {
    console.error('Delete property error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting property'
    });
  }
});

// @desc    Get properties by landlord
// @route   GET /api/properties/landlord/:landlordId
// @access  Public
router.get('/landlord/:landlordId', async (req, res) => {
  try {
    const properties = await Property.find({
      landlord: req.params.landlordId,
      isActive: true
    }).populate('landlord', 'name email phone avatar');

    res.json({
      success: true,
      count: properties.length,
      data: properties
    });
  } catch (error) {
    console.error('Get landlord properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching landlord properties'
    });
  }
});

// @desc    Get featured properties
// @route   GET /api/properties/featured
// @access  Public
router.get('/featured', async (req, res) => {
  try {
    const properties = await Property.find({
      isActive: true,
      isFeatured: true,
      'availability.isAvailable': true
    })
      .populate('landlord', 'name email phone avatar')
      .sort({ createdAt: -1 })
      .limit(6);

    res.json({
      success: true,
      count: properties.length,
      data: properties
    });
  } catch (error) {
    console.error('Get featured properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching featured properties'
    });
  }
});

// @desc    Search properties with advanced filters
// @route   POST /api/properties/search
// @access  Public
router.post('/search', [
  body('filters')
    .optional()
    .isObject()
    .withMessage('Filters must be an object'),
  body('sortBy')
    .optional()
    .isIn(['price-low', 'price-high', 'newest', 'oldest', 'rating', 'popular'])
    .withMessage('Invalid sort option'),
  body('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  body('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('Limit must be between 1 and 50')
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

    const { filters = {}, sortBy = 'newest', page = 1, limit = 10 } = req.body;

    // Build filter object
    const filter = { isActive: true, 'availability.isAvailable': true };

    // Apply filters
    if (filters.search) {
      filter.$text = { $search: filters.search };
    }

    if (filters.minPrice || filters.maxPrice) {
      filter.price = {};
      if (filters.minPrice) filter.price.$gte = parseFloat(filters.minPrice);
      if (filters.maxPrice) filter.price.$lte = parseFloat(filters.maxPrice);
    }

    if (filters.bedrooms) {
      filter.bedrooms = parseInt(filters.bedrooms);
    }

    if (filters.propertyType) {
      filter.propertyType = filters.propertyType;
    }

    if (filters.city) {
      filter['location.city'] = new RegExp(filters.city, 'i');
    }

    if (filters.amenities && filters.amenities.length > 0) {
      filter['amenities.name'] = { $in: filters.amenities };
    }

    if (filters.furnished !== undefined) {
      filter['features.furnished'] = filters.furnished;
    }

    if (filters.parking !== undefined) {
      filter['features.parking'] = filters.parking;
    }

    if (filters.internet !== undefined) {
      filter['features.internet'] = filters.internet;
    }

    // Build sort object
    let sort = {};
    switch (sortBy) {
      case 'price-low':
        sort = { price: 1 };
        break;
      case 'price-high':
        sort = { price: -1 };
        break;
      case 'newest':
        sort = { createdAt: -1 };
        break;
      case 'oldest':
        sort = { createdAt: 1 };
        break;
      case 'rating':
        sort = { 'ratings.average': -1 };
        break;
      case 'popular':
        sort = { views: -1 };
        break;
      default:
        sort = { createdAt: -1 };
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const properties = await Property.find(filter)
      .populate('landlord', 'name email phone avatar')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count for pagination
    const total = await Property.countDocuments(filter);

    // Calculate pagination info
    const totalPages = Math.ceil(total / parseInt(limit));
    const hasNextPage = parseInt(page) < totalPages;
    const hasPrevPage = parseInt(page) > 1;

    res.json({
      success: true,
      count: properties.length,
      total,
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        hasNextPage,
        hasPrevPage,
        limit: parseInt(limit)
      },
      data: properties
    });
  } catch (error) {
    console.error('Search properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while searching properties'
    });
  }
});

export default router;
