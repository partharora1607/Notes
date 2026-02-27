/**
 * ============================================
 * CRUD OPERATIONS WITH EXPRESS.JS
 * ============================================
 * 
 * Complete CRUD (Create, Read, Update, Delete) example
 * with MongoDB and Mongoose
 */

const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());

// ============================================
// 1. MONGODB CONNECTION
// ============================================

/**
 * Connect to MongoDB using Mongoose
 */

// Connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/myapp';

// Connect to MongoDB
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    console.log('✅ Connected to MongoDB');
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error);
  });

// Connection events
mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

// ============================================
// 2. MONGOOSE SCHEMA & MODEL
// ============================================

/**
 * Define schema and create model
 */

// User Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters'],
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email']
  },
  age: {
    type: Number,
    min: [0, 'Age cannot be negative'],
    max: [150, 'Age cannot exceed 150']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true // Adds createdAt and updatedAt
});

// Create Model
const User = mongoose.model('User', userSchema);

// ============================================
// 3. CREATE (POST)
// ============================================

/**
 * Create a new user
 * POST /api/users
 */

app.post('/api/users', async (req, res) => {
  try {
    const { name, email, age } = req.body;
    
    // Create user
    const user = new User({
      name,
      email,
      age
    });
    
    // Save to database
    const savedUser = await user.save();
    
    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: savedUser
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        errors
      });
    }
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// ============================================
// 4. READ (GET)
// ============================================

/**
 * Get all users
 * GET /api/users
 */

app.get('/api/users', async (req, res) => {
  try {
    const { page = 1, limit = 10, search, sort = 'createdAt' } = req.query;
    
    // Build query
    const query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    // Get users
    const users = await User.find(query)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));
    
    // Get total count
    const total = await User.countDocuments(query);
    
    res.json({
      success: true,
      data: users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

/**
 * Get single user by ID
 * GET /api/users/:id
 */

app.get('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ID format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID'
      });
    }
    
    // Find user
    const user = await User.findById(id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// ============================================
// 5. UPDATE (PUT/PATCH)
// ============================================

/**
 * Update entire user (PUT)
 * PUT /api/users/:id
 */

app.put('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, age, isActive } = req.body;
    
    // Validate ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID'
      });
    }
    
    // Update user
    const user = await User.findByIdAndUpdate(
      id,
      { name, email, age, isActive },
      { new: true, runValidators: true }
    );
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      message: 'User updated successfully',
      data: user
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        errors
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

/**
 * Partial update (PATCH)
 * PATCH /api/users/:id
 */

app.patch('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    // Validate ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID'
      });
    }
    
    // Update user (only provided fields)
    const user = await User.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      message: 'User updated successfully',
      data: user
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        errors
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// ============================================
// 6. DELETE
// ============================================

/**
 * Delete user
 * DELETE /api/users/:id
 */

app.delete('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID'
      });
    }
    
    // Delete user
    const user = await User.findByIdAndDelete(id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.status(204).send(); // No Content
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// ============================================
// 7. COMPLETE CRUD EXAMPLE
// ============================================

/**
 * Complete RESTful API with all CRUD operations
 */

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

/**
 * API Endpoints:
 * 
 * POST   /api/users      - Create user
 * GET    /api/users      - Get all users (with pagination, search, sort)
 * GET    /api/users/:id   - Get user by ID
 * PUT    /api/users/:id  - Update entire user
 * PATCH  /api/users/:id  - Partial update
 * DELETE /api/users/:id  - Delete user
 */

// ============================================
// SUMMARY
// ============================================

/**
 * CRUD OPERATIONS SUMMARY:
 * 
 * CREATE (POST):
 * - Create new document
 * - Validate data
 * - Handle duplicate errors
 * - Return 201 status
 * 
 * READ (GET):
 * - Get all: with pagination, search, sort
 * - Get one: by ID
 * - Validate ID format
 * - Return 404 if not found
 * 
 * UPDATE (PUT/PATCH):
 * - PUT: Replace entire document
 * - PATCH: Partial update
 * - Validate ID and data
 * - Return updated document
 * 
 * DELETE:
 * - Delete by ID
 * - Validate ID
 * - Return 204 No Content
 */