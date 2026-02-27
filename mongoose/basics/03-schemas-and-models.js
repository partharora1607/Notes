/**
 * ============================================
 * MONGOOSE SCHEMAS & MODELS
 * ============================================
 * 
 * 1. What is a Schema
 * 2. Creating Schemas
 * 3. Schema Types
 * 4. Schema Options
 * 5. Models
 * 6. Schema Methods
 * 7. Virtuals
 */

const mongoose = require('mongoose');

// ============================================
// 1. WHAT IS A SCHEMA
// ============================================

/**
 * SCHEMA:
 * 
 * Schema defines the structure of documents.
 * It's like a blueprint for your data.
 * 
 * Model = Schema + Collection Name
 * 
 * Schema → Model → Document
 */

// ============================================
// 2. CREATING SCHEMAS
// ============================================

/**
 * BASIC SCHEMA:
 */

// Simple Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number
});

// Create Model
const User = mongoose.model('User', userSchema);

// ============================================
// 3. SCHEMA TYPES
// ============================================

/**
 * SCHEMA TYPES:
 * 
 * - String
 * - Number
 * - Date
 * - Buffer
 * - Boolean
 * - ObjectId
 * - Array
 * - Mixed
 * - Decimal128
 * - Map
 */

// Schema with All Types
const productSchema = new mongoose.Schema({
  // String
  name: String,
  description: String,
  
  // Number
  price: Number,
  quantity: Number,
  
  // Boolean
  inStock: Boolean,
  isActive: Boolean,
  
  // Date
  createdAt: Date,
  updatedAt: Date,
  
  // ObjectId (Reference)
  categoryId: mongoose.Schema.Types.ObjectId,
  
  // Array
  tags: [String],
  images: [String],
  
  // Nested Object
  details: {
    weight: Number,
    dimensions: {
      width: Number,
      height: Number,
      depth: Number
    }
  },
  
  // Mixed (Any type)
  metadata: mongoose.Schema.Types.Mixed,
  
  // Map
  attributes: Map,
  of: String
});

// ============================================
// 4. SCHEMA OPTIONS
// ============================================

/**
 * SCHEMA OPTIONS:
 * 
 * - required: Field is required
 * - default: Default value
 * - unique: Unique value
 * - index: Create index
 * - lowercase: Convert to lowercase
 * - uppercase: Convert to uppercase
 * - trim: Remove whitespace
 * - min/max: Min/max values
 * - enum: Allowed values
 * - validate: Custom validation
 * - select: Include/exclude in queries
 */

// Schema with Options
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 50
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: function(v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      },
      message: 'Invalid email format'
    }
  },
  age: {
    type: Number,
    min: 0,
    max: 120
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'moderator'],
    default: 'user'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  password: {
    type: String,
    required: true,
    select: false  // Don't return by default
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// ============================================
// 5. MODELS
// ============================================

/**
 * MODELS:
 * 
 * Model is a class that creates documents.
 * Model name should be singular, Mongoose makes it plural.
 */

// Create Model
const User = mongoose.model('User', userSchema);

// Model name 'User' → Collection name 'users'

// Use Model
const user = new User({
  name: 'John',
  email: 'john@example.com',
  age: 30
});

// ============================================
// 6. SCHEMA METHODS
// ============================================

/**
 * INSTANCE METHODS:
 * 
 * Methods available on document instances.
 */

userSchema.methods.getFullName = function() {
  return `${this.name} (${this.email})`;
};

userSchema.methods.isAdult = function() {
  return this.age >= 18;
};

// Usage
const user = new User({ name: 'John', email: 'j@e.com', age: 25 });
console.log(user.getFullName()); // "John (j@e.com)"
console.log(user.isAdult());     // true

/**
 * STATIC METHODS:
 * 
 * Methods available on the model.
 */

userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email: email });
};

userSchema.statics.findAdults = function() {
  return this.find({ age: { $gte: 18 } });
};

// Usage
const user = await User.findByEmail('john@example.com');
const adults = await User.findAdults();

// ============================================
// 7. VIRTUALS
// ============================================

/**
 * VIRTUALS:
 * 
 * Virtual properties that don't exist in database.
 * Computed from other fields.
 */

userSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

userSchema.virtual('fullName').set(function(v) {
  const parts = v.split(' ');
  this.firstName = parts[0];
  this.lastName = parts[1];
});

// Enable virtuals in JSON
userSchema.set('toJSON', { virtuals: true });

// Usage
const user = new User({ firstName: 'John', lastName: 'Doe' });
console.log(user.fullName); // "John Doe"

// ============================================
// 8. PRE/POST HOOKS (MIDDLEWARE)
// ============================================

/**
 * PRE HOOKS:
 * 
 * Run before certain operations.
 */

// Before save
userSchema.pre('save', function(next) {
  // Hash password before saving
  if (this.isModified('password')) {
    this.password = hashPassword(this.password);
  }
  next();
});

// Before remove
userSchema.pre('remove', function(next) {
  // Delete related documents
  this.model('Post').deleteMany({ userId: this._id }, next);
});

/**
 * POST HOOKS:
 * 
 * Run after certain operations.
 */

userSchema.post('save', function(doc, next) {
  console.log('User saved:', doc._id);
  next();
});

// ============================================
// 9. COMPLETE SCHEMA EXAMPLE
// ============================================

/**
 * COMPLETE USER SCHEMA:
 */

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: function(v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      },
      message: 'Invalid email'
    }
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false
  },
  age: {
    type: Number,
    min: 0,
    max: 120
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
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
}, {
  timestamps: true,  // Auto add createdAt and updatedAt
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual
userSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Instance Method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Static Method
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email: email.toLowerCase() });
};

// Pre Hook
userSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  this.updatedAt = Date.now();
  next();
});

// Create Model
const User = mongoose.model('User', userSchema);

// ============================================
// SUMMARY
// ============================================

/**
 * SCHEMAS & MODELS SUMMARY:
 * 
 * 1. Schema: Defines document structure
 * 2. Types: String, Number, Date, Boolean, Array, Object
 * 3. Options: required, default, unique, validate, enum
 * 4. Model: Schema + Collection name
 * 5. Methods: Instance methods and static methods
 * 6. Virtuals: Computed properties
 * 7. Hooks: Pre/post middleware
 */