/**
 * ============================================
 * MONGOOSE QUERIES & METHODS
 * ============================================
 * 
 * 1. Query Basics
 * 2. Query Methods
 * 3. Query Operators
 * 4. Query Chaining
 * 5. Instance Methods
 * 6. Static Methods
 * 7. Query Helpers
 */

const mongoose = require('mongoose');

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  salary: Number,
  isActive: Boolean,
  tags: [String],
  address: {
    city: String,
    country: String
  },
  createdAt: Date
});

const User = mongoose.model('User', userSchema);

// ============================================
// 1. QUERY BASICS
// ============================================

/**
 * QUERY METHODS:
 * 
 * - find()
 * - findOne()
 * - findById()
 * - countDocuments()
 * - exists()
 */

// Basic Find
const findUsers = async () => {
  const users = await User.find();
  return users;
};

// Find with Filter
const findActiveUsers = async () => {
  const users = await User.find({ isActive: true });
  return users;
};

// Find One
const findOneUser = async () => {
  const user = await User.findOne({ email: 'john@example.com' });
  return user;
};

// Find By ID
const findUserById = async (userId) => {
  const user = await User.findById(userId);
  return user;
};

// ============================================
// 2. QUERY CHAINING
// ============================================

/**
 * QUERY CHAINING:
 * 
 * Mongoose queries are chainable.
 */

// Chainable Query
const chainedQuery = async () => {
  const users = await User
    .find({ isActive: true })
    .where('age').gte(18).lte(65)
    .where('name').equals('John')
    .select('name email age')
    .sort({ age: -1 })
    .limit(10)
    .skip(0);
  
  return users;
};

// ============================================
// 3. QUERY METHODS
// ============================================

/**
 * QUERY METHODS:
 * 
 * - where() - Add condition
 * - select() - Select fields
 * - sort() - Sort results
 * - limit() - Limit results
 * - skip() - Skip results
 * - lean() - Return plain objects
 * - populate() - Populate references
 * - exec() - Execute query
 */

// Select Fields
const selectFields = async () => {
  const users = await User.find().select('name email');
  return users;
};

// Exclude Fields
const excludeFields = async () => {
  const users = await User.find().select('-password -__v');
  return users;
};

// Sort
const sortUsers = async () => {
  const users = await User.find().sort({ age: -1, name: 1 });
  return users;
};

// Limit and Skip (Pagination)
const paginateUsers = async (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  const users = await User.find()
    .skip(skip)
    .limit(limit);
  return users;
};

// Lean (Faster, returns plain objects)
const leanQuery = async () => {
  const users = await User.find().lean();
  // Returns plain JavaScript objects, not Mongoose documents
  return users;
};

// ============================================
// 4. QUERY OPERATORS
// ============================================

/**
 * QUERY OPERATORS:
 * 
 * - $eq, $ne
 * - $gt, $gte, $lt, $lte
 * - $in, $nin
 * - $and, $or, $nor
 * - $exists
 * - $regex
 */

// Comparison Operators
const comparisonQueries = async () => {
  // Equal
  await User.find({ age: 30 });
  
  // Not equal
  await User.find({ age: { $ne: 30 } });
  
  // Greater than
  await User.find({ age: { $gt: 25 } });
  
  // Greater than or equal
  await User.find({ age: { $gte: 18 } });
  
  // Less than
  await User.find({ age: { $lt: 65 } });
  
  // Less than or equal
  await User.find({ age: { $lte: 30 } });
};

// In Operator
const inQuery = async () => {
  const users = await User.find({ age: { $in: [25, 30, 35] } });
  return users;
};

// Logical Operators
const logicalQueries = async () => {
  // AND
  const users = await User.find({
    $and: [
      { age: { $gte: 18 } },
      { age: { $lte: 65 } },
      { isActive: true }
    ]
  });
  
  // OR
  const usersOr = await User.find({
    $or: [
      { age: { $lt: 18 } },
      { age: { $gt: 65 } }
    ]
  });
  
  return { users, usersOr };
};

// Regex
const regexQuery = async () => {
  const users = await User.find({
    name: { $regex: /john/i }  // Case-insensitive
  });
  return users;
};

// ============================================
// 5. INSTANCE METHODS
// ============================================

/**
 * INSTANCE METHODS:
 * 
 * Methods available on document instances.
 */

// Define Instance Method
userSchema.methods.getFullName = function() {
  return `${this.name} (${this.email})`;
};

userSchema.methods.isAdult = function() {
  return this.age >= 18;
};

userSchema.methods.incrementAge = async function() {
  this.age += 1;
  await this.save();
  return this;
};

// Usage
const useInstanceMethods = async () => {
  const user = await User.findById(userId);
  console.log(user.getFullName());
  console.log(user.isAdult());
  await user.incrementAge();
};

// ============================================
// 6. STATIC METHODS
// ============================================

/**
 * STATIC METHODS:
 * 
 * Methods available on the model.
 */

// Define Static Method
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email: email });
};

userSchema.statics.findAdults = function() {
  return this.find({ age: { $gte: 18 } });
};

userSchema.statics.findByRole = function(role) {
  return this.find({ role: role });
};

// Usage
const useStaticMethods = async () => {
  const user = await User.findByEmail('john@example.com');
  const adults = await User.findAdults();
  const admins = await User.findByRole('admin');
};

// ============================================
// 7. QUERY HELPERS
// ============================================

/**
 * QUERY HELPERS:
 * 
 * Custom query methods.
 */

// Define Query Helper
userSchema.query.byName = function(name) {
  return this.where({ name: new RegExp(name, 'i') });
};

userSchema.query.active = function() {
  return this.where({ isActive: true });
};

userSchema.query.adults = function() {
  return this.where({ age: { $gte: 18 } });
};

// Usage
const useQueryHelpers = async () => {
  const users = await User
    .find()
    .byName('john')
    .active()
    .adults();
  
  return users;
};

// ============================================
// 8. COMPLETE QUERY EXAMPLES
// ============================================

/**
 * REAL-WORLD QUERY EXAMPLES:
 */

// Search Active Users by Age Range
const searchActiveUsers = async (minAge, maxAge) => {
  const users = await User.find({
    isActive: true,
    age: { $gte: minAge, $lte: maxAge }
  })
    .select('name email age')
    .sort({ age: 1 })
    .limit(20);
  
  return users;
};

// Complex Search Query
const complexSearch = async (searchTerm) => {
  const users = await User.find({
    $or: [
      { name: { $regex: searchTerm, $options: 'i' } },
      { email: { $regex: searchTerm, $options: 'i' } }
    ],
    isActive: true,
    age: { $gte: 18 }
  })
    .sort({ createdAt: -1 })
    .limit(50);
  
  return users;
};

// ============================================
// SUMMARY
// ============================================

/**
 * QUERIES & METHODS SUMMARY:
 * 
 * Query Methods: find(), findOne(), findById()
 * Query Chaining: where(), select(), sort(), limit()
 * Operators: $gt, $gte, $in, $and, $or, $regex
 * Instance Methods: Available on documents
 * Static Methods: Available on models
 * Query Helpers: Custom query methods
 */