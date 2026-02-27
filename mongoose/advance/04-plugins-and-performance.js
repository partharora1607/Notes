/**
 * ============================================
 * MONGOOSE PLUGINS & PERFORMANCE
 * ============================================
 * 
 * 1. What are Plugins
 * 2. Creating Plugins
 * 3. Using Plugins
 * 4. Performance Optimization
 * 5. Best Practices
 */

const mongoose = require('mongoose');

// ============================================
// 1. WHAT ARE PLUGINS
// ============================================

/**
 * PLUGINS:
 * 
 * Plugins are reusable pieces of schema functionality.
 * 
 * Benefits:
 * - Reusable code
 * - DRY principle
 * - Community plugins
 */

// ============================================
// 2. CREATING PLUGINS
// ============================================

/**
 * PLUGIN EXAMPLE: Timestamps
 */

const timestampsPlugin = function(schema) {
  schema.add({
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
  });

  schema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
  });
};

// Use Plugin
userSchema.plugin(timestampsPlugin);

/**
 * PLUGIN EXAMPLE: Soft Delete
 */

const softDeletePlugin = function(schema) {
  schema.add({
    deletedAt: Date,
    isDeleted: { type: Boolean, default: false }
  });

  schema.methods.softDelete = function() {
    this.isDeleted = true;
    this.deletedAt = Date.now();
    return this.save();
  };

  schema.methods.restore = function() {
    this.isDeleted = false;
    this.deletedAt = null;
    return this.save();
  };

  // Modify find to exclude deleted
  schema.pre('find', function() {
    if (!this.getQuery().includeDeleted) {
      this.where({ isDeleted: false });
    }
  });
};

// ============================================
// 3. USING PLUGINS
// ============================================

/**
 * USING PLUGINS:
 */

// Apply Plugin
userSchema.plugin(softDeletePlugin);

// Use Plugin Methods
const user = await User.findById(userId);
await user.softDelete();
await user.restore();

// ============================================
// 4. PERFORMANCE OPTIMIZATION
// ============================================

/**
 * PERFORMANCE TIPS:
 * 
 * 1. Use lean() for read-only queries
 * 2. Use select() to limit fields
 * 3. Use indexes
 * 4. Use connection pooling
 * 5. Use lean() with populate
 */

// Lean Query (Faster)
const leanQuery = async () => {
  const users = await User.find().lean();
  // Returns plain objects, not Mongoose documents
  return users;
};

// Select Specific Fields
const selectFields = async () => {
  const users = await User.find().select('name email');
  return users;
};

// ============================================
// SUMMARY
// ============================================

/**
 * PLUGINS & PERFORMANCE SUMMARY:
 * 
 * 1. Plugins: Reusable schema functionality
 * 2. Performance: Use lean(), select(), indexes
 * 3. Best Practices: Optimize queries, use pooling
 */