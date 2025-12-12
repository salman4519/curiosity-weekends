// Global error handling middleware
const errorHandler = (err, req, res, next) => {
  console.error('Unhandled error:', err);
  console.error('Error name:', err.name);
  console.error('Error message:', err.message);
  if (err.stack) {
    console.error('Error stack:', err.stack);
  }
  
  // Make sure we always send a response
  if (!res.headersSent) {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Something went wrong!';
    
    const response = {
      success: false,
      message: message
    };

    // Add error details in development
    if (process.env.NODE_ENV === 'development') {
      response.error = err.message;
      if (err.details) {
        response.details = err.details;
      }
      if (err.stack) {
        response.stack = err.stack;
      }
    }

    // Handle specific error types
    if (err.name === 'ValidationError') {
      response.message = 'Validation error';
      response.details = err.details || err.message;
    }

    if (err.name === 'MongoServerError' || err.name === 'MongoError') {
      response.message = 'Database error';
      if (process.env.NODE_ENV === 'development') {
        response.error = err.message;
      }
    }

    res.status(statusCode).json(response);
  }
};

// 404 Not Found handler
const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.path} not found`,
    availableEndpoints: {
      health: 'GET /api/health',
      createChecklist: 'POST /api/checklist',
      getLabStatus: 'GET /api/lab-status',
      getChecklists: 'GET /api/checklists'
    }
  });
};

module.exports = {
  errorHandler,
  notFoundHandler
};






