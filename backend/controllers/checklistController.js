const checklistService = require('../services/checklistService');

/**
 * Controller for checklist operations
 * Handles HTTP requests and responses
 */

// Create a new checklist entry
const createChecklist = async (req, res, next) => {
  try {
    console.log('Received checklist request');
    console.log('Request body:', req.body);
    
    // Check if body is parsed
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid request body. Please ensure Content-Type is application/json'
      });
    }

    // Use service to create checklist
    const checklist = await checklistService.createChecklist(req.body);

    console.log('Checklist saved successfully:', checklist._id);

    res.status(201).json({
      success: true,
      message: 'Checklist created successfully',
      data: checklist
    });
  } catch (error) {
    console.error('Error creating checklist:', error);
    
    // Pass error to error handler middleware
    next(error);
  }
};

// Get current lab status (open or closed)
const getLabStatus = async (req, res, next) => {
  try {
    const status = await checklistService.getLabStatus();
    res.json(status);
  } catch (error) {
    console.error('Error fetching lab status:', error);
    next(error);
  }
};

// Get checklist history
const getChecklistHistory = async (req, res, next) => {
  try {
    const { limit, type } = req.query;
    const result = await checklistService.getChecklistHistory({ limit, type });
    
    res.json({
      success: true,
      ...result
    });
  } catch (error) {
    console.error('Error fetching checklist history:', error);
    next(error);
  }
};

module.exports = {
  createChecklist,
  getLabStatus,
  getChecklistHistory
};






