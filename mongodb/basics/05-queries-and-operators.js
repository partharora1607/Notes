/**
 * ============================================
 * MONGODB QUERIES & OPERATORS
 * ============================================
 * 
 * 1. Query Basics
 * 2. Comparison Operators
 * 3. Logical Operators
 * 4. Array Operators
 * 5. Element Operators
 * 6. Evaluation Operators
 * 7. Multiple Examples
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
 * BASIC QUERIES:
 * 
 * - Exact match
 * - Field selection
 * - Sorting
 * - Limiting
 */

// Exact Match
const exactMatch = async () => {
  const users = await User.find({ name: 'John' });
  return users;
};

// Multiple Conditions (AND)
const multipleConditions = async () => {
  const users = await User.find({
    name: 'John',
    age: 30,
    isActive: true
  });
  return users;
};

// Field Selection
const selectFields = async () => {
  const users = await User.find().select('name email');
  return users;
};

// Exclude Fields
const excludeFields = async () => {
  const users = await User.find().select('-password -__v');
  return users;
};

// ============================================
// 2. COMPARISON OPERATORS
// ============================================

/**
 * COMPARISON OPERATORS:
 * 
 * - $eq - Equal
 * - $ne - Not equal
 * - $gt - Greater than
 * - $gte - Greater than or equal
 * - $lt - Less than
 * - $lte - Less than or equal
 * - $in - In array
 * - $nin - Not in array
 */

// $eq - Equal
const equalQuery = async () => {
  const users = await User.find({ age: { $eq: 30 } });
  // Same as: User.find({ age: 30 })
  return users;
};

// $ne - Not Equal
const notEqualQuery = async () => {
  const users = await User.find({ age: { $ne: 30 } });
  return users;
};

// $gt - Greater Than
const greaterThanQuery = async () => {
  const users = await User.find({ age: { $gt: 25 } });
  return users;
};

// $gte - Greater Than or Equal
const greaterThanEqualQuery = async () => {
  const users = await User.find({ age: { $gte: 18 } });
  return users;
};

// $lt - Less Than
const lessThanQuery = async () => {
  const users = await User.find({ age: { $lt: 65 } });
  return users;
};

// $lte - Less Than or Equal
const lessThanEqualQuery = async () => {
  const users = await User.find({ age: { $lte: 30 } });
  return users;
};

// Range Query
const rangeQuery = async () => {
  const users = await User.find({
    age: { $gte: 18, $lte: 65 }
  });
  return users;
};

// $in - In Array
const inQuery = async () => {
  const users = await User.find({
    age: { $in: [25, 30, 35] }
  });
  return users;
};

// $nin - Not In Array
const notInQuery = async () => {
  const users = await User.find({
    age: { $nin: [25, 30, 35] }
  });
  return users;
};

// ============================================
// 3. LOGICAL OPERATORS
// ============================================

/**
 * LOGICAL OPERATORS:
 * 
 * - $and - AND condition
 * - $or - OR condition
 * - $nor - NOR condition
 * - $not - NOT condition
 */

// $and - AND
const andQuery = async () => {
  const users = await User.find({
    $and: [
      { age: { $gte: 18 } },
      { age: { $lte: 65 } },
      { isActive: true }
    ]
  });
  return users;
};

// $or - OR
const orQuery = async () => {
  const users = await User.find({
    $or: [
      { age: { $lt: 18 } },
      { age: { $gt: 65 } }
    ]
  });
  return users;
};

// $nor - NOR
const norQuery = async () => {
  const users = await User.find({
    $nor: [
      { age: { $lt: 18 } },
      { isActive: false }
    ]
  });
  return users;
};

// $not - NOT
const notQuery = async () => {
  const users = await User.find({
    age: { $not: { $gt: 30 } }
  });
  return users;
};

// Complex Logical Query
const complexQuery = async () => {
  const users = await User.find({
    $and: [
      { $or: [{ age: { $gte: 18 } }, { isActive: true }] },
      { salary: { $gt: 50000 } }
    ]
  });
  return users;
};

// ============================================
// 4. ARRAY OPERATORS
// ============================================

/**
 * ARRAY OPERATORS:
 * 
 * - $all - All elements match
 * - $elemMatch - Element matches
 * - $size - Array size
 */

// $all - All Elements Match
const allQuery = async () => {
  const users = await User.find({
    tags: { $all: ['developer', 'javascript'] }
  });
  return users;
};

// $elemMatch - Element Matches
const elemMatchQuery = async () => {
  const users = await User.find({
    tags: { $elemMatch: { $eq: 'developer' } }
  });
  return users;
};

// $size - Array Size
const sizeQuery = async () => {
  const users = await User.find({
    tags: { $size: 3 }
  });
  return users;
};

// ============================================
// 5. ELEMENT OPERATORS
// ============================================

/**
 * ELEMENT OPERATORS:
 * 
 * - $exists - Field exists
 * - $type - Field type
 */

// $exists - Field Exists
const existsQuery = async () => {
  // Find users with email field
  const users = await User.find({
    email: { $exists: true }
  });
  
  // Find users without email field
  const usersWithoutEmail = await User.find({
    email: { $exists: false }
  });
  
  return { users, usersWithoutEmail };
};

// $type - Field Type
const typeQuery = async () => {
  // Find where age is a number
  const users = await User.find({
    age: { $type: 'number' }
  });
  return users;
};

// ============================================
// 6. EVALUATION OPERATORS
// ============================================

/**
 * EVALUATION OPERATORS:
 * 
 * - $regex - Regular expression
 * - $text - Text search
 * - $mod - Modulo
 * - $expr - Expression
 */

// $regex - Regular Expression
const regexQuery = async () => {
  // Case-insensitive search
  const users = await User.find({
    name: { $regex: /john/i }
  });
  
  // Starts with
  const usersStartsWith = await User.find({
    name: { $regex: /^John/ }
  });
  
  // Ends with
  const usersEndsWith = await User.find({
    name: { $regex: /Doe$/ }
  });
  
  return { users, usersStartsWith, usersEndsWith };
};

// $expr - Expression
const exprQuery = async () => {
  // Compare fields
  const users = await User.find({
    $expr: { $gt: ['$salary', '$age'] }
  });
  return users;
};

// ============================================
// 7. NESTED FIELD QUERIES
// ============================================

/**
 * NESTED FIELD QUERIES:
 * 
 * Use dot notation for nested fields.
 */

// Nested Field Query
const nestedQuery = async () => {
  const users = await User.find({
    'address.city': 'New York'
  });
  return users;
};

// Nested with Operators
const nestedWithOperators = async () => {
  const users = await User.find({
    'address.city': { $in: ['New York', 'Los Angeles'] }
  });
  return users;
};

// ============================================
// 8. SORTING, LIMITING, SKIPPING
// ============================================

/**
 * SORTING & PAGINATION:
 */

// Sort
const sortQuery = async () => {
  // Ascending
  const usersAsc = await User.find().sort({ age: 1 });
  
  // Descending
  const usersDesc = await User.find().sort({ age: -1 });
  
  // Multiple fields
  const usersMulti = await User.find().sort({ age: -1, name: 1 });
  
  return { usersAsc, usersDesc, usersMulti };
};

// Limit
const limitQuery = async () => {
  const users = await User.find().limit(10);
  return users;
};

// Skip (Pagination)
const skipQuery = async () => {
  const page = 2;
  const limit = 10;
  const users = await User.find()
    .skip((page - 1) * limit)
    .limit(limit);
  return users;
};

// ============================================
// 9. COMPLETE QUERY EXAMPLES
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

// Find Users by City and Tags
const findUsersByCityAndTags = async (city, tags) => {
  const users = await User.find({
    'address.city': city,
    tags: { $in: tags }
  });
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
 * QUERIES & OPERATORS SUMMARY:
 * 
 * Comparison: $eq, $ne, $gt, $gte, $lt, $lte, $in, $nin
 * Logical: $and, $or, $nor, $not
 * Array: $all, $elemMatch, $size
 * Element: $exists, $type
 * Evaluation: $regex, $expr
 * Sorting: sort(), limit(), skip()
 */