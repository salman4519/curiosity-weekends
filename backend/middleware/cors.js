const cors = require('cors');

// CORS configuration
const corsOptions = {
  origin: process.env.CORS_ORIGIN || '*', // In production, set specific origin
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'Origin', 'X-Requested-With'],
  credentials: false, // Set to false when using origin: '*'
  preflightContinue: false,
  optionsSuccessStatus: 204
};

// CORS middleware
const corsMiddleware = cors(corsOptions);

// Handle preflight requests
const corsPreflight = (req, res, next) => {
  if (req.method === 'OPTIONS') {
    res.header('Access-Control-Allow-Origin', corsOptions.origin);
    res.header('Access-Control-Allow-Methods', corsOptions.methods.join(', '));
    res.header('Access-Control-Allow-Headers', corsOptions.allowedHeaders.join(', '));
    return res.status(204).end();
  }
  next();
};

module.exports = {
  corsMiddleware,
  corsPreflight,
  corsOptions
};






