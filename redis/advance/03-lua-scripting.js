/**
 * ============================================
 * REDIS LUA SCRIPTING
 * ============================================
 * 
 * 1. What is Lua Scripting
 * 2. EVAL
 * 3. EVALSHA
 * 4. Script Examples
 * 5. Multiple Examples
 */

const redis = require('redis');
const client = redis.createClient();

// ============================================
// 1. WHAT IS LUA SCRIPTING
// ============================================

/**
 * LUA SCRIPTING:
 * 
 * Execute Lua scripts on Redis server.
 * 
 * Benefits:
 * - Atomic operations
 * - Reduce network round trips
 * - Complex logic on server
 * - Better performance
 */

// ============================================
// 2. EVAL
// ============================================

/**
 * EVAL:
 * 
 * Execute Lua script.
 */

// Basic Lua Script
const basicScript = async () => {
  const script = `
    return redis.call('GET', KEYS[1])
  `;
  
  const result = await client.eval(script, {
    keys: ['mykey']
  });
  
  return result;
};

// Script with Arguments
const scriptWithArgs = async () => {
  const script = `
    local value = redis.call('GET', KEYS[1])
    return tonumber(value) + tonumber(ARGV[1])
  `;
  
  const result = await client.eval(script, {
    keys: ['counter'],
    arguments: ['10']
  });
  
  return result;
};

// ============================================
// 3. EVALSHA
// ============================================

/**
 * EVALSHA:
 * 
 * Execute script by SHA1 hash.
 * Script must be loaded first.
 */

// Load Script
const loadScript = async (script) => {
  const sha = await client.scriptLoad(script);
  return sha;
};

// Execute by SHA
const executeBySHA = async (sha, keys, args) => {
  const result = await client.evalSha(sha, {
    keys: keys,
    arguments: args
  });
  return result;
};

// ============================================
// 4. SCRIPT EXAMPLES
// ============================================

/**
 * EXAMPLE: Atomic Increment with Limit
 */

const atomicIncrement = async () => {
  const script = `
    local current = redis.call('GET', KEYS[1])
    if current == false then
      current = 0
    else
      current = tonumber(current)
    end
    
    local newValue = current + tonumber(ARGV[1])
    local limit = tonumber(ARGV[2])
    
    if newValue > limit then
      return {err = 'Limit exceeded'}
    end
    
    redis.call('SET', KEYS[1], newValue)
    return newValue
  `;
  
  const result = await client.eval(script, {
    keys: ['counter'],
    arguments: ['5', '100']
  });
  
  return result;
};

/**
 * EXAMPLE: Rate Limiting
 */

const rateLimitScript = `
  local key = KEYS[1]
  local limit = tonumber(ARGV[1])
  local window = tonumber(ARGV[2])
  
  local current = redis.call('INCR', key)
  
  if current == 1 then
    redis.call('EXPIRE', key, window)
  end
  
  if current > limit then
    return 0
  end
  
  return 1
`;

const checkRateLimit = async (userId, limit, window) => {
  const result = await client.eval(rateLimitScript, {
    keys: [`ratelimit:${userId}`],
    arguments: [limit.toString(), window.toString()]
  });
  
  return result === 1;
};

// ============================================
// SUMMARY
// ============================================

/**
 * LUA SCRIPTING SUMMARY:
 * 
 * 1. EVAL: Execute script directly
 * 2. EVALSHA: Execute by SHA1 hash
 * 3. Benefits: Atomic, reduce round trips, better performance
 * 4. Use for: Complex operations, rate limiting, atomic operations
 */