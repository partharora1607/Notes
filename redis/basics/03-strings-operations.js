/**
 * ============================================
 * REDIS STRINGS OPERATIONS
 * ============================================
 * 
 * 1. What are Strings
 * 2. SET and GET
 * 3. String Operations
 * 4. Expiration (TTL)
 * 5. Multiple Examples
 */

const redis = require('redis');
const client = redis.createClient();

// ============================================
// 1. WHAT ARE STRINGS
// ============================================

/**
 * STRINGS:
 * 
 * Strings are the most basic Redis data type.
 * Can store text, numbers, or binary data.
 * 
 * Maximum size: 512 MB per string
 */

// ============================================
// 2. SET AND GET
// ============================================

/**
 * BASIC OPERATIONS:
 */

// SET - Store value
const setValue = async () => {
  await client.set('name', 'John');
  await client.set('age', '30');
  await client.set('email', 'john@example.com');
};

// GET - Retrieve value
const getValue = async () => {
  const name = await client.get('name');
  const age = await client.get('age');
  return { name, age };
};

// SET with Options
const setWithOptions = async () => {
  // Set with expiration (seconds)
  await client.set('token', 'abc123', {
    EX: 3600  // Expires in 3600 seconds (1 hour)
  });
  
  // Set with expiration (milliseconds)
  await client.set('session', 'xyz789', {
    PX: 1800000  // Expires in 1800000 ms (30 minutes)
  });
  
  // Set only if key doesn't exist (NX)
  await client.set('unique', 'value', {
    NX: true
  });
  
  // Set only if key exists (XX)
  await client.set('existing', 'newvalue', {
    XX: true
  });
};

// ============================================
// 3. STRING OPERATIONS
// ============================================

/**
 * STRING OPERATIONS:
 */

// GETSET - Get old value and set new
const getSet = async () => {
  const oldValue = await client.getSet('counter', '0');
  return oldValue;
};

// MGET - Get multiple values
const getMultiple = async () => {
  const values = await client.mGet(['name', 'age', 'email']);
  return values;
};

// MSET - Set multiple values
const setMultiple = async () => {
  await client.mSet({
    'user:1:name': 'John',
    'user:1:age': '30',
    'user:1:email': 'john@example.com'
  });
};

// INCR - Increment number
const increment = async () => {
  await client.set('counter', '0');
  const newValue = await client.incr('counter');  // Returns 1
  return newValue;
};

// INCRBY - Increment by amount
const incrementBy = async () => {
  const newValue = await client.incrBy('counter', 5);
  return newValue;
};

// DECR - Decrement number
const decrement = async () => {
  const newValue = await client.decr('counter');
  return newValue;
};

// DECRBY - Decrement by amount
const decrementBy = async () => {
  const newValue = await client.decrBy('counter', 3);
  return newValue;
};

// APPEND - Append to string
const append = async () => {
  await client.set('message', 'Hello');
  const length = await client.append('message', ' World');
  // message = "Hello World"
  return length;
};

// STRLEN - Get string length
const getLength = async () => {
  const length = await client.strLen('message');
  return length;
};

// GETRANGE - Get substring
const getSubstring = async () => {
  const substring = await client.getRange('message', 0, 4);
  // Returns "Hello"
  return substring;
};

// SETRANGE - Set substring
const setSubstring = async () => {
  await client.set('message', 'Hello World');
  await client.setRange('message', 6, 'Redis');
  // message = "Hello Redis"
};

// ============================================
// 4. EXPIRATION (TTL)
// ============================================

/**
 * EXPIRATION:
 * 
 * Set expiration time for keys.
 */

// SET with Expiration
const setWithExpiration = async () => {
  // Expires in 60 seconds
  await client.set('temp', 'value', {
    EX: 60
  });
};

// EXPIRE - Set expiration
const expire = async () => {
  await client.set('key', 'value');
  await client.expire('key', 3600);  // Expires in 1 hour
};

// TTL - Get time to live
const getTTL = async () => {
  const ttl = await client.ttl('key');
  // Returns seconds until expiration, -1 if no expiration, -2 if key doesn't exist
  return ttl;
};

// PERSIST - Remove expiration
const persist = async () => {
  await client.persist('key');  // Remove expiration
};

// ============================================
// 5. COMPLETE EXAMPLES
// ============================================

/**
 * EXAMPLE: Cache User Data
 */

const cacheUser = async (userId, userData) => {
  await client.setEx(
    `user:${userId}`,
    3600,  // 1 hour
    JSON.stringify(userData)
  );
};

const getCachedUser = async (userId) => {
  const data = await client.get(`user:${userId}`);
  if (data) {
    return JSON.parse(data);
  }
  return null;
};

/**
 * EXAMPLE: Counter
 */

const incrementCounter = async (key) => {
  const count = await client.incr(key);
  await client.expire(key, 86400);  // Expire after 24 hours
  return count;
};

/**
 * EXAMPLE: Session Storage
 */

const setSession = async (sessionId, sessionData) => {
  await client.setEx(
    `session:${sessionId}`,
    1800,  // 30 minutes
    JSON.stringify(sessionData)
  );
};

const getSession = async (sessionId) => {
  const data = await client.get(`session:${sessionId}`);
  if (data) {
    return JSON.parse(data);
  }
  return null;
};

// ============================================
// SUMMARY
// ============================================

/**
 * STRINGS OPERATIONS SUMMARY:
 * 
 * 1. SET/GET: Basic operations
 * 2. MGET/MSET: Multiple operations
 * 3. INCR/DECR: Number operations
 * 4. APPEND: String manipulation
 * 5. TTL: Expiration management
 * 6. Use Cases: Caching, sessions, counters
 */