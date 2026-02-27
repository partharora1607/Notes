/**
 * ============================================
 * REDIS LISTS OPERATIONS
 * ============================================
 * 
 * 1. What are Lists
 * 2. List Operations
 * 3. Push and Pop
 * 4. Range Operations
 * 5. Multiple Examples
 */

const redis = require('redis');
const client = redis.createClient();

// ============================================
// 1. WHAT ARE LISTS
// ============================================

/**
 * LISTS:
 * 
 * Lists are ordered collections of strings.
 * Can add/remove elements from both ends.
 * 
 * Use Cases:
 * - Queues
 * - Stacks
 * - Timelines
 * - Activity feeds
 */

// ============================================
// 2. PUSH OPERATIONS
// ============================================

/**
 * PUSH OPERATIONS:
 * 
 * - LPUSH - Push to left (beginning)
 * - RPUSH - Push to right (end)
 * - LPUSHX - Push to left if list exists
 * - RPUSHX - Push to right if list exists
 */

// LPUSH - Push to left
const pushLeft = async () => {
  await client.lPush('list', 'item1');
  await client.lPush('list', 'item2');
  await client.lPush('list', 'item3');
  // List: ['item3', 'item2', 'item1']
};

// RPUSH - Push to right
const pushRight = async () => {
  await client.rPush('list', 'item1');
  await client.rPush('list', 'item2');
  await client.rPush('list', 'item3');
  // List: ['item1', 'item2', 'item3']
};

// ============================================
// 3. POP OPERATIONS
// ============================================

/**
 * POP OPERATIONS:
 * 
 * - LPOP - Pop from left
 * - RPOP - Pop from right
 * - BLPOP - Blocking pop from left
 * - BRPOP - Blocking pop from right
 */

// LPOP - Pop from left
const popLeft = async () => {
  const item = await client.lPop('list');
  return item;
};

// RPOP - Pop from right
const popRight = async () => {
  const item = await client.rPop('list');
  return item;
};

// BLPOP - Blocking pop (waits if list is empty)
const blockingPop = async () => {
  const result = await client.blPop(['list'], 10);  // Wait up to 10 seconds
  return result;
};

// ============================================
// 4. RANGE OPERATIONS
// ============================================

/**
 * RANGE OPERATIONS:
 */

// LRANGE - Get range of elements
const getRange = async () => {
  // Get all elements
  const all = await client.lRange('list', 0, -1);
  
  // Get first 5 elements
  const firstFive = await client.lRange('list', 0, 4);
  
  // Get last 5 elements
  const lastFive = await client.lRange('list', -5, -1);
  
  return { all, firstFive, lastFive };
};

// LINDEX - Get element at index
const getAtIndex = async (index) => {
  const item = await client.lIndex('list', index);
  return item;
};

// LLEN - Get list length
const getLength = async () => {
  const length = await client.lLen('list');
  return length;
};

// ============================================
// 5. OTHER LIST OPERATIONS
// ============================================

/**
 * OTHER OPERATIONS:
 */

// LSET - Set element at index
const setAtIndex = async (index, value) => {
  await client.lSet('list', index, value);
};

// LTRIM - Trim list to range
const trimList = async () => {
  // Keep only first 10 elements
  await client.lTrim('list', 0, 9);
};

// LREM - Remove elements
const removeElements = async () => {
  // Remove first 2 occurrences of 'item'
  await client.lRem('list', 2, 'item');
  
  // Remove all occurrences of 'item'
  await client.lRem('list', 0, 'item');
};

// ============================================
// 6. COMPLETE EXAMPLES
// ============================================

/**
 * EXAMPLE: Queue
 */

// Producer
const enqueue = async (queueName, item) => {
  await client.rPush(queueName, JSON.stringify(item));
};

// Consumer
const dequeue = async (queueName) => {
  const item = await client.lPop(queueName);
  if (item) {
    return JSON.parse(item);
  }
  return null;
};

/**
 * EXAMPLE: Activity Feed
 */

const addToFeed = async (userId, activity) => {
  const key = `feed:${userId}`;
  await client.lPush(key, JSON.stringify(activity));
  await client.lTrim(key, 0, 99);  // Keep only last 100 items
};

const getFeed = async (userId, limit = 20) => {
  const key = `feed:${userId}`;
  const activities = await client.lRange(key, 0, limit - 1);
  return activities.map(a => JSON.parse(a));
};

// ============================================
// SUMMARY
// ============================================

/**
 * LISTS OPERATIONS SUMMARY:
 * 
 * 1. Push: LPUSH (left), RPUSH (right)
 * 2. Pop: LPOP (left), RPOP (right)
 * 3. Range: LRANGE, LINDEX
 * 4. Other: LLEN, LSET, LTRIM, LREM
 * 5. Use Cases: Queues, stacks, feeds
 */