const mongoose = require('mongoose');

const liveActivitySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  role: {
    type: String,
    trim: true,
    default: ''
  },
  project: {
    type: String,
    trim: true,
    default: ''
  },
  activityType: {
    type: String,
    trim: true,
    default: ''
  },
  status: {
    type: String,
    enum: ['active', 'away', 'offline'],
    default: 'active'
  },
  activeDuration: {
    type: String,
    trim: true,
    default: ''
  },
  notes: {
    type: String,
    trim: true,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

liveActivitySchema.index({ status: 1, createdAt: -1 });
liveActivitySchema.index({ createdAt: -1 });

const LiveActivity = mongoose.model('LiveActivity', liveActivitySchema);

module.exports = LiveActivity;
