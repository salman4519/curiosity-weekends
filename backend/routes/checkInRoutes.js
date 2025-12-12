const express = require('express');
const router = express.Router();
const { createCheckIn, getCheckIns } = require('../controllers/checkInController');

// POST /api/checkins - Create a new check-in entry
router.post('/checkins', createCheckIn);

// GET /api/checkins - Get recent check-ins
router.get('/checkins', getCheckIns);

module.exports = router;
