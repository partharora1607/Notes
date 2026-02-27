/**
 * ============================================
 * DATABASE OPTIMIZATION
 * ============================================
 * 
 * 1. Query optimization
 * 2. Indexing strategies
 * 3. Connection pooling
 * 4. Query caching
 * 5. Aggregation pipelines
 * 6. Database transactions
 */

const express = require('express');
const mongoose = require('mongoose');
const app = express();

// ============================================
// 1. QUERY OPTIMIZATION
// ============================================

/**
 * Optimize MongoDB queries
 */

// ❌ Bad: Fetching all fields
app.get('/users', async (req, res) => {
  const users = await User.find(); // Fetches all fields
  res.json(users);
});

// ✅ Good: Select only needed fields
app.get('/users', async (req, res) => {
  const users = await User.find().select('name email'); // Only name and email
  res.json(users);
});

// ❌ Bad: N+1 query problem
app.get('/posts', async (req, res) => {
  const posts = await Post.find();
  for (const post of posts) {
    post.author = await User.findById(post.authorId); // N queries
  }
  res.json(posts);
});

// ✅ Good: Use populate
app.get('/posts', async (req, res) => {
  const posts = await Post.find().populate('author', 'name email'); // 1 query
  res.json(posts);
});

// ✅ Good: Use aggregation for complex queries
app.get('/posts/stats', async (req, res) => {
  const stats = await Post.aggregate([
    { $group: { _id: '$author', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 10 }
  ]);
  res.json(stats);
});

// ============================================
// 2. INDEXING STRATEGIES
// ============================================

/**
 * Create indexes for better query performance
 */

// User Schema with indexes
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true, // Creates unique index
    index: true   // Creates regular index
  },
  name: String,
  age: Number,
  createdAt: Date
});

// Compound index
userSchema.index({ email: 1, name: 1 });

// Text index for search
userSchema.index({ name: 'text', email: 'text' });

// TTL index (auto-delete after time)
userSchema.index({ createdAt: 1 }, { expireAfterSeconds: 3600 });

// Geospatial index
const locationSchema = new mongoose.Schema({
  location: {
    type: { type: String, default: 'Point' },
    coordinates: [Number]
  }
});
locationSchema.index({ location: '2dsphere' });

// ============================================
// 3. CONNECTION POOLING
// ============================================

/**
 * Optimize database connections
 */

// Connection with pooling options
mongoose.connect(process.env.MONGODB_URI, {
  maxPoolSize: 10,        // Maximum connections in pool
  minPoolSize: 5,         // Minimum connections
  maxIdleTimeMS: 30000,   // Close idle connections after 30s
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000
});

// Monitor connection pool
mongoose.connection.on('connected', () => {
  console.log('MongoDB connected');
  console.log('Pool size:', mongoose.connection.readyState);
});

// ============================================
// 4. QUERY CACHING
// ============================================

/**
 * Cache database queries
 */

const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 600 }); // 10 minutes

// Cached query function
const cachedQuery = async (key, queryFn, ttl = 600) => {
  const cached = cache.get(key);
  
  if (cached) {
    return cached;
  }
  
  const result = await queryFn();
  cache.set(key, result, ttl);
  return result;
};

// Usage
app.get('/users', async (req, res) => {
  const users = await cachedQuery('all-users', async () => {
    return await User.find().select('name email');
  });
  res.json(users);
});

// Cache invalidation
const invalidateCache = (pattern) => {
  const keys = cache.keys();
  keys.forEach(key => {
    if (key.includes(pattern)) {
      cache.del(key);
    }
  });
};

// Invalidate on update
app.put('/users/:id', async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, req.body);
  invalidateCache('users'); // Clear user cache
  res.json({ message: 'Updated' });
});

// ============================================
// 5. AGGREGATION PIPELINES
// ============================================

/**
 * Use aggregation for complex queries
 */

// Example: Get user statistics
app.get('/users/stats', async (req, res) => {
  const stats = await User.aggregate([
    // Match stage
    { $match: { isActive: true } },
    
    // Group stage
    {
      $group: {
        _id: null,
        total: { $sum: 1 },
        avgAge: { $avg: '$age' },
        minAge: { $min: '$age' },
        maxAge: { $max: '$age' }
      }
    },
    
    // Project stage
    {
      $project: {
        _id: 0,
        total: 1,
        avgAge: { $round: ['$avgAge', 2] },
        minAge: 1,
        maxAge: 1
      }
    }
  ]);
  
  res.json(stats[0] || {});
});

// Example: Pagination with aggregation
app.get('/posts', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  
  const [posts, total] = await Promise.all([
    Post.aggregate([
      { $match: { published: true } },
      { $sort: { createdAt: -1 } },
      { $skip: skip },
      { $limit: limit },
      {
        $lookup: {
          from: 'users',
          localField: 'author',
          foreignField: '_id',
          as: 'author'
        }
      },
      { $unwind: '$author' },
      {
        $project: {
          title: 1,
          content: 1,
          'author.name': 1,
          'author.email': 1
        }
      }
    ]),
    Post.countDocuments({ published: true })
  ]);
  
  res.json({
    posts,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  });
});

// ============================================
// 6. DATABASE TRANSACTIONS
// ============================================

/**
 * Use transactions for atomic operations
 */

// Transaction example
app.post('/transfer', async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  
  try {
    const { from, to, amount } = req.body;
    
    // Debit from account
    await Account.updateOne(
      { _id: from },
      { $inc: { balance: -amount } },
      { session }
    );
    
    // Credit to account
    await Account.updateOne(
      { _id: to },
      { $inc: { balance: amount } },
      { session }
    );
    
    // Create transaction record
    await Transaction.create([{
      from,
      to,
      amount,
      timestamp: new Date()
    }], { session });
    
    await session.commitTransaction();
    res.json({ message: 'Transfer successful' });
  } catch (error) {
    await session.abortTransaction();
    res.status(500).json({ error: 'Transfer failed' });
  } finally {
    session.endSession();
  }
});

// ============================================
// 7. BULK OPERATIONS
// ============================================

/**
 * Use bulk operations for efficiency
 */

// Bulk insert
app.post('/users/bulk', async (req, res) => {
  const users = req.body.users;
  
  // ❌ Bad: Individual inserts
  // for (const user of users) {
  //   await User.create(user);
  // }
  
  // ✅ Good: Bulk insert
  await User.insertMany(users, { ordered: false });
  
  res.json({ message: 'Users created' });
});

// Bulk update
app.put('/users/bulk', async (req, res) => {
  const updates = req.body.updates;
  
  const bulkOps = updates.map(update => ({
    updateOne: {
      filter: { _id: update.id },
      update: { $set: update.data }
    }
  }));
  
  await User.bulkWrite(bulkOps);
  res.json({ message: 'Users updated' });
});

// ============================================
// 8. QUERY MONITORING
// ============================================

/**
 * Monitor slow queries
 */

// Enable query logging
mongoose.set('debug', (collectionName, method, query, doc) => {
  console.log(`${collectionName}.${method}`, query);
});

// Custom query logger
const logSlowQueries = (threshold = 100) => {
  const originalExec = mongoose.Query.prototype.exec;
  
  mongoose.Query.prototype.exec = function() {
    const start = Date.now();
    const result = originalExec.apply(this, arguments);
    
    if (result && typeof result.then === 'function') {
      return result.then(data => {
        const duration = Date.now() - start;
        if (duration > threshold) {
          console.warn(`Slow query (${duration}ms):`, this.getQuery());
        }
        return data;
      });
    }
    
    return result;
  };
};

logSlowQueries(100); // Log queries > 100ms

// ============================================
// SUMMARY
// ============================================

/**
 * DATABASE OPTIMIZATION SUMMARY:
 * 
 * 1. Queries: Select fields, use populate, aggregation
 * 2. Indexes: Create indexes for frequently queried fields
 * 3. Pooling: Configure connection pool
 * 4. Caching: Cache query results
 * 5. Aggregation: Use for complex queries
 * 6. Transactions: Ensure data consistency
 * 7. Bulk Ops: Use for multiple operations
 * 8. Monitoring: Track slow queries
 */