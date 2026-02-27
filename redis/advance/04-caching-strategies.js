/**
 * ============================================
 * REDIS CACHING STRATEGIES
 * ============================================
 * 
 * 1. Cache-Aside Pattern
 * 2. Write-Through Pattern
 * 3. Write-Behind Pattern
 * 4. Cache Invalidation
 * 5. Multiple Examples
 */

const redis = require('redis');
const client = redis.createClient();

// ============================================
// 1. CACHE-ASIDE PATTERN
// ============================================

/**
 * CACHE-ASIDE:
 * 
 * Application manages cache.
 * Read: Check cache, if miss, read from DB and update cache.
 * Write: Write to DB, invalidate cache.
 */

// Cache-Aside Read
const cacheAsideRead = async (key, fetchFromDB) => {
  // Try cache first
  const cached = await client.get(key);
  if (cached) {
    return JSON.parse(cached);
  }
  
  // Cache miss - fetch from DB
  const data = await fetchFromDB();
  
  // Update cache
  await client.setEx(key, 3600, JSON.stringify(data));
  
  return data;
};

// Cache-Aside Write
const cacheAsideWrite = async (key, data, saveToDB) => {
  // Write to DB
  await saveToDB(data);
  
  // Invalidate cache
  await client.del(key);
};

// ============================================
// 2. WRITE-THROUGH PATTERN
// ============================================

/**
 * WRITE-THROUGH:
 * 
 * Write to cache and DB simultaneously.
 * Cache and DB always in sync.
 */

// Write-Through
const writeThrough = async (key, data, saveToDB) => {
  // Write to DB
  await saveToDB(data);
  
  // Write to cache
  await client.setEx(key, 3600, JSON.stringify(data));
};

// ============================================
// 3. WRITE-BEHIND PATTERN
// ============================================

/**
 * WRITE-BEHIND:
 * 
 * Write to cache immediately.
 * Write to DB asynchronously.
 * Faster writes, eventual consistency.
 */

// Write-Behind
const writeBehind = async (key, data, saveToDB) => {
  // Write to cache immediately
  await client.setEx(key, 3600, JSON.stringify(data));
  
  // Write to DB asynchronously
  setImmediate(async () => {
    await saveToDB(data);
  });
};

// ============================================
// 4. CACHE INVALIDATION
// ============================================

/**
 * INVALIDATION STRATEGIES:
 * 
 * - TTL (Time To Live)
 * - Manual invalidation
 * - Pattern-based invalidation
 * - Event-based invalidation
 */

// TTL Invalidation
const setWithTTL = async (key, value, ttl) => {
  await client.setEx(key, ttl, JSON.stringify(value));
};

// Manual Invalidation
const invalidateCache = async (key) => {
  await client.del(key);
};

// Pattern-based Invalidation
const invalidatePattern = async (pattern) => {
  const keys = await client.keys(pattern);
  if (keys.length > 0) {
    await client.del(keys);
  }
};

// ============================================
// 5. COMPLETE CACHING EXAMPLES
// ============================================

/**
 * EXAMPLE: Database Query Caching
 */

const getCachedUser = async (userId) => {
  const cacheKey = `user:${userId}`;
  
  // Try cache
  const cached = await client.get(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }
  
  // Cache miss - fetch from DB
  const user = await fetchUserFromDB(userId);
  
  if (user) {
    // Cache for 1 hour
    await client.setEx(cacheKey, 3600, JSON.stringify(user));
  }
  
  return user;
};

/**
 * EXAMPLE: API Response Caching
 */

const getCachedAPIResponse = async (endpoint, params) => {
  const cacheKey = `api:${endpoint}:${JSON.stringify(params)}`;
  
  const cached = await client.get(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }
  
  const response = await fetchAPI(endpoint, params);
  
  // Cache for 5 minutes
  await client.setEx(cacheKey, 300, JSON.stringify(response));
  
  return response;
};

// ============================================
// SUMMARY
// ============================================

/**
 * CACHING STRATEGIES SUMMARY:
 * 
 * 1. Cache-Aside: App manages cache
 * 2. Write-Through: Write to cache and DB
 * 3. Write-Behind: Write to cache, async DB write
 * 4. Invalidation: TTL, manual, pattern-based
 */