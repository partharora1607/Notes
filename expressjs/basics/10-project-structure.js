/**
 * ============================================
 * EXPRESS.JS PROJECT STRUCTURE
 * ============================================
 * 
 * Best practices for organizing Express.js applications
 * Complete project structure example
 */

/**
 * RECOMMENDED PROJECT STRUCTURE:
 * 
 * my-express-app/
 * ├── config/
 * │   ├── database.js
 * │   └── config.js
 * ├── controllers/
 * │   └── userController.js
 * ├── models/
 * │   └── User.js
 * ├── routes/
 * │   └── userRoutes.js
 * ├── middleware/
 * │   ├── auth.js
 * │   └── errorHandler.js
 * ├── utils/
 * │   └── validators.js
 * ├── public/
 * │   ├── css/
 * │   ├── js/
 * │   └── images/
 * ├── views/
 * │   └── index.ejs
 * ├── .env
 * ├── .gitignore
 * ├── package.json
 * └── app.js (or server.js)
 */

// ============================================
// FILE STRUCTURE WITH CODE EXAMPLES
// ============================================

/**
 * 1. app.js (Main Entry Point)
 */

const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

// Import routes
const userRoutes = require('./routes/userRoutes');

// Import middleware
const errorHandler = require('./middleware/errorHandler');

// Create app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Routes
app.use('/api/users', userRoutes);

// Error handler (must be last)
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

/**
 * 2. config/database.js
 */

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;

/**
 * 3. models/User.js
 */

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  age: {
    type: Number,
    min: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);

/**
 * 4. controllers/userController.js
 */

const User = require('../models/User');

// Get all users
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    res.json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};

// Get user by ID
exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

// Create user
exports.createUser = async (req, res, next) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

// Update user
exports.updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

// Delete user
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

/**
 * 5. routes/userRoutes.js
 */

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { validateUser } = require('../middleware/validators');

router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.post('/', validateUser, userController.createUser);
router.put('/:id', validateUser, userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;

/**
 * 6. middleware/auth.js
 */

const authenticate = (req, res, next) => {
  const token = req.headers.authorization;
  
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  // Verify token logic here
  req.user = { id: 1, name: 'John' };
  next();
};

module.exports = authenticate;

/**
 * 7. middleware/errorHandler.js
 */

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  
  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = errorHandler;

/**
 * 8. middleware/validators.js
 */

const { body, validationResult } = require('express-validator');

exports.validateUser = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Invalid email'),
  body('age').optional().isInt({ min: 0 }).withMessage('Age must be a positive number'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

/**
 * 9. package.json
 */

// {
//   "name": "my-express-app",
//   "version": "1.0.0",
//   "description": "Express.js application",
//   "main": "app.js",
//   "scripts": {
//     "start": "node app.js",
//     "dev": "nodemon app.js",
//     "test": "jest"
//   },
//   "dependencies": {
//     "express": "^4.18.0",
//     "mongoose": "^6.0.0",
//     "dotenv": "^16.0.0",
//     "express-validator": "^6.14.0"
//   },
//   "devDependencies": {
//     "nodemon": "^2.0.0"
//   }
// }

/**
 * 10. .env
 */

// PORT=3000
// NODE_ENV=development
// MONGODB_URI=mongodb://localhost:27017/myapp
// JWT_SECRET=your-secret-key

/**
 * 11. .gitignore
 */

// node_modules/
// .env
// .DS_Store
// *.log
// dist/
// build/

// ============================================
// COMPLETE WORKING EXAMPLE
// ============================================

/**
 * This structure separates concerns:
 * - Models: Database schemas
 * - Controllers: Business logic
 * - Routes: Route definitions
 * - Middleware: Reusable functions
 * - Config: Configuration files
 * - Utils: Helper functions
 */

// ============================================
// SUMMARY
// ============================================

/**
 * PROJECT STRUCTURE BEST PRACTICES:
 * 
 * 1. Separate concerns (MVC pattern)
 * 2. Use controllers for business logic
 * 3. Use routes for routing
 * 4. Use middleware for reusable functions
 * 5. Use models for database schemas
 * 6. Use config for configuration
 * 7. Use utils for helper functions
 * 8. Keep app.js clean and simple
 * 9. Use environment variables
 * 10. Follow consistent naming conventions
 */