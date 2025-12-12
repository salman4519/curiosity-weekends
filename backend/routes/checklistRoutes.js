const express = require('express');
const router = express.Router();
const {
  createChecklist,
  getLabStatus,
  getChecklistHistory
} = require('../controllers/checklistController');

// GET /api/checklist - Get endpoint info (for testing)
router.get('/checklist', (req, res) => {
  res.json({
    message: 'Checklist API Endpoint',
    method: 'POST',
    description: 'Submit a new checklist entry',
    requiredFields: {
      filledBy: 'string (required)',
      type: 'string (required) - either "open" or "close"',
      tasksCompleted: 'array (optional) - [{ taskName: string, isDone: boolean }]',
      remarks: 'string (optional)'
    },
    example: {
      filledBy: 'Salman',
      type: 'open',
      tasksCompleted: [
        { taskName: 'CCTV Working', isDone: true },
        { taskName: 'Door Lock Properly Placed', isDone: true }
      ],
      remarks: 'Everything looks good'
    },
    testEndpoint: 'POST /api/checklist/test - Test endpoint that echoes back the request'
  });
});

// Test endpoint to verify POST is working
router.post('/checklist/test', (req, res) => {
  console.log('Test endpoint called');
  res.json({
    success: true,
    message: 'POST endpoint is working!',
    receivedData: req.body,
    timestamp: new Date().toISOString()
  });
});

// POST /api/checklist - Submit new checklist entry
router.post('/checklist', async (req, res, next) => {
  try {
    await createChecklist(req, res);
  } catch (error) {
    console.error('Route handler error:', error);
    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }
});

// GET /api/lab-status - Get current lab open/close status
router.get('/lab-status', getLabStatus);

// GET /api/checklists - View all checklists (with optional query params: ?limit=50&type=open)
router.get('/checklists', getChecklistHistory);

module.exports = router;






