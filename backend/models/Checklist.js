const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  taskName: {
    type: String,
    required: true
  },
  isDone: {
    type: Boolean,
    default: false
  }
}, { _id: false });

const checklistSchema = new mongoose.Schema({
  filledBy: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    enum: ['open', 'close'],
    required: true
  },
  tasksCompleted: {
    type: [taskSchema],
    default: []
  },
  remarks: {
    type: String,
    trim: true,
    default: ''
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true // Adds createdAt and updatedAt automatically
});

// Index for faster queries on type and timestamp
checklistSchema.index({ type: 1, timestamp: -1 });

const Checklist = mongoose.model('Checklist', checklistSchema);

module.exports = Checklist;






