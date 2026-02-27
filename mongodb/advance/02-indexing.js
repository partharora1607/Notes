/**
 * ============================================
 * MONGODB INDEXING
 * ============================================
 * 
 * 1. What is Indexing
 * 2. Types of Indexes
 * 3. Creating Indexes
 * 4. Index Strategies
 * 5. Performance Optimization
 * 6. Multiple Examples
 */

const mongoose = require('mongoose');

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  city: String,
  country: String,
  createdAt: Date,
  tags: [String]
});

const User = mongoose.model('User', userSchema);

// ============================================
// 1. WHAT IS INDEXING
// ============================================

/**
 * INDEXING:
 * 
 * Indexes improve query performance by providing
 * fast access to data.
 * 
 * Without Index:
 * - Full collection scan
 * - Slow for large collections
 * 
 * With Index:
 * - Direct access to documents
 * - Fast queries
 * 
 * Trade-off:
 * - Faster reads
 * - Slower writes (index maintenance)
 * - Additional storage
 */

/**
 * INDEX ANALOGY:
 * 
 * Like a book index:
 * - Without index: Read entire book to find topic
 * - With index: Look up page number directly
 */

// ============================================
// 2. TYPES OF INDEXES
// ============================================

/**
 * INDEX TYPES:
 * 
 * 1. Single Field Index
 * 2. Compound Index
 * 3. Multikey Index (Array)
 * 4. Text Index
 * 5. Geospatial Index
 * 6. Hashed Index
 * 7. TTL Index
 * 8. Sparse Index
 * 9. Unique Index
 */

// ============================================
// 3. CREATING INDEXES
// ============================================

/**
 * METHOD 1: Schema Index
 */

// Single Field Index
userSchema.index({ email: 1 });  // 1 = ascending, -1 = descending

// Compound Index
userSchema.index({ name: 1, age: -1 });

// Unique Index
userSchema.index({ email: 1 }, { unique: true });

// Text Index
userSchema.index({ name: 'text', email: 'text' });

// TTL Index (Time To Live)
userSchema.index({ createdAt: 1 }, { expireAfterSeconds: 3600 });

/**
 * METHOD 2: createIndex()
 */

// Create Index
const createIndexes = async () => {
  // Single field
  await User.createIndex({ email: 1 });
  
  // Compound
  await User.createIndex({ name: 1, age: -1 });
  
  // Unique
  await User.createIndex({ email: 1 }, { unique: true });
  
  // Sparse (only index documents with field)
  await User.createIndex({ phone: 1 }, { sparse: true });
  
  // Background (non-blocking)
  await User.createIndex({ city: 1 }, { background: true });
};

/**
 * METHOD 3: ensureIndex()
 */

// Ensure Index (create if doesn't exist)
const ensureIndexes = async () => {
  await User.ensureIndex({ email: 1 });
};

// ============================================
// 4. SINGLE FIELD INDEX
// ============================================

/**
 * SINGLE FIELD INDEX:
 * 
 * Index on one field.
 */

// Create Single Field Index
userSchema.index({ email: 1 });

// Query using index
const findUserByEmail = async (email) => {
  // This query will use the email index
  const user = await User.findOne({ email: email });
  return user;
};

// ============================================
// 5. COMPOUND INDEX
// ============================================

/**
 * COMPOUND INDEX:
 * 
 * Index on multiple fields.
 * Order matters!
 */

// Compound Index
userSchema.index({ name: 1, age: -1 });

// This index supports:
// - find({ name: 'John' })
// - find({ name: 'John', age: 30 })
// - find({ name: 'John' }).sort({ age: -1 })

// But NOT:
// - find({ age: 30 })  // Can't use index efficiently

// ============================================
// 6. MULTIKEY INDEX (ARRAY)
// ============================================

/**
 * MULTIKEY INDEX:
 * 
 * Index on array field.
 * Automatically created for arrays.
 */

// Multikey Index
userSchema.index({ tags: 1 });

// Query using array index
const findUsersByTag = async (tag) => {
  // Uses multikey index
  const users = await User.find({ tags: tag });
  return users;
};

// ============================================
// 7. TEXT INDEX
// ============================================

/**
 * TEXT INDEX:
 * 
 * Full-text search index.
 */

// Text Index
userSchema.index({ name: 'text', email: 'text' });

// Text Search Query
const textSearch = async (searchTerm) => {
  const users = await User.find({
    $text: { $search: searchTerm }
  });
  return users;
};

// Text Search with Score
const textSearchWithScore = async (searchTerm) => {
  const users = await User.find(
    { $text: { $search: searchTerm } },
    { score: { $meta: 'textScore' } }
  ).sort({ score: { $meta: 'textScore' } });
  
  return users;
};

// ============================================
// 8. UNIQUE INDEX
// ============================================

/**
 * UNIQUE INDEX:
 * 
 * Ensures unique values.
 */

// Unique Index
userSchema.index({ email: 1 }, { unique: true });

// This prevents duplicate emails
// Throws error if duplicate email inserted

// ============================================
// 9. SPARSE INDEX
// ============================================

/**
 * SPARSE INDEX:
 * 
 * Only indexes documents that have the field.
 * Skips documents without the field.
 */

// Sparse Index
userSchema.index({ phone: 1 }, { sparse: true });

// Useful when:
// - Field is optional
// - Only some documents have the field
// - Want to save index space

// ============================================
// 10. TTL INDEX
// ============================================

/**
 * TTL INDEX:
 * 
 * Automatically deletes documents after time.
 */

// TTL Index
userSchema.index({ createdAt: 1 }, { expireAfterSeconds: 86400 });

// Documents older than 24 hours are automatically deleted
// Useful for: sessions, logs, temporary data

// ============================================
// 11. GEOSPATIAL INDEX
// ============================================

/**
 * GEOSPATIAL INDEX:
 * 
 * For location-based queries.
 */

// Geospatial Schema
const locationSchema = new mongoose.Schema({
  name: String,
  location: {
    type: { type: String, default: 'Point' },
    coordinates: [Number]  // [longitude, latitude]
  }
});

// 2dsphere Index
locationSchema.index({ location: '2dsphere' });

// Geospatial Query
const findNearby = async (longitude, latitude, maxDistance) => {
  const places = await Location.find({
    location: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [longitude, latitude]
        },
        $maxDistance: maxDistance
      }
    }
  });
  
  return places;
};

// ============================================
// 12. INDEX STRATEGIES
// ============================================

/**
 * INDEX STRATEGY:
 * 
 * 1. Index frequently queried fields
 * 2. Index fields used in sort
 * 3. Compound indexes: Most selective first
 * 4. Don't over-index (slows writes)
 * 5. Monitor index usage
 */

// Compound Index Strategy
// Most selective field first
userSchema.index({ country: 1, city: 1, age: 1 });

// This supports:
// - find({ country: 'USA' })
// - find({ country: 'USA', city: 'NYC' })
// - find({ country: 'USA', city: 'NYC', age: 30 })

// ============================================
// 13. INDEX PERFORMANCE
// ============================================

/**
 * CHECKING INDEX USAGE:
 */

// Explain Query
const explainQuery = async () => {
  const explanation = await User.find({ email: 'john@example.com' })
    .explain('executionStats');
  
  console.log('Execution Stats:', explanation.executionStats);
  // Check: executionStats.executionStages.stage
  // "IXSCAN" = Using index (good)
  // "COLLSCAN" = Collection scan (bad)
  
  return explanation;
};

// Get Indexes
const getIndexes = async () => {
  const indexes = await User.collection.getIndexes();
  console.log('Indexes:', indexes);
  return indexes;
};

// Drop Index
const dropIndex = async () => {
  await User.collection.dropIndex('email_1');
};

// ============================================
// 14. INDEX BEST PRACTICES
// ============================================

/**
 * BEST PRACTICES:
 * 
 * 1. Index fields in WHERE clause
 * 2. Index fields in SORT
 * 3. Compound index order matters
 * 4. Don't index every field
 * 5. Monitor slow queries
 * 6. Use explain() to verify index usage
 * 7. Consider partial indexes
 * 8. Use sparse indexes for optional fields
 */

// Partial Index (only index matching documents)
userSchema.index(
  { email: 1 },
  {
    partialFilterExpression: { isActive: true }
  }
);

// Only indexes active users
// Saves space and improves performance

// ============================================
// 15. COMPLETE INDEXING EXAMPLE
// ============================================

/**
 * COMPLETE USER SCHEMA WITH INDEXES:
 */

const optimizedUserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    index: true  // Single field index
  },
  name: {
    type: String,
    index: true
  },
  age: Number,
  city: String,
  country: String,
  isActive: {
    type: Boolean,
    default: true,
    index: true
  },
  tags: [String],
  createdAt: {
    type: Date,
    default: Date.now,
    index: { expireAfterSeconds: 2592000 }  // TTL: 30 days
  }
});

// Compound Indexes
optimizedUserSchema.index({ country: 1, city: 1 });
optimizedUserSchema.index({ name: 1, age: -1 });

// Text Index
optimizedUserSchema.index({ name: 'text', email: 'text' });

// Sparse Index
optimizedUserSchema.index({ phone: 1 }, { sparse: true });

// Partial Index
optimizedUserSchema.index(
  { email: 1 },
  { partialFilterExpression: { isActive: true } }
);

const OptimizedUser = mongoose.model('OptimizedUser', optimizedUserSchema);

// ============================================
// SUMMARY
// ============================================

/**
 * INDEXING SUMMARY:
 * 
 * 1. Types: Single, Compound, Multikey, Text, Geospatial, TTL
 * 2. Creation: Schema index, createIndex(), ensureIndex()
 * 3. Strategy: Index frequently queried fields
 * 4. Performance: Use explain() to verify
 * 5. Best Practices: Don't over-index, monitor usage
 */