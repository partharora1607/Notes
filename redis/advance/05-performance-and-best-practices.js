/**
 * ============================================
 * REDIS PERFORMANCE & BEST PRACTICES
 * ============================================
 * 
 * 1. Performance Optimization
 * 2. Connection Pooling
 * 3. Pipelining
 * 4. Best Practices
 * 5. Common Patterns
 */

const redis = require('redis');

// ============================================
// 1. PERFORMANCE OPTIMIZATION
// ============================================

/**
 * PERFORMANCE TIPS:
 * 
 * 1. Use pipelining for multiple commands
 * 2. Use connection pooling
 * 3. Use appropriate data structures
 * 4. Set TTL for cache keys
 * 5. Monitor memory usage
 */

// ============================================
// 2. PIPELINING
// ============================================

/**
 * PIPELINING:
 * 
 * Send multiple commands without waiting for responses.
 * Reduces network round trips.
 */

// Pipelining Example
const pipelineExample = async () => {
  const pipeline = client.multi();
  
  pipeline.set('key1', 'value1');
  pipeline.set('key2', 'value2');
  pipeline.get('key1');
  pipeline.incr('counter');
  
  const results = await pipeline.exec();
  return results;
};

// ============================================
// 3. CONNECTION POOLING
// ============================================

/**
 * CONNECTION POOLING:
 * 
 * Reuse connections for better performance.
 */

// Connection Pool
const createPool = () => {
  const pool = [];
  const poolSize = 10;
  
  for (let i = 0; i < poolSize; i++) {
    const client = redis.createClient({
      url: process.env.REDIS_URL
    });
    pool.push(client);
  }
  
  return pool;
};

// ============================================
// 4. BEST PRACTICES
// ============================================

/**
 * BEST PRACTICES:
 * 
 * 1. Use appropriate data structures
 * 2. Set TTL for cache keys
 * 3. Use pipelining for batch operations
 * 4. Monitor memory usage
 * 5. Use SCAN instead of KEYS
 * 6. Handle errors properly
 * 7. Use connection pooling
 * 8. Don't store large values
 */

// ============================================
// SUMMARY
// ============================================

/**
 * PERFORMANCE & BEST PRACTICES SUMMARY:
 * 
 * 1. Pipelining: Reduce network round trips
 * 2. Pooling: Reuse connections
 * 3. Data Structures: Choose appropriate types
 * 4. TTL: Set expiration for cache keys
 * 5. Monitoring: Monitor memory and performance
 */