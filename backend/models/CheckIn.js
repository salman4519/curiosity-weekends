const mongoose = require('mongoose');

const checkInSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  position: {
    type: String,
    required: true,
    trim: true
  },
  workingOn: {
    type: String,
    required: true,
    trim: true
  },
  checkInTime: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

checkInSchema.index({ checkInTime: -1 });

module.exports = mongoose.model('CheckIn', checkInSchema);
