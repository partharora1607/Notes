/**
 * ============================================
 * MONGOOSE MIDDLEWARE & HOOKS
 * ============================================
 * 
 * 1. What is Middleware
 * 2. Document Middleware
 * 3. Query Middleware
 * 4. Aggregate Middleware
 * 5. Model Middleware
 * 6. Multiple Examples
 */

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  age: Number,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
});

// ============================================
// 1. WHAT IS MIDDLEWARE
// ============================================

/**
 * MIDDLEWARE (HOOKS):
 * 
 * Functions that run at specific stages of
 * document/query lifecycle.
 * 
 * Types:
 * - Document middleware
 * - Query middleware
 * - Aggregate middleware
 * - Model middleware
 */

// ============================================
// 2. DOCUMENT MIDDLEWARE
// ============================================

/**
 * DOCUMENT MIDDLEWARE:
 * 
 * Runs on document instances.
 * 
 * Hooks:
 * - validate
 * - save
 * - remove
 * - updateOne
 * - deleteOne
 * - init
 */

// Pre Save Hook
userSchema.pre('save', async function(next) {
  // Hash password before saving
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  
  // Update timestamp
  this.updatedAt = Date.now();
  
  next();
});

// Post Save Hook
userSchema.post('save', function(doc, next) {
  console.log('User saved:', doc._id);
  next();
});

// Pre Remove Hook
userSchema.pre('remove', async function(next) {
  // Delete related documents
  await mongoose.model('Post').deleteMany({ userId: this._id });
  next();
});

// Post Remove Hook
userSchema.post('remove', function(doc, next) {
  console.log('User removed:', doc._id);
  next();
});

// Pre Validate Hook
userSchema.pre('validate', function(next) {
  // Custom validation before Mongoose validation
  if (this.age < 0) {
    this.invalidate('age', 'Age cannot be negative');
  }
  next();
});

// ============================================
// 3. QUERY MIDDLEWARE
// ============================================

/**
 * QUERY MIDDLEWARE:
 * 
 * Runs on query operations.
 * 
 * Hooks:
 * - find
 * - findOne
 * - findOneAndUpdate
 * - findOneAndDelete
 * - count
 * - update
 * - updateOne
 * - updateMany
 * - deleteOne
 * - deleteMany
 */

// Pre Find Hook
userSchema.pre('find', function(next) {
  // Only return active users by default
  this.where({ isActive: true });
  next();
});

// Pre FindOne Hook
userSchema.pre('findOne', function(next) {
  // Add default filter
  if (!this.getQuery().isActive) {
    this.where({ isActive: true });
  }
  next();
});

// Post Find Hook
userSchema.post('find', function(docs, next) {
  console.log(`Found ${docs.length} users`);
  next();
});

// Pre Update Hook
userSchema.pre('updateOne', function(next) {
  // Update timestamp
  this.set({ updatedAt: Date.now() });
  next();
});

// ============================================
// 4. AGGREGATE MIDDLEWARE
// ============================================

/**
 * AGGREGATE MIDDLEWARE:
 * 
 * Runs on aggregation operations.
 */

// Pre Aggregate Hook
userSchema.pre('aggregate', function(next) {
  // Add default match stage
  this.pipeline().unshift({ $match: { isActive: true } });
  next();
});

// ============================================
// 5. COMPLETE MIDDLEWARE EXAMPLE
// ============================================

/**
 * COMPLETE USER SCHEMA WITH MIDDLEWARE:
 */

const completeUserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
    select: false
  },
  age: Number,
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Pre Save: Hash Password
completeUserSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  this.updatedAt = Date.now();
  next();
});

// Pre Save: Validate Email
completeUserSchema.pre('save', function(next) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
    return next(new Error('Invalid email format'));
  }
  next();
});

// Post Save: Log
completeUserSchema.post('save', function(doc, next) {
  console.log(`User ${doc._id} saved`);
  next();
});

// Pre Remove: Cleanup
completeUserSchema.pre('remove', async function(next) {
  // Delete related posts
  await mongoose.model('Post').deleteMany({ userId: this._id });
  // Delete related comments
  await mongoose.model('Comment').deleteMany({ userId: this._id });
  next();
});

// Pre Find: Default Filter
completeUserSchema.pre('find', function(next) {
  // Only active users by default
  if (!this.getQuery().includeInactive) {
    this.where({ isActive: true });
  }
  next();
});

// Pre Update: Update Timestamp
completeUserSchema.pre(['updateOne', 'findOneAndUpdate'], function(next) {
  this.set({ updatedAt: Date.now() });
  next();
});

const CompleteUser = mongoose.model('CompleteUser', completeUserSchema);

// ============================================
// 6. CONDITIONAL MIDDLEWARE
// ============================================

/**
 * CONDITIONAL MIDDLEWARE:
 * 
 * Run middleware conditionally.
 */

// Conditional Pre Save
userSchema.pre('save', function(next) {
  // Only run if password is modified
  if (!this.isModified('password')) {
    return next();
  }
  
  // Hash password
  this.password = bcrypt.hashSync(this.password, 10);
  next();
});

// ============================================
// 7. ASYNC MIDDLEWARE
// ============================================

/**
 * ASYNC MIDDLEWARE:
 * 
 * Middleware can be async.
 */

// Async Pre Save
userSchema.pre('save', async function(next) {
  try {
    // Async operation
    const exists = await User.findOne({ email: this.email });
    if (exists && exists._id.toString() !== this._id.toString()) {
      return next(new Error('Email already exists'));
    }
    next();
  } catch (error) {
    next(error);
  }
});

// ============================================
// SUMMARY
// ============================================

/**
 * MIDDLEWARE & HOOKS SUMMARY:
 * 
 * Document Middleware: validate, save, remove
 * Query Middleware: find, findOne, update, delete
 * Aggregate Middleware: aggregate
 * Use Cases: Validation, hashing, timestamps, cleanup
 * Best Practices: Use async/await, handle errors
 */