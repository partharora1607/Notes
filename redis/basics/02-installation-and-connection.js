/**
 * ============================================
 * REDIS INSTALLATION & CONNECTION
 * ============================================
 * 
 * 1. Installation
 * 2. Redis Server Setup
 * 3. Node.js Client Connection
 * 4. Connection Options
 * 5. Error Handling
 */

const redis = require('redis');

// ============================================
// 1. INSTALLATION
// ============================================

/**
 * INSTALLATION:
 * 
 * Node.js Package:
 * npm install redis
 * 
 * Redis Server:
 * - macOS: brew install redis
 * - Linux: apt-get install redis-server
 * - Windows: Download from redis.io
 * - Docker: docker run -d -p 6379:6379 redis
 * - Cloud: Redis Cloud, AWS ElastiCache
 * 
 * Start Redis Server:
 * redis-server
 */

// ============================================
// 2. BASIC CONNECTION
// ============================================

/**
 * BASIC CONNECTION:
 */

// Create Client
const client = redis.createClient({
  socket: {
    host: 'localhost',
    port: 6379
  }
});

// Connect
client.connect()
  .then(() => console.log('Connected to Redis'))
  .catch(err => console.error('Connection error:', err));

// ============================================
// 3. CONNECTION OPTIONS
// ============================================

/**
 * CONNECTION OPTIONS:
 */

// Connection with Options
const clientWithOptions = redis.createClient({
  socket: {
    host: 'localhost',
    port: 6379,
    reconnectStrategy: (retries) => {
      if (retries > 10) {
        return new Error('Too many retries');
      }
      return Math.min(retries * 50, 500);
    }
  },
  password: 'password',  // If password protected
  database: 0  // Database number (0-15)
});

// ============================================
// 4. CONNECTION STRING
// ============================================

/**
 * CONNECTION STRING:
 * 
 * Format: redis://[password@]host:port[/database]
 * 
 * Examples:
 * - redis://localhost:6379
 * - redis://:password@localhost:6379
 * - redis://localhost:6379/0
 */

// Connection String
const clientFromString = redis.createClient({
  url: 'redis://localhost:6379'
});

// With Password
const clientWithPassword = redis.createClient({
  url: 'redis://:password@localhost:6379'
});

// ============================================
// 5. ENVIRONMENT VARIABLES
// ============================================

/**
 * ENVIRONMENT VARIABLES:
 */

require('dotenv').config();

const clientFromEnv = redis.createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
});

// .env file:
// REDIS_URL=redis://localhost:6379
// or
// REDIS_URL=redis://:password@localhost:6379

// ============================================
// 6. CONNECTION EVENTS
// ============================================

/**
 * CONNECTION EVENTS:
 */

client.on('connect', () => {
  console.log('Redis client connecting...');
});

client.on('ready', () => {
  console.log('Redis client ready');
});

client.on('error', (err) => {
  console.error('Redis error:', err);
});

client.on('end', () => {
  console.log('Redis connection ended');
});

client.on('reconnecting', () => {
  console.log('Redis reconnecting...');
});

// ============================================
// 7. GRACEFUL SHUTDOWN
// ============================================

/**
 * GRACEFUL SHUTDOWN:
 */

const gracefulShutdown = async () => {
  await client.quit();
  console.log('Redis connection closed');
  process.exit(0);
};

process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);

// ============================================
// 8. COMPLETE CONNECTION SETUP
// ============================================

/**
 * COMPLETE SETUP:
 */

require('dotenv').config();

const createRedisClient = () => {
  const client = redis.createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379',
    socket: {
      reconnectStrategy: (retries) => {
        if (retries > 10) {
          return new Error('Too many retries');
        }
        return Math.min(retries * 50, 500);
      }
    }
  });

  client.on('error', (err) => {
    console.error('Redis error:', err);
  });

  client.on('connect', () => {
    console.log('Redis connecting...');
  });

  client.on('ready', () => {
    console.log('Redis ready');
  });

  return client;
};

// Export client
const redisClient = createRedisClient();

// Connect
redisClient.connect()
  .then(() => console.log('Redis connected'))
  .catch(err => {
    console.error('Redis connection failed:', err);
    process.exit(1);
  });

module.exports = redisClient;

// ============================================
// SUMMARY
// ============================================

/**
 * INSTALLATION & CONNECTION SUMMARY:
 * 
 * 1. Installation: npm install redis
 * 2. Server: redis-server (or Docker/Cloud)
 * 3. Connection: redis.createClient(options)
 * 4. Connect: client.connect()
 * 5. Events: connect, ready, error, end, reconnecting
 * 6. Shutdown: client.quit()
 */