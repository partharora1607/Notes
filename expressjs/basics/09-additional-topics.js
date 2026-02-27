/**
 * ============================================
 * ADDITIONAL EXPRESS.JS TOPICS
 * ============================================
 * 
 * 1. Static files
 * 2. Environment configuration
 * 3. Security basics
 * 4. Template engines
 * 5. Debugging tools
 */

const express = require('express');
const app = express();

// ============================================
// 1. STATIC FILES
// ============================================

/**
 * Serve static files (CSS, JS, images, etc.)
 */

// Serve static files from 'public' directory
app.use(express.static('public'));

// Multiple static directories
app.use(express.static('public'));
app.use(express.static('uploads'));

// Virtual path prefix
app.use('/static', express.static('public'));
// Files accessible at: /static/style.css

// Static with options
app.use(express.static('public', {
  maxAge: '1d',           // Cache for 1 day
  etag: true,             // Enable ETag
  lastModified: true,     // Enable Last-Modified
  setHeaders: (res, path) => {
    if (path.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));

// Folder structure:
// public/
//   css/
//     style.css
//   js/
//     app.js
//   images/
//     logo.png

// ============================================
// 2. ENVIRONMENT CONFIGURATION
// ============================================

/**
 * Use environment variables for configuration
 */

// Access environment variables
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/myapp';

// Using dotenv package
// npm install dotenv
require('dotenv').config();

// .env file:
// PORT=3000
// NODE_ENV=development
// MONGODB_URI=mongodb://localhost:27017/myapp
// JWT_SECRET=your-secret-key

// Access variables
const JWT_SECRET = process.env.JWT_SECRET;

// Environment-based configuration
const config = {
  development: {
    port: 3000,
    db: 'mongodb://localhost:27017/myapp_dev',
    logLevel: 'debug'
  },
  production: {
    port: process.env.PORT || 3000,
    db: process.env.MONGODB_URI,
    logLevel: 'error'
  }
};

const env = process.env.NODE_ENV || 'development';
const currentConfig = config[env];

app.listen(currentConfig.port, () => {
  console.log(`Server running on port ${currentConfig.port}`);
});

// ============================================
// 3. SECURITY BASICS
// ============================================

/**
 * Basic security practices
 */

// Helmet - Set security headers
// npm install helmet
const helmet = require('helmet');
app.use(helmet());

// CORS - Cross-Origin Resource Sharing
// npm install cors
const cors = require('cors');

// Allow all origins
app.use(cors());

// Configure CORS
app.use(cors({
  origin: 'https://example.com',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rate limiting
// npm install express-rate-limit
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP'
});

app.use('/api/', limiter);

// Input sanitization
// npm install express-validator
const { body, validationResult } = require('express-validator');

app.post('/users',
  body('email').isEmail(),
  body('name').trim().escape(),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    res.json({ message: 'User created' });
  }
);

// Hide stack traces in production
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    message: err.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// ============================================
// 4. TEMPLATE ENGINES
// ============================================

/**
 * Render dynamic HTML templates
 */

// EJS
// npm install ejs
app.set('view engine', 'ejs');
app.set('views', './views');

app.get('/home', (req, res) => {
  res.render('home', {
    title: 'Home Page',
    user: { name: 'John' }
  });
});

// Pug
// npm install pug
// app.set('view engine', 'pug');
// app.set('views', './views');
// 
// app.get('/home', (req, res) => {
//   res.render('home', { title: 'Home', user: 'John' });
// });

// Handlebars
// npm install express-handlebars
// const exphbs = require('express-handlebars');
// app.engine('handlebars', exphbs());
// app.set('view engine', 'handlebars');
// 
// app.get('/home', (req, res) => {
//   res.render('home', { title: 'Home', user: 'John' });
// });

// ============================================
// 5. DEBUGGING TOOLS
// ============================================

/**
 * Tools for debugging Express applications
 */

// Morgan - HTTP request logger
// npm install morgan
const morgan = require('morgan');

// Log all requests
app.use(morgan('dev')); // 'dev' format: :method :url :status :response-time ms

// Other formats:
app.use(morgan('combined')); // Apache combined log format
app.use(morgan('tiny'));    // Minimal output
app.use(morgan('short'));   // Shorter than default

// Custom format
morgan.token('id', (req) => req.id);
app.use(morgan(':id :method :url :status'));

// Nodemon - Auto-restart on file changes
// npm install -g nodemon
// Run: nodemon app.js

// Debug module
// DEBUG=express:* node app.js
const debug = require('debug')('app:server');

debug('Server starting...');

// ============================================
// 6. COMPRESSION
// ============================================

/**
 * Compress responses
 */

// npm install compression
const compression = require('compression');

app.use(compression());

// Compress with options
app.use(compression({
  level: 6,        // Compression level (1-9)
  threshold: 1024  // Only compress if response > 1KB
}));

// ============================================
// 7. BODY PARSER OPTIONS
// ============================================

/**
 * Configure body parsing
 */

app.use(express.json({
  limit: '10mb',              // Max body size
  strict: true,               // Only parse arrays and objects
  type: 'application/json'    // Content-Type to parse
}));

app.use(express.urlencoded({
  extended: true,             // Use qs library
  limit: '10mb',              // Max body size
  parameterLimit: 1000        // Max parameters
}));

// ============================================
// SUMMARY
// ============================================

/**
 * ADDITIONAL TOPICS SUMMARY:
 * 
 * 1. Static Files: express.static()
 * 2. Environment: process.env, dotenv
 * 3. Security: helmet, cors, rate-limit
 * 4. Templates: EJS, Pug, Handlebars
 * 5. Debugging: morgan, nodemon, debug
 * 6. Compression: compression middleware
 */