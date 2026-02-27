/**
 * ============================================
 * ARCHITECTURAL PATTERNS IN EXPRESS.JS
 * ============================================
 * 
 * 1. MVC Pattern (Model-View-Controller)
 * 2. Service Layer Pattern
 * 3. Repository Pattern
 * 4. Layered Architecture
 * 5. Clean Architecture
 * 6. Comparison of patterns
 */

const express = require('express');
const mongoose = require('mongoose');
const app = express();

// ============================================
// 1. MVC PATTERN (MODEL-VIEW-CONTROLLER)
// ============================================

/**
 * MVC separates application into three components:
 * 
 * Model: Data and business logic
 * View: Presentation layer (templates/JSON)
 * Controller: Handles requests, coordinates Model and View
 * 
 * Flow: Request → Controller → Model → Controller → View → Response
 */

// ============================================
// MODEL (Data Layer)
// ============================================

/**
 * Models represent data and business logic
 * Located in: models/
 */

// models/User.js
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
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  }
}, {
  timestamps: true
});

// Instance methods (business logic in model)
userSchema.methods.getFullName = function() {
  return `${this.name} (${this.email})`;
};

// Static methods
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email: email.toLowerCase() });
};

const User = mongoose.model('User', userSchema);

module.exports = User;

// ============================================
// VIEW (Presentation Layer)
// ============================================

/**
 * Views handle presentation
 * For APIs: JSON responses
 * For web apps: Template engines (EJS, Pug, Handlebars)
 */

// API View (JSON)
const userView = {
  // Single user view
  single: (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    age: user.age,
    createdAt: user.createdAt
  }),
  
  // Multiple users view
  list: (users) => users.map(user => userView.single(user)),
  
  // Detailed view
  detailed: (user) => ({
    ...userView.single(user),
    role: user.role,
    updatedAt: user.updatedAt
  })
};

// Template View (EJS example)
// views/users/index.ejs
// <% users.forEach(user => { %>
//   <div>
//     <h3><%= user.name %></h3>
//     <p><%= user.email %></p>
//   </div>
// <% }); %>

// ============================================
// CONTROLLER (Request Handler)
// ============================================

/**
 * Controllers handle HTTP requests
 * Located in: controllers/
 * Responsibilities:
 * - Receive requests
 * - Validate input
 * - Call models/services
 * - Format response (view)
 * - Send response
 */

// controllers/userController.js
const User = require('../models/User');
const userView = require('../views/userView');

class UserController {
  // Get all users
  static async getAllUsers(req, res, next) {
    try {
      // Get data from model
      const users = await User.find();
      
      // Format with view
      const formattedUsers = userView.list(users);
      
      // Send response
      res.json({
        success: true,
        data: formattedUsers
      });
    } catch (error) {
      next(error);
    }
  }
  
  // Get user by ID
  static async getUserById(req, res, next) {
    try {
      const { id } = req.params;
      
      // Validate
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }
      
      // Get from model
      const user = await User.findById(id);
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      // Format with view
      const formattedUser = userView.detailed(user);
      
      res.json({
        success: true,
        data: formattedUser
      });
    } catch (error) {
      next(error);
    }
  }
  
  // Create user
  static async createUser(req, res, next) {
    try {
      const { name, email, age } = req.body;
      
      // Validate input
      if (!name || !email) {
        return res.status(400).json({
          error: 'Name and email are required'
        });
      }
      
      // Create in model
      const user = new User({ name, email, age });
      await user.save();
      
      // Format with view
      const formattedUser = userView.single(user);
      
      res.status(201).json({
        success: true,
        message: 'User created',
        data: formattedUser
      });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(400).json({ error: 'Email already exists' });
      }
      next(error);
    }
  }
  
  // Update user
  static async updateUser(req, res, next) {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      // Update in model
      const user = await User.findByIdAndUpdate(
        id,
        updates,
        { new: true, runValidators: true }
      );
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      // Format with view
      const formattedUser = userView.detailed(user);
      
      res.json({
        success: true,
        message: 'User updated',
        data: formattedUser
      });
    } catch (error) {
      next(error);
    }
  }
  
  // Delete user
  static async deleteUser(req, res, next) {
    try {
      const { id } = req.params;
      
      const user = await User.findByIdAndDelete(id);
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

module.exports = UserController;

// ============================================
// ROUTES (Connect Controller to Routes)
// ============================================

// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');

router.get('/', UserController.getAllUsers);
router.get('/:id', UserController.getUserById);
router.post('/', UserController.createUser);
router.put('/:id', UserController.updateUser);
router.delete('/:id', UserController.deleteUser);

module.exports = router;

// app.js
const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);

// ============================================
// 2. SERVICE LAYER PATTERN
// ============================================

/**
 * Service layer adds business logic layer between controller and model
 * 
 * Structure:
 * Controller → Service → Model
 * 
 * Benefits:
 * - Reusable business logic
 * - Easier testing
 * - Separation of concerns
 */

// services/userService.js
const User = require('../models/User');

class UserService {
  // Business logic: Get all active users
  static async getAllActiveUsers() {
    return await User.find({ isActive: true });
  }
  
  // Business logic: Create user with validation
  static async createUser(userData) {
    // Check if email exists
    const existingUser = await User.findByEmail(userData.email);
    if (existingUser) {
      throw new Error('Email already exists');
    }
    
    // Create user
    const user = new User(userData);
    await user.save();
    
    return user;
  }
  
  // Business logic: Update user with checks
  static async updateUser(id, updates) {
    const user = await User.findById(id);
    
    if (!user) {
      throw new Error('User not found');
    }
    
    // Business rule: Can't change email if user has orders
    if (updates.email && user.hasOrders) {
      throw new Error('Cannot change email for user with orders');
    }
    
    Object.assign(user, updates);
    await user.save();
    
    return user;
  }
  
  // Business logic: Delete user (soft delete)
  static async deleteUser(id) {
    const user = await User.findById(id);
    
    if (!user) {
      throw new Error('User not found');
    }
    
    // Soft delete
    user.isActive = false;
    user.deletedAt = new Date();
    await user.save();
    
    return user;
  }
}

module.exports = UserService;

// Controller using Service
class UserControllerWithService {
  static async createUser(req, res, next) {
    try {
      // Call service (business logic)
      const user = await UserService.createUser(req.body);
      
      // Format response
      res.status(201).json({
        success: true,
        data: userView.single(user)
      });
    } catch (error) {
      if (error.message === 'Email already exists') {
        return res.status(400).json({ error: error.message });
      }
      next(error);
    }
  }
}

// ============================================
// 3. REPOSITORY PATTERN
// ============================================

/**
 * Repository pattern abstracts data access
 * 
 * Structure:
 * Controller → Service → Repository → Model
 * 
 * Benefits:
 * - Database abstraction
 * - Easier to switch databases
 * - Centralized data access
 */

// repositories/userRepository.js
class UserRepository {
  // Abstract data access
  static async findAll() {
    return await User.find();
  }
  
  static async findById(id) {
    return await User.findById(id);
  }
  
  static async findByEmail(email) {
    return await User.findByEmail(email);
  }
  
  static async create(userData) {
    const user = new User(userData);
    await user.save();
    return user;
  }
  
  static async update(id, updates) {
    return await User.findByIdAndUpdate(id, updates, { new: true });
  }
  
  static async delete(id) {
    return await User.findByIdAndDelete(id);
  }
  
  static async findActive() {
    return await User.find({ isActive: true });
  }
}

module.exports = UserRepository;

// Service using Repository
class UserServiceWithRepository {
  static async getAllActiveUsers() {
    // Use repository instead of direct model access
    return await UserRepository.findActive();
  }
  
  static async createUser(userData) {
    // Check if exists
    const existing = await UserRepository.findByEmail(userData.email);
    if (existing) {
      throw new Error('Email already exists');
    }
    
    // Create via repository
    return await UserRepository.create(userData);
  }
}

// ============================================
// 4. LAYERED ARCHITECTURE
// ============================================

/**
 * Layered architecture with clear separation
 * 
 * Layers (bottom to top):
 * 1. Data Layer (Models, Repositories)
 * 2. Business Layer (Services)
 * 3. Presentation Layer (Controllers, Views)
 * 4. API Layer (Routes)
 */

/**
 * PROJECT STRUCTURE:
 * 
 * app/
 * ├── data/
 * │   ├── models/
 * │   │   └── User.js
 * │   └── repositories/
 * │       └── userRepository.js
 * ├── business/
 * │   └── services/
 * │       └── userService.js
 * ├── presentation/
 * │   ├── controllers/
 * │   │   └── userController.js
 * │   └── views/
 * │       └── userView.js
 * ├── api/
 * │   └── routes/
 * │       └── userRoutes.js
 * └── app.js
 */

// Complete layered example
// Data Layer
const UserModel = require('./data/models/User');
const UserRepository = require('./data/repositories/userRepository');

// Business Layer
const UserService = require('./business/services/userService');

// Presentation Layer
const UserController = require('./presentation/controllers/userController');
const UserView = require('./presentation/views/userView');

// API Layer
const userRoutes = require('./api/routes/userRoutes');

// ============================================
// 5. CLEAN ARCHITECTURE
// ============================================

/**
 * Clean Architecture principles:
 * - Dependency inversion
 * - Separation of concerns
 * - Testability
 * - Independence from frameworks
 */

// Domain entities (core business logic)
// domain/entities/User.js
class UserEntity {
  constructor({ id, name, email, age }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.age = age;
  }
  
  // Business logic
  isAdult() {
    return this.age >= 18;
  }
  
  getDisplayName() {
    return `${this.name} (${this.email})`;
  }
}

// Use cases (application logic)
// usecases/CreateUserUseCase.js
class CreateUserUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }
  
  async execute(userData) {
    // Validate
    if (!userData.name || !userData.email) {
      throw new Error('Name and email required');
    }
    
    // Check if exists
    const existing = await this.userRepository.findByEmail(userData.email);
    if (existing) {
      throw new Error('Email already exists');
    }
    
    // Create entity
    const user = new UserEntity(userData);
    
    // Save via repository
    return await this.userRepository.create(user);
  }
}

// Adapters (interface adapters)
// adapters/controllers/UserController.js
class CleanUserController {
  constructor(createUserUseCase) {
    this.createUserUseCase = createUserUseCase;
  }
  
  async createUser(req, res) {
    try {
      const user = await this.createUserUseCase.execute(req.body);
      res.status(201).json({ success: true, data: user });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

// ============================================
// 6. COMPLETE MVC EXAMPLE
// ============================================

/**
 * Full MVC implementation
 */

// Model
const Post = mongoose.model('Post', new mongoose.Schema({
  title: String,
  content: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}));

// View
const postView = {
  single: (post) => ({
    id: post._id,
    title: post.title,
    content: post.content,
    author: post.author?.name
  })
};

// Controller
class PostController {
  static async getAllPosts(req, res, next) {
    try {
      const posts = await Post.find().populate('author');
      res.json({
        success: true,
        data: posts.map(post => postView.single(post))
      });
    } catch (error) {
      next(error);
    }
  }
  
  static async createPost(req, res, next) {
    try {
      const post = new Post(req.body);
      await post.save();
      res.status(201).json({
        success: true,
        data: postView.single(post)
      });
    } catch (error) {
      next(error);
    }
  }
}

// Routes
const postRoutes = express.Router();
postRoutes.get('/', PostController.getAllPosts);
postRoutes.post('/', PostController.createPost);

app.use('/api/posts', postRoutes);

// ============================================
// 7. PATTERN COMPARISON
// ============================================

/**
 * MVC vs Service Layer vs Repository
 * 
 * MVC:
 * - Simple structure
 * - Good for small apps
 * - Business logic in models or controllers
 * 
 * MVC + Service Layer:
 * - Reusable business logic
 * - Better for medium apps
 * - Controllers stay thin
 * 
 * MVC + Service + Repository:
 * - Full separation
 * - Best for large apps
 * - Easy to test and maintain
 * - Database abstraction
 */

// ============================================
// 8. BEST PRACTICES
// ============================================

/**
 * MVC Best Practices:
 * 
 * 1. Controllers should be thin
 *    - Only handle HTTP concerns
 *    - Delegate business logic to services
 * 
 * 2. Models should contain data logic
 *    - Schema definitions
 *    - Data validation
 *    - Instance/static methods
 * 
 * 3. Views should only format data
 *    - No business logic
 *    - Pure transformation
 * 
 * 4. Services contain business logic
 *    - Reusable across controllers
 *    - Testable independently
 * 
 * 5. Keep layers independent
 *    - Controllers don't know about database
 *    - Services don't know about HTTP
 */

// ============================================
// SUMMARY
// ============================================

/**
 * ARCHITECTURAL PATTERNS SUMMARY:
 * 
 * 1. MVC: Model-View-Controller separation
 * 2. Service Layer: Business logic layer
 * 3. Repository: Data access abstraction
 * 4. Layered: Clear layer separation
 * 5. Clean Architecture: Dependency inversion
 * 6. Choose pattern based on app size
 * 7. Keep controllers thin
 * 8. Separate concerns properly
 */