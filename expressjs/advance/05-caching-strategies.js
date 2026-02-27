/**
 * ============================================
 * CACHING STRATEGIES
 * ============================================
 * 
 * 1. In-memory caching
 * 2. Redis caching
 * 3. HTTP caching headers
 * 4. Cache invalidation
 * 5. Cache warming
 * 6. Cache patterns
 */

const express = require('express');
const app = express();

// ============================================
// 1. IN-MEMORY CACHING
// ============================================

/**
 * Simple in-memory cache
 * npm install node-cache
 */

const NodeCache = require('node-cache');
const cache = new NodeCache({
  stdTTL: 600,        // Default TTL: 10 minutes
  checkperiod: 120,   // Check for expired keys every 2 minutes
  useClones: false    // Don't clone values (faster)
});

// Cache middleware
const cacheMiddleware = (duration = 600) => {
  return (req, res, next) => {
    // Only cache GET requests
    if (req.method !== 'GET') {
      return next();
    }
    
    const key = req.originalUrl;
    const cached = cache.get(key);
    
    if (cached) {
      return res.json(cached);
    }
    
    // Override res.json to cache response
    const originalJson = res.json.bind(res);
    res.json = function(data) {
      cache.set(key, data, duration);
      return originalJson(data);
    };
    
    next();
  };
};

// Usage
app.get('/api/users', cacheMiddleware(300), (req, res) => {
  // Response cached for 5 minutes
  res.json({ users: [] });
});

// ============================================
// 2. REDIS CACHING
// ============================================

/**
 * Redis for distributed caching
 * npm install redis
 */

// const redis = require('redis');
// const client = redis.createClient({
//   host: process.env.REDIS_HOST || 'localhost',
//   port: process.env.REDIS_PORT || 6379
// });
// 
// client.on('error', (err) => {
//   console.error('Redis error:', err);
// });
// 
// // Redis cache middleware
// const redisCache = async (req, res, next) => {
//   if (req.method !== 'GET') {
//     return next();
//   }
//   
//   const key = `cache:${req.originalUrl}`;
//   
//   try {
//     const cached = await client.get(key);
//     
//     if (cached) {
//       return res.json(JSON.parse(cached));
//     }
//     
//     const originalJson = res.json.bind(res);
//     res.json = function(data) {
//       client.setex(key, 600, JSON.stringify(data)); // Cache for 10 minutes
//       return originalJson(data);
//     };
//     
//     next();
//   } catch (error) {
//     console.error('Cache error:', error);
//     next();
//   }
// };
// 
// app.get('/api/users', redisCache, (req, res) => {
//   res.json({ users: [] });
// });

// ============================================
// 3. HTTP CACHING HEADERS
// ============================================

/**
 * Use HTTP headers for browser caching
 */

// Cache-Control middleware
const httpCache = (maxAge = 3600) => {
  return (req, res, next) => {
    res.set('Cache-Control', `public, max-age=${maxAge}`);
    res.set('ETag', generateETag(req, res));
    next();
  };
};

// ETag generation
const generateETag = (req, res) => {
  // Simple ETag based on URL and timestamp
  const data = `${req.originalUrl}:${Date.now()}`;
  return require('crypto').createHash('md5').update(data).digest('hex');
};

// Conditional request handling
app.get('/api/users', httpCache(3600), (req, res) => {
  const ifNoneMatch = req.headers['if-none-match'];
  const etag = res.get('ETag');
  
  if (ifNoneMatch === etag) {
    return res.status(304).end(); // Not Modified
  }
  
  res.json({ users: [] });
});

// Last-Modified header
app.get('/api/posts', (req, res) => {
  const lastModified = new Date('2024-01-01');
  res.set('Last-Modified', lastModified.toUTCString());
  
  const ifModifiedSince = req.headers['if-modified-since'];
  if (ifModifiedSince && new Date(ifModifiedSince) >= lastModified) {
    return res.status(304).end();
  }
  
  res.json({ posts: [] });
});

// ============================================
// 4. CACHE INVALIDATION
// ============================================

/**
 * Strategies for cache invalidation
 */

// Pattern-based invalidation
const invalidateCache = (pattern) => {
  const keys = cache.keys();
  keys.forEach(key => {
    if (key.includes(pattern)) {
      cache.del(key);
    }
  });
};

// Tag-based invalidation
const tagCache = new Map(); // tag -> [keys]

const setWithTag = (key, value, tags, ttl = 600) => {
  cache.set(key, value, ttl);
  
  tags.forEach(tag => {
    if (!tagCache.has(tag)) {
      tagCache.set(tag, []);
    }
    tagCache.get(tag).push(key);
  });
};

const invalidateByTag = (tag) => {
  const keys = tagCache.get(tag) || [];
  keys.forEach(key => cache.del(key));
  tagCache.delete(tag);
};

// Usage
app.get('/api/users/:id', (req, res) => {
  const user = { id: req.params.id, name: 'John' };
  setWithTag(`user:${req.params.id}`, user, ['users', `user:${req.params.id}`]);
  res.json(user);
});

app.put('/api/users/:id', (req, res) => {
  // Update user
  invalidateByTag('users'); // Invalidate all user caches
  res.json({ message: 'Updated' });
});

// Time-based invalidation
const timeBasedCache = (key, value, expiryTime) => {
  cache.set(key, value, Math.floor((expiryTime - Date.now()) / 1000));
};

// ============================================
// 5. CACHE WARMING
// ============================================

/**
 * Pre-populate cache with frequently accessed data
 */

const warmCache = async () => {
  // Pre-load frequently accessed data
  const popularUsers = await User.find().limit(100);
  popularUsers.forEach(user => {
    cache.set(`user:${user._id}`, user, 3600);
  });
  
  const stats = await calculateStats();
  cache.set('stats', stats, 600);
  
  console.log('Cache warmed');
};

// Warm cache on startup
warmCache();

// Periodic cache warming
setInterval(warmCache, 3600000); // Every hour

// ============================================
// 6. CACHE PATTERNS
// ============================================

/**
 * Common caching patterns
 */

// Pattern 1: Cache-Aside (Lazy Loading)
app.get('/api/users/:id', async (req, res) => {
  const key = `user:${req.params.id}`;
  let user = cache.get(key);
  
  if (!user) {
    // Cache miss - load from database
    user = await User.findById(req.params.id);
    if (user) {
      cache.set(key, user, 3600);
    }
  }
  
  res.json(user || { error: 'Not found' });
});

// Pattern 2: Write-Through
const writeThrough = async (key, data) => {
  // Write to database
  await User.create(data);
  
  // Write to cache
  cache.set(key, data, 3600);
};

// Pattern 3: Write-Back (Write-Behind)
const writeBack = async (key, data) => {
  // Write to cache immediately
  cache.set(key, data, 3600);
  
  // Write to database asynchronously
  setImmediate(async () => {
    await User.create(data);
  });
};

// Pattern 4: Refresh-Ahead
const refreshAhead = (key, fetchFn, ttl = 3600) => {
  const data = cache.get(key);
  
  if (data) {
    // Check if near expiry
    const ttlRemaining = cache.getTtl(key);
    if (ttlRemaining < ttl * 0.2) { // Less than 20% TTL remaining
      // Refresh in background
      setImmediate(async () => {
        const freshData = await fetchFn();
        cache.set(key, freshData, ttl);
      });
    }
  }
  
  return data;
};

// ============================================
// 7. MULTI-LEVEL CACHING
// ============================================

/**
 * Combine multiple cache layers
 */

// L1: In-memory (fastest, smallest)
// L2: Redis (fast, distributed)
// L3: Database (slowest, persistent)

const multiLevelCache = async (key, fetchFn) => {
  // Try L1 (in-memory)
  let data = cache.get(key);
  if (data) return data;
  
  // Try L2 (Redis)
  // data = await redisClient.get(key);
  // if (data) {
  //   cache.set(key, data, 600); // Populate L1
  //   return data;
  // }
  
  // L3 (Database)
  data = await fetchFn();
  if (data) {
    cache.set(key, data, 600); // Populate L1
    // await redisClient.setex(key, 3600, JSON.stringify(data)); // Populate L2
  }
  
  return data;
};

// ============================================
// SUMMARY
// ============================================

/**
 * CACHING STRATEGIES SUMMARY:
 * 
 * 1. In-Memory: Fast, simple, limited size
 * 2. Redis: Distributed, scalable
 * 3. HTTP Headers: Browser caching
 * 4. Invalidation: Pattern, tag, time-based
 * 5. Warming: Pre-populate cache
 * 6. Patterns: Cache-aside, write-through, etc.
 * 7. Multi-Level: Combine cache layers
 */