/**
 * ============================================
 * MONGOOSE VALIDATION
 * ============================================
 * 
 * 1. Built-in Validators
 * 2. Custom Validators
 * 3. Async Validators
 * 4. Validation Errors
 * 5. Multiple Examples
 */

const mongoose = require('mongoose');

// ============================================
// 1. BUILT-IN VALIDATORS
// ============================================

/**
 * BUILT-IN VALIDATORS:
 * 
 * - required
 * - min/max (Number)
 * - minlength/maxlength (String)
 * - enum
 * - match (regex)
 */

// Schema with Built-in Validators
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 50
  },
  email: {
    type: String,
    required: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  age: {
    type: Number,
    min: 0,
    max: 120
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'moderator'],
    required: true
  }
});

// ============================================
// 2. CUSTOM VALIDATORS
// ============================================

/**
 * CUSTOM VALIDATORS:
 */

// Custom Validator
userSchema.path('email').validate(function(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}, 'Invalid email format');

// Custom Validator with Message
userSchema.path('age').validate({
  validator: function(value) {
    return value >= 0 && value <= 120;
  },
  message: 'Age must be between 0 and 120'
});

// ============================================
// 3. ASYNC VALIDATORS
// ============================================

/**
 * ASYNC VALIDATORS:
 */

// Async Validator
userSchema.path('email').validate({
  validator: async function(value) {
    const user = await mongoose.model('User').findOne({ email: value });
    return !user || user._id.toString() === this._id.toString();
  },
  message: 'Email already exists'
});

// ============================================
// SUMMARY
// ============================================

/**
 * VALIDATION SUMMARY:
 * 
 * 1. Built-in: required, min, max, enum, match
 * 2. Custom: Define custom validation functions
 * 3. Async: Validators that need async operations
 * 4. Errors: Handle validation errors
 */