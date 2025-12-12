const express = require('express');
const router = express.Router();
const {
  createLiveActivity,
  getActiveLiveActivities,
  getLiveActivityFeed,
  getLiveActivityStats
} = require('../controllers/liveActivityController');

// POST /api/live-activities - Create new live activity entry
router.post('/', createLiveActivity);

// GET /api/live-activities/active - Get active live activities
router.get('/active', getActiveLiveActivities);

// GET /api/live-activities/feed - Get recent live activity feed
router.get('/feed', getLiveActivityFeed);

// GET /api/live-activities/stats - Get live activity stats
router.get('/stats', getLiveActivityStats);

module.exports = router;
