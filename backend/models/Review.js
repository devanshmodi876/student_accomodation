import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  property: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: [true, 'Property is required']
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: [true, 'Booking is required']
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot exceed 5']
  },
  title: {
    type: String,
    required: [true, 'Review title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  comment: {
    type: String,
    required: [true, 'Review comment is required'],
    maxlength: [1000, 'Comment cannot exceed 1000 characters']
  },
  aspects: {
    cleanliness: {
      type: Number,
      min: 1,
      max: 5,
      required: true
    },
    location: {
      type: Number,
      min: 1,
      max: 5,
      required: true
    },
    value: {
      type: Number,
      min: 1,
      max: 5,
      required: true
    },
    amenities: {
      type: Number,
      min: 1,
      max: 5,
      required: true
    },
    communication: {
      type: Number,
      min: 1,
      max: 5,
      required: true
    }
  },
  images: [{
    url: String,
    alt: String
  }],
  isVerified: {
    type: Boolean,
    default: false
  },
  helpful: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    helpful: {
      type: Boolean,
      default: true
    }
  }],
  response: {
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    message: {
      type: String,
      maxlength: [500, 'Response cannot exceed 500 characters']
    },
    respondedAt: {
      type: Date,
      default: Date.now
    }
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for efficient queries
reviewSchema.index({ property: 1, isActive: 1 });
reviewSchema.index({ user: 1, isActive: 1 });
reviewSchema.index({ rating: 1 });
reviewSchema.index({ createdAt: -1 });

// Ensure one review per booking
reviewSchema.index({ booking: 1 }, { unique: true });

// Pre-save middleware to verify booking
reviewSchema.pre('save', async function(next) {
  if (this.isNew) {
    const Booking = mongoose.model('Booking');
    const booking = await Booking.findById(this.booking);
    
    if (!booking) {
      return next(new Error('Booking not found'));
    }
    
    if (booking.user.toString() !== this.user.toString()) {
      return next(new Error('User can only review their own bookings'));
    }
    
    if (booking.status !== 'completed') {
      return next(new Error('Can only review completed bookings'));
    }
    
    // Check if review already exists for this booking
    const existingReview = await this.constructor.findOne({ booking: this.booking });
    if (existingReview) {
      return next(new Error('Review already exists for this booking'));
    }
  }
  next();
});

// Post-save middleware to update property ratings
reviewSchema.post('save', async function() {
  const Property = mongoose.model('Property');
  await Property.findByIdAndUpdate(this.property, {}, { new: true })
    .then(property => property.updateRatings());
});

// Post-remove middleware to update property ratings
reviewSchema.post('remove', async function() {
  const Property = mongoose.model('Property');
  await Property.findByIdAndUpdate(this.property, {}, { new: true })
    .then(property => property.updateRatings());
});

// Method to calculate average aspect rating
reviewSchema.methods.getAverageAspectRating = function() {
  const aspects = Object.values(this.aspects);
  return aspects.reduce((sum, rating) => sum + rating, 0) / aspects.length;
};

// Static method to get property review statistics
reviewSchema.statics.getPropertyStats = async function(propertyId) {
  const stats = await this.aggregate([
    { $match: { property: mongoose.Types.ObjectId(propertyId), isActive: true } },
    {
      $group: {
        _id: null,
        averageRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 },
        ratingDistribution: {
          $push: '$rating'
        },
        aspectAverages: {
          $avg: {
            cleanliness: '$aspects.cleanliness',
            location: '$aspects.location',
            value: '$aspects.value',
            amenities: '$aspects.amenities',
            communication: '$aspects.communication'
          }
        }
      }
    }
  ]);

  if (stats.length === 0) {
    return {
      averageRating: 0,
      totalReviews: 0,
      ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      aspectAverages: {
        cleanliness: 0,
        location: 0,
        value: 0,
        amenities: 0,
        communication: 0
      }
    };
  }

  const result = stats[0];
  const ratingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  
  result.ratingDistribution.forEach(rating => {
    ratingDistribution[rating] = (ratingDistribution[rating] || 0) + 1;
  });

  return {
    averageRating: Math.round(result.averageRating * 10) / 10,
    totalReviews: result.totalReviews,
    ratingDistribution,
    aspectAverages: result.aspectAverages
  };
};

export default mongoose.model('Review', reviewSchema);
