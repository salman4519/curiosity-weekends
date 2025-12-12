const mongoose = require('mongoose');

const linksSchema = new mongoose.Schema({
  github: { type: String, trim: true, default: '' },
  linkedin: { type: String, trim: true, default: '' },
  instagram: { type: String, trim: true, default: '' },
  website: { type: String, trim: true, default: '' }
}, { _id: false });

const userSchema = new mongoose.Schema({
  googleId: {
    type: String,
    required: true,
    unique: true,
    index: true,
    trim: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    index: true
  },
  avatarUrl: {
    type: String,
    trim: true
  },
  role: {
    type: String,
    trim: true
  },
  projectOrFocusArea: {
    type: String,
    trim: true
  },
  bio: {
    type: String,
    trim: true
  },
  skills: {
    type: [String],
    default: []
  },
  links: {
    type: linksSchema,
    default: () => ({})
  },
  isCheckedIn: {
    type: Boolean,
    default: false
  },
  lastSyncedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

userSchema.pre('save', function(next) {
  if (!this.links) {
    this.links = {};
  }
  this.lastSyncedAt = new Date();
  next();
});

module.exports = mongoose.model('User', userSchema);
