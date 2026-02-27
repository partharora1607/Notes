/**
 * ============================================
 * REDIS KEYS & TTL OPERATIONS
 * ============================================
 * 
 * 1. Key Operations
 * 2. TTL Operations
 * 3. Pattern Matching
 * 4. Multiple Examples
 */

const redis = require('redis');
const client = redis.createClient();

// ============================================
// 1. KEY OPERATIONS
// ============================================

/**
 * KEY OPERATIONS:
 */

// EXISTS - Check if key exists
const keyExists = async (key) => {
  const exists = await client.exists(key);
  return exists === 1;
};

// DEL - Delete key(s)
const deleteKey = async (key) => {
  await client.del(key);
};

// Delete Multiple Keys
const deleteMultiple = async (keys) => {
  await client.del(keys);
};

// KEYS - Get all keys matching pattern
const getKeys = async (pattern) => {
  const keys = await client.keys(pattern);
  return keys;
};

// SCAN - Scan keys (safer than KEYS)
const scanKeys = async (pattern) => {
  const keys = [];
  let cursor = 0;
  
  do {
    const result = await client.scan(cursor, {
      MATCH: pattern,
      COUNT: 100
    });
    cursor = result.cursor;
    keys.push(...result.keys);
  } while (cursor !== 0);
  
  return keys;
};

// RENAME - Rename key
const renameKey = async (oldKey, newKey) => {
  await client.rename(oldKey, newKey);
};

// TYPE - Get key type
const getKeyType = async (key) => {
  const type = await client.type(key);
  return type;
};

// ============================================
// 2. TTL OPERATIONS
// ============================================

/**
 * TTL OPERATIONS:
 */

// EXPIRE - Set expiration (seconds)
const expireKey = async (key, seconds) => {
  await client.expire(key, seconds);
};

// EXPIREAT - Set expiration (timestamp)
const expireAt = async (key, timestamp) => {
  await client.expireAt(key, timestamp);
};

// TTL - Get time to live
const getTTL = async (key) => {
  const ttl = await client.ttl(key);
  // Returns: seconds, -1 if no expiration, -2 if key doesn't exist
  return ttl;
};

// PTTL - Get time to live (milliseconds)
const getPTTL = async (key) => {
  const pttl = await client.pTtl(key);
  return pttl;
};

// PERSIST - Remove expiration
const persistKey = async (key) => {
  await client.persist(key);
};

// ============================================
// 3. PATTERN MATCHING
// ============================================

/**
 * PATTERN MATCHING:
 * 
 * - * - Match any characters
 * - ? - Match single character
 * - [abc] - Match any character in brackets
 */

// Find all user keys
const findUserKeys = async () => {
  const keys = await client.keys('user:*');
  return keys;
};

// Find all session keys
const findSessionKeys = async () => {
  const keys = await client.keys('session:*');
  return keys;
};

// ============================================
// 4. COMPLETE EXAMPLES
// ============================================

/**
 * EXAMPLE: Cache Management
 */

const setCache = async (key, value, ttl = 3600) => {
  await client.setEx(key, ttl, JSON.stringify(value));
};

const getCache = async (key) => {
  const data = await client.get(key);
  if (data) {
    return JSON.parse(data);
  }
  return null;
};

const deleteCache = async (pattern) => {
  const keys = await client.keys(pattern);
  if (keys.length > 0) {
    await client.del(keys);
  }
};

/**
 * EXAMPLE: Cleanup Expired Keys
 */

const cleanupExpired = async (pattern) => {
  const keys = await client.keys(pattern);
  const expired = [];
  
  for (const key of keys) {
    const ttl = await client.ttl(key);
    if (ttl === -2) {  // Key doesn't exist
      expired.push(key);
    }
  }
  
  if (expired.length > 0) {
    await client.del(expired);
  }
  
  return expired.length;
};

// ============================================
// SUMMARY
// ============================================

/**
 * KEYS & TTL SUMMARY:
 * 
 * 1. Keys: EXISTS, DEL, KEYS, SCAN, RENAME, TYPE
 * 2. TTL: EXPIRE, EXPIREAT, TTL, PTTL, PERSIST
 * 3. Patterns: *, ?, [abc]
 * 4. Use Cases: Cache management, cleanup
 */