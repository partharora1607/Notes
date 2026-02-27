/**
 * ============================================
 * REDIS SETS & HASHES
 * ============================================
 * 
 * 1. Sets Operations
 * 2. Sorted Sets Operations
 * 3. Hashes Operations
 * 4. Multiple Examples
 */

const redis = require('redis');
const client = redis.createClient();

// ============================================
// 1. SETS OPERATIONS
// ============================================

/**
 * SETS:
 * 
 * Unordered collection of unique strings.
 * 
 * Use Cases:
 * - Unique items
 * - Tags
 * - Followers
 * - Intersections
 */

// SADD - Add to set
const addToSet = async () => {
  await client.sAdd('tags', 'javascript');
  await client.sAdd('tags', 'nodejs');
  await client.sAdd('tags', 'redis');
};

// SMEMBERS - Get all members
const getSetMembers = async () => {
  const members = await client.sMembers('tags');
  return members;
};

// SISMEMBER - Check if member exists
const isMember = async (member) => {
  const exists = await client.sIsMember('tags', member);
  return exists;
};

// SREM - Remove from set
const removeFromSet = async (member) => {
  await client.sRem('tags', member);
};

// SCARD - Get set size
const getSetSize = async () => {
  const size = await client.sCard('tags');
  return size;
};

// Set Operations
const setOperations = async () => {
  // Union
  const union = await client.sUnion(['set1', 'set2']);
  
  // Intersection
  const intersection = await client.sInter(['set1', 'set2']);
  
  // Difference
  const difference = await client.sDiff(['set1', 'set2']);
  
  return { union, intersection, difference };
};

// ============================================
// 2. SORTED SETS OPERATIONS
// ============================================

/**
 * SORTED SETS:
 * 
 * Sets with scores (sorted by score).
 * 
 * Use Cases:
 * - Leaderboards
 * - Rankings
 * - Time-series data
 */

// ZADD - Add with score
const addToSortedSet = async () => {
  await client.zAdd('leaderboard', {
    score: 100,
    value: 'player1'
  });
  await client.zAdd('leaderboard', {
    score: 200,
    value: 'player2'
  });
};

// ZRANGE - Get range (ascending)
const getRangeAsc = async () => {
  const topPlayers = await client.zRange('leaderboard', 0, 9);
  return topPlayers;
};

// ZREVRANGE - Get range (descending)
const getRangeDesc = async () => {
  const topPlayers = await client.zRevRange('leaderboard', 0, 9);
  return topPlayers;
};

// ZSCORE - Get score
const getScore = async (member) => {
  const score = await client.zScore('leaderboard', member);
  return score;
};

// ZRANK - Get rank
const getRank = async (member) => {
  const rank = await client.zRank('leaderboard', member);
  return rank;
};

// ZINCRBY - Increment score
const incrementScore = async (member, increment) => {
  const newScore = await client.zIncrBy('leaderboard', increment, member);
  return newScore;
};

// ============================================
// 3. HASHES OPERATIONS
// ============================================

/**
 * HASHES:
 * 
 * Field-value pairs (like objects/maps).
 * 
 * Use Cases:
 * - User profiles
 * - Object storage
 * - Grouped data
 */

// HSET - Set field
const setHashField = async () => {
  await client.hSet('user:1', {
    name: 'John',
    email: 'john@example.com',
    age: '30'
  });
};

// HGET - Get field
const getHashField = async () => {
  const name = await client.hGet('user:1', 'name');
  return name;
};

// HGETALL - Get all fields
const getAllFields = async () => {
  const user = await client.hGetAll('user:1');
  return user;
};

// HMSET - Set multiple fields
const setMultipleFields = async () => {
  await client.hSet('user:1', {
    name: 'John',
    email: 'john@example.com',
    age: '30'
  });
};

// HMGET - Get multiple fields
const getMultipleFields = async () => {
  const fields = await client.hmGet('user:1', ['name', 'email', 'age']);
  return fields;
};

// HINCRBY - Increment field
const incrementHashField = async () => {
  const newValue = await client.hIncrBy('user:1', 'age', 1);
  return newValue;
};

// HDEL - Delete field
const deleteHashField = async (field) => {
  await client.hDel('user:1', field);
};

// HKEYS - Get all keys
const getHashKeys = async () => {
  const keys = await client.hKeys('user:1');
  return keys;
};

// HVALS - Get all values
const getHashValues = async () => {
  const values = await client.hVals('user:1');
  return values;
};

// ============================================
// 4. COMPLETE EXAMPLES
// ============================================

/**
 * EXAMPLE: Leaderboard
 */

const updateLeaderboard = async (playerId, score) => {
  await client.zAdd('leaderboard', {
    score: score,
    value: playerId
  });
};

const getTopPlayers = async (limit = 10) => {
  const players = await client.zRevRange('leaderboard', 0, limit - 1, {
    WITHSCORES: true
  });
  return players;
};

/**
 * EXAMPLE: User Profile
 */

const setUserProfile = async (userId, profile) => {
  await client.hSet(`user:${userId}`, profile);
};

const getUserProfile = async (userId) => {
  const profile = await client.hGetAll(`user:${userId}`);
  return profile;
};

// ============================================
// SUMMARY
// ============================================

/**
 * SETS & HASHES SUMMARY:
 * 
 * Sets:
 * - SADD, SMEMBERS, SISMEMBER, SREM
 * - SCARD, SUNION, SINTER, SDIFF
 * 
 * Sorted Sets:
 * - ZADD, ZRANGE, ZREVRANGE
 * - ZSCORE, ZRANK, ZINCRBY
 * 
 * Hashes:
 * - HSET, HGET, HGETALL
 * - HMSET, HMGET, HINCRBY
 * - HDEL, HKEYS, HVALS
 */