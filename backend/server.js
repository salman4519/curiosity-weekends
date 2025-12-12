const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const checklistRoutes = require('./routes/checklistRoutes');
const checkInRoutes = require('./routes/checkInRoutes');
const liveActivityRoutes = require('./routes/liveActivityRoutes');
const userRoutes = require('./routes/userRoutes');
const { corsMiddleware, corsPreflight } = require('./middleware/cors');
const logger = require('./middleware/logger');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();

// Middleware
app.use(corsMiddleware); // CORS
app.use(corsPreflight); // Handle preflight requests
app.use(express.json({ limit: '10mb' })); // Parse JSON bodies
app.use(express.urlencoded({ extended: true, limit: '10mb' })); // Parse URL-encoded bodies
app.use(logger); // Request logging

// Routes
app.use('/api/users', userRoutes);
app.use('/api/live-activities', liveActivityRoutes);
app.use('/api', checklistRoutes);
app.use('/api', checkInRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Curiosity Weekends API is running',
    timestamp: new Date().toISOString(),
    architecture: 'MVC'
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Curiosity Weekends API',
    architecture: 'MVC (Model-View-Controller)',
    endpoints: {
      health: 'GET /api/health',
      createChecklist: 'POST /api/checklist',
      getLabStatus: 'GET /api/lab-status',
      getChecklists: 'GET /api/checklists'
    }
  });
});

// Error handling (must be last)
app.use(notFoundHandler); // 404 handler
app.use(errorHandler); // Global error handler

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api`);
});


