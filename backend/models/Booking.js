import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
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
  landlord: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Landlord is required']
  },
  checkIn: {
    type: Date,
    required: [true, 'Check-in date is required']
  },
  checkOut: {
    type: Date,
    required: [true, 'Check-out date is required']
  },
  duration: {
    type: Number, // in days
    required: true
  },
  totalAmount: {
    type: Number,
    required: [true, 'Total amount is required'],
    min: [0, 'Amount cannot be negative']
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed', 'expired'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed', 'refunded'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['card', 'bank_transfer', 'cash', 'online'],
    default: 'online'
  },
  paymentId: String,
  specialRequests: {
    type: String,
    maxlength: [500, 'Special requests cannot exceed 500 characters']
  },
  guests: {
    adults: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    children: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    }
  },
  contactInfo: {
    phone: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    emergencyContact: {
      name: String,
      phone: String,
      relationship: String
    }
  },
  cancellation: {
    policy: String,
    refundAmount: Number,
    cancelledAt: Date,
    cancelledBy: {
      type: String,
      enum: ['user', 'landlord', 'admin']
    },
    reason: String
  },
  documents: [{
    type: {
      type: String,
      enum: ['id', 'student_id', 'contract', 'other']
    },
    url: String,
    name: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  messages: [{
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    message: {
      type: String,
      required: true,
      maxlength: [1000, 'Message cannot exceed 1000 characters']
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    isRead: {
      type: Boolean,
      default: false
    }
  }],
  review: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Review'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for efficient queries
bookingSchema.index({ user: 1, status: 1 });
bookingSchema.index({ property: 1, status: 1 });
bookingSchema.index({ landlord: 1, status: 1 });
bookingSchema.index({ checkIn: 1, checkOut: 1 });

// Pre-save middleware to calculate duration
bookingSchema.pre('save', function(next) {
  if (this.checkIn && this.checkOut) {
    const timeDiff = this.checkOut.getTime() - this.checkIn.getTime();
    this.duration = Math.ceil(timeDiff / (1000 * 3600 * 24));
  }
  next();
});

// Method to check if booking is currently active
bookingSchema.methods.isCurrentlyActive = function() {
  const now = new Date();
  return this.status === 'confirmed' && 
         this.checkIn <= now && 
         this.checkOut >= now;
};

// Method to check if booking can be cancelled
bookingSchema.methods.canBeCancelled = function() {
  const now = new Date();
  const daysUntilCheckIn = Math.ceil((this.checkIn - now) / (1000 * 3600 * 24));
  
  return this.status === 'confirmed' && 
         daysUntilCheckIn > 1; // Can cancel if more than 1 day before check-in
};

// Static method to get booking statistics
bookingSchema.statics.getStats = async function(userId, userType = 'user') {
  const matchField = userType === 'landlord' ? 'landlord' : 'user';
  
  const stats = await this.aggregate([
    { $match: { [matchField]: mongoose.Types.ObjectId(userId) } },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        totalAmount: { $sum: '$totalAmount' }
      }
    }
  ]);

  return stats.reduce((acc, stat) => {
    acc[stat._id] = {
      count: stat.count,
      totalAmount: stat.totalAmount
    };
    return acc;
  }, {});
};

export default mongoose.model('Booking', bookingSchema);
