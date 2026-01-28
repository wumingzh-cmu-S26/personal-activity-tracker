const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['Walking', 'Running', 'Pickleball', 'Swimming', 'Hiking', 'Tennis'],
      required: true
    },
    duration: {
      type: Number, // in minutes
      required: true,
      min: 1
    },
    distance: {
      type: Number, // in miles
      required: function() {
        // Distance is required for all except Pickleball
        return this.type !== 'Pickleball';
      }
    },
    energy_expenditure: {
      type: Number, // in calories
      required: true,
      min: 0
    },
    average_heart_rate: {
      type: Number, // in beats per minute
      required: true,
      min: 0
    },
    timestamp: {
      type: Date,
      required: true,
      default: Date.now
    }
  },
  {
    timestamps: true // adds createdAt and updatedAt
  }
);

// Index for efficient date range queries
activitySchema.index({ timestamp: -1 });

module.exports = mongoose.model('Activity', activitySchema);
