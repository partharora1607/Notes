/**
 * ============================================
 * RATE LIMITING - COMPLETE GUIDE
 * ============================================
 * 
 * This file covers:
 * - What is rate limiting
 * - Rate limiting strategies
 * - Token bucket algorithm
 * - Sliding window algorithm
 * - Express rate limiting
 * - Redis-based rate limiting
 * - Different limits for different endpoints
 * - Rate limiting best practices
 */

// ============================================
// 1. WHAT IS RATE LIMITING?
// ============================================

/**
 * RATE LIMITING: Control number of requests per time period
 * 
 * Why needed:
 * - Prevent abuse
 * - Protect APIs from DDoS
 * - Ensure fair usage
 * - Control costs
 * - Maintain service quality
 * 
 * Common limits:
 * - 100 requests per minute
 * - 1000 requests per hour
 * - 10,000 requests per day
 */

// ============================================
// 2. RATE LIMITING STRATEGIES
// ============================================

class RateLimitingStrategies {
  static strategies() {
    return {
      // Fixed window: Count requests in fixed time window
      fixedWindow: {
        description: 'Count requests in fixed time period (e.g., per minute)',
        pros: ['Simple to implement', 'Memory efficient'],
        cons: ['Burst at window reset', 'Not smooth distribution']
      },

      // Sliding window: Count requests in sliding time window
      slidingWindow: {
        description: 'Count requests in sliding time period',
        pros: ['Smooth distribution', 'More accurate'],
        cons: ['More complex', 'More memory usage']
      },

      // Token bucket: Allow bursts up to bucket size
      tokenBucket: {
        description: 'Refill tokens at fixed rate, allow bursts',
        pros: ['Allows bursts', 'Smooth rate limiting'],
        cons: ['More complex', 'Requires state management']
      },

      // Leaky bucket: Process requests at fixed rate
      leakyBucket: {
        description: 'Process requests at fixed rate, queue excess',
        pros: ['Smooth output rate', 'Handles bursts'],
        cons: ['May queue requests', 'More complex']
      }
    };
  }
}

// ============================================
// 3. EXPRESS RATE LIMITING
// ============================================

/**
 * INSTALLATION:
 * npm install express-rate-limit
 */

class ExpressRateLimiting {
  // Basic rate limiting
  static basic() {
    const rateLimit = require('express-rate-limit');
    
    return {
      setup: `
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true, // Return rate limit info in headers
  legacyHeaders: false
});

app.use('/api/', limiter);`
    };
  }

  // Different limits for different routes
  static differentLimits() {
    const rateLimit = require('express-rate-limit');
    
    return {
      setup: `
// Strict limit for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per 15 minutes
  message: 'Too many login attempts, please try again later.'
});

// Moderate limit for API
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

// Lenient limit for public endpoints
const publicLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 1000
});

app.use('/api/auth/', authLimiter);
app.use('/api/', apiLimiter);
app.use('/api/public/', publicLimiter);`
    };
  }

  // Custom key generator (by user ID instead of IP)
  static customKeyGenerator() {
    const rateLimit = require('express-rate-limit');
    
    return {
      setup: `
const userLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  keyGenerator: (req) => {
    // Use user ID if authenticated, otherwise IP
    return req.user?.id || req.ip;
  },
  skip: (req) => {
    // Skip rate limiting for admin users
    return req.user?.role === 'admin';
  }
});

app.use('/api/', userLimiter);`
    };
  }

  // Custom handler
  static customHandler() {
    const rateLimit = require('express-rate-limit');
    
    return {
      setup: `
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  handler: (req, res) => {
    res.status(429).json({
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many requests, please try again later.',
        retryAfter: Math.ceil(req.rateLimit.resetTime / 1000)
      }
    });
  }
});`
    };
  }
}

// ============================================
// 4. REDIS-BASED RATE LIMITING
// ============================================

/**
 * INSTALLATION:
 * npm install express-rate-limit redis
 */

class RedisRateLimiting {
  // Redis store
  static redisStore() {
    const rateLimit = require('express-rate-limit');
    const RedisStore = require('rate-limit-redis');
    const redis = require('redis');
    
    return {
      setup: `
const redisClient = redis.createClient({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT
});

const limiter = rateLimit({
  store: new RedisStore({
    client: redisClient,
    prefix: 'rl:', // Redis key prefix
  }),
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use('/api/', limiter);`
    };
  }

  // Custom Redis implementation
  static customRedis() {
    return {
      implementation: `
const redis = require('redis');
const client = redis.createClient();

async function checkRateLimit(key, limit, windowMs) {
  const current = await client.incr(key);
  
  if (current === 1) {
    await client.expire(key, Math.ceil(windowMs / 1000));
  }
  
  if (current > limit) {
    return { allowed: false, remaining: 0 };
  }
  
  const ttl = await client.ttl(key);
  return { 
    allowed: true, 
    remaining: limit - current,
    resetIn: ttl
  };
}

// Middleware
async function redisRateLimit(req, res, next) {
  const key = \`rate_limit:\${req.ip}\`;
  const limit = 100;
  const windowMs = 15 * 60 * 1000;
  
  const result = await checkRateLimit(key, limit, windowMs);
  
  res.setHeader('X-RateLimit-Limit', limit);
  res.setHeader('X-RateLimit-Remaining', result.remaining);
  res.setHeader('X-RateLimit-Reset', Date.now() + result.resetIn * 1000);
  
  if (!result.allowed) {
    return res.status(429).json({
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many requests'
      }
    });
  }
  
  next();
}`
    };
  }
}

// ============================================
// 5. TOKEN BUCKET ALGORITHM
// ============================================

class TokenBucket {
  constructor(capacity, refillRate) {
    this.capacity = capacity;      // Max tokens
    this.tokens = capacity;        // Current tokens
    this.refillRate = refillRate;  // Tokens per second
    this.lastRefill = Date.now();
  }

  // Refill tokens
  refill() {
    const now = Date.now();
    const elapsed = (now - this.lastRefill) / 1000; // seconds
    const tokensToAdd = elapsed * this.refillRate;
    
    this.tokens = Math.min(this.capacity, this.tokens + tokensToAdd);
    this.lastRefill = now;
  }

  // Consume token
  consume(tokens = 1) {
    this.refill();
    
    if (this.tokens >= tokens) {
      this.tokens -= tokens;
      return true;
    }
    
    return false;
  }

  // Get remaining tokens
  getRemaining() {
    this.refill();
    return this.tokens;
  }
}

// Token bucket middleware
class TokenBucketMiddleware {
  static createMiddleware(capacity, refillRate) {
    const buckets = new Map();
    
    return (req, res, next) => {
      const key = req.ip || req.user?.id;
      
      if (!buckets.has(key)) {
        buckets.set(key, new TokenBucket(capacity, refillRate));
      }
      
      const bucket = buckets.get(key);
      
      if (bucket.consume()) {
        res.setHeader('X-RateLimit-Remaining', Math.floor(bucket.getRemaining()));
        next();
      } else {
        res.status(429).json({
          error: {
            code: 'RATE_LIMIT_EXCEEDED',
            message: 'Too many requests'
          }
        });
      }
    };
  }
}

// ============================================
// 6. SLIDING WINDOW ALGORITHM
// ============================================

class SlidingWindow {
  constructor(limit, windowMs) {
    this.limit = limit;
    this.windowMs = windowMs;
    this.requests = new Map(); // key -> [timestamps]
  }

  // Check if request allowed
  isAllowed(key) {
    const now = Date.now();
    const windowStart = now - this.windowMs;
    
    if (!this.requests.has(key)) {
      this.requests.set(key, []);
    }
    
    const timestamps = this.requests.get(key);
    
    // Remove old timestamps
    const validTimestamps = timestamps.filter(ts => ts > windowStart);
    
    if (validTimestamps.length >= this.limit) {
      return false;
    }
    
    validTimestamps.push(now);
    this.requests.set(key, validTimestamps);
    
    return true;
  }

  // Get remaining requests
  getRemaining(key) {
    const now = Date.now();
    const windowStart = now - this.windowMs;
    
    if (!this.requests.has(key)) {
      return this.limit;
    }
    
    const timestamps = this.requests.get(key);
    const validTimestamps = timestamps.filter(ts => ts > windowStart);
    
    return Math.max(0, this.limit - validTimestamps.length);
  }
}

// Sliding window middleware
class SlidingWindowMiddleware {
  static createMiddleware(limit, windowMs) {
    const window = new SlidingWindow(limit, windowMs);
    
    return (req, res, next) => {
      const key = req.ip || req.user?.id;
      
      if (window.isAllowed(key)) {
        res.setHeader('X-RateLimit-Remaining', window.getRemaining(key));
        next();
      } else {
        res.status(429).json({
          error: {
            code: 'RATE_LIMIT_EXCEEDED',
            message: 'Too many requests'
          }
        });
      }
    };
  }
}

// ============================================
// 7. RATE LIMITING BY USER TIER
// ============================================

class TieredRateLimiting {
  static createTieredLimiter() {
    const rateLimit = require('express-rate-limit');
    
    return {
      setup: `
// Free tier: 10 requests per minute
const freeLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10
});

// Pro tier: 100 requests per minute
const proLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100
});

// Enterprise tier: 1000 requests per minute
const enterpriseLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 1000
});

// Middleware to select limiter based on user tier
function tieredRateLimit(req, res, next) {
  const tier = req.user?.tier || 'free';
  
  const limiters = {
    free: freeLimiter,
    pro: proLimiter,
    enterprise: enterpriseLimiter
  };
  
  limiters[tier](req, res, next);
}

app.use('/api/', tieredRateLimit);`
    };
  }
}

// ============================================
// 8. RATE LIMITING BEST PRACTICES
// ============================================

class RateLimitingBestPractices {
  static practices() {
    return {
      limits: [
        'Set appropriate limits (not too strict, not too lenient)',
        'Different limits for different endpoints',
        'Stricter limits for auth endpoints',
        'Consider user tiers/subscription levels'
      ],
      headers: [
        'Return rate limit info in headers',
        'X-RateLimit-Limit: Maximum requests',
        'X-RateLimit-Remaining: Remaining requests',
        'X-RateLimit-Reset: Reset time',
        'Retry-After: Seconds until retry allowed'
      ],
      errorMessages: [
        'Provide clear error messages',
        'Include retry time',
        'Don\'t expose internal details',
        'Use consistent error format'
      ],
      storage: [
        'Use Redis for distributed systems',
        'Use in-memory for single server',
        'Consider persistence for important limits',
        'Clean up old entries'
      ],
      monitoring: [
        'Log rate limit violations',
        'Monitor rate limit metrics',
        'Alert on unusual patterns',
        'Track by endpoint, user, IP'
      ]
    };
  }
}

// ============================================
// 9. COMPLETE RATE LIMITING SETUP
// ============================================

class CompleteRateLimiting {
  static setup(app) {
    return {
      example: `
const rateLimit = require('express-rate-limit');
const RedisStore = require('rate-limit-redis');
const redis = require('redis');

const redisClient = redis.createClient({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT
});

// Global API limiter
const apiLimiter = rateLimit({
  store: new RedisStore({
    client: redisClient,
    prefix: 'api:'
  }),
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: {
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many requests, please try again later.'
    }
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Auth limiter (stricter)
const authLimiter = rateLimit({
  store: new RedisStore({
    client: redisClient,
    prefix: 'auth:'
  }),
  windowMs: 15 * 60 * 1000,
  max: 5,
  skipSuccessfulRequests: true, // Don't count successful logins
  message: {
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many login attempts, please try again later.'
    }
  }
});

// Apply limiters
app.use('/api/', apiLimiter);
app.use('/api/auth/', authLimiter);`
    };
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * RATE LIMITING BEST PRACTICES:
 * 
 * 1. Use appropriate algorithm (fixed window, sliding window, token bucket)
 * 2. Set different limits for different endpoints
 * 3. Use Redis for distributed systems
 * 4. Return rate limit info in headers
 * 5. Provide clear error messages
 * 6. Monitor and log violations
 * 7. Consider user tiers
 * 8. Skip successful auth requests
 */

module.exports = {
  RateLimitingStrategies,
  ExpressRateLimiting,
  RedisRateLimiting,
  TokenBucket,
  TokenBucketMiddleware,
  SlidingWindow,
  SlidingWindowMiddleware,
  TieredRateLimiting,
  RateLimitingBestPractices,
  CompleteRateLimiting
};
