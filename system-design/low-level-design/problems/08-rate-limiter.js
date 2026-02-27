/**
 * ============================================
 * RATE LIMITER - LLD
 * ============================================
 * 
 * Requirements:
 * - Limit requests per time window
 * - Different limits for different users
 * - Multiple rate limiting strategies
 * - Sliding window or fixed window
 * - Distributed rate limiting (optional)
 */

// ============================================
// 1. RATE LIMIT STRATEGY
// ============================================

class RateLimitStrategy {
  isAllowed(identifier, limit, windowMs) {
    throw new Error('Method must be implemented');
  }
}

// ============================================
// 2. FIXED WINDOW RATE LIMITER
// ============================================

class FixedWindowRateLimiter extends RateLimitStrategy {
  constructor() {
    super();
    this.requests = new Map(); // identifier -> { count, windowStart }
  }

  isAllowed(identifier, limit, windowMs) {
    const now = Date.now();
    const record = this.requests.get(identifier);

    if (!record || now - record.windowStart >= windowMs) {
      // New window
      this.requests.set(identifier, {
        count: 1,
        windowStart: now
      });
      return true;
    }

    if (record.count >= limit) {
      return false;
    }

    record.count++;
    return true;
  }

  getRemainingRequests(identifier, limit, windowMs) {
    const record = this.requests.get(identifier);
    if (!record || Date.now() - record.windowStart >= windowMs) {
      return limit;
    }
    return Math.max(0, limit - record.count);
  }
}

// ============================================
// 3. SLIDING WINDOW RATE LIMITER
// ============================================

class SlidingWindowRateLimiter extends RateLimitStrategy {
  constructor() {
    super();
    this.requests = new Map(); // identifier -> [timestamps]
  }

  isAllowed(identifier, limit, windowMs) {
    const now = Date.now();
    let timestamps = this.requests.get(identifier) || [];

    // Remove timestamps outside window
    timestamps = timestamps.filter(ts => now - ts < windowMs);

    if (timestamps.length >= limit) {
      this.requests.set(identifier, timestamps);
      return false;
    }

    timestamps.push(now);
    this.requests.set(identifier, timestamps);
    return true;
  }

  getRemainingRequests(identifier, limit, windowMs) {
    const now = Date.now();
    const timestamps = this.requests.get(identifier) || [];
    const validTimestamps = timestamps.filter(ts => now - ts < windowMs);
    return Math.max(0, limit - validTimestamps.length);
  }
}

// ============================================
// 4. TOKEN BUCKET RATE LIMITER
// ============================================

class TokenBucketRateLimiter extends RateLimitStrategy {
  constructor() {
    super();
    this.buckets = new Map(); // identifier -> { tokens, lastRefill }
  }

  isAllowed(identifier, limit, windowMs) {
    const now = Date.now();
    const refillRate = limit / (windowMs / 1000); // tokens per second
    let bucket = this.buckets.get(identifier);

    if (!bucket) {
      bucket = {
        tokens: limit,
        lastRefill: now
      };
      this.buckets.set(identifier, bucket);
    }

    // Refill tokens
    const timePassed = (now - bucket.lastRefill) / 1000; // seconds
    const tokensToAdd = timePassed * refillRate;
    bucket.tokens = Math.min(limit, bucket.tokens + tokensToAdd);
    bucket.lastRefill = now;

    if (bucket.tokens >= 1) {
      bucket.tokens -= 1;
      return true;
    }

    return false;
  }

  getRemainingRequests(identifier, limit) {
    const bucket = this.buckets.get(identifier);
    if (!bucket) {
      return limit;
    }
    return Math.floor(bucket.tokens);
  }
}

// ============================================
// 5. RATE LIMIT RULE
// ============================================

class RateLimitRule {
  constructor(limit, windowMs, strategy = 'FIXED_WINDOW') {
    this.limit = limit;
    this.windowMs = windowMs;
    this.strategy = strategy;
  }

  getLimit() {
    return this.limit;
  }

  getWindowMs() {
    return this.windowMs;
  }

  getStrategy() {
    return this.strategy;
  }
}

// ============================================
// 6. RATE LIMITER SERVICE
// ============================================

class RateLimiterService {
  constructor() {
    this.limiters = new Map(); // strategy -> RateLimitStrategy instance
    this.rules = new Map(); // identifier -> RateLimitRule
    this.defaultRule = new RateLimitRule(100, 60000); // 100 requests per minute
  }

  addLimiter(strategy, limiter) {
    this.limiters.set(strategy, limiter);
  }

  setRule(identifier, rule) {
    this.rules.set(identifier, rule);
  }

  setDefaultRule(rule) {
    this.defaultRule = rule;
  }

  isAllowed(identifier) {
    const rule = this.rules.get(identifier) || this.defaultRule;
    const limiter = this.limiters.get(rule.getStrategy());

    if (!limiter) {
      throw new Error(`Limiter for strategy ${rule.getStrategy()} not found`);
    }

    return limiter.isAllowed(identifier, rule.getLimit(), rule.getWindowMs());
  }

  getRemainingRequests(identifier) {
    const rule = this.rules.get(identifier) || this.defaultRule;
    const limiter = this.limiters.get(rule.getStrategy());

    if (!limiter) {
      throw new Error(`Limiter for strategy ${rule.getStrategy()} not found`);
    }

    return limiter.getRemainingRequests(identifier, rule.getLimit(), rule.getWindowMs());
  }
}

// ============================================
// 7. API RATE LIMITER (Usage Example)
// ============================================

class APIRateLimiter {
  constructor() {
    this.service = new RateLimiterService();
    
    // Add different strategies
    this.service.addLimiter('FIXED_WINDOW', new FixedWindowRateLimiter());
    this.service.addLimiter('SLIDING_WINDOW', new SlidingWindowRateLimiter());
    this.service.addLimiter('TOKEN_BUCKET', new TokenBucketRateLimiter());
    
    // Default: 100 requests per minute (fixed window)
    this.service.setDefaultRule(new RateLimitRule(100, 60000, 'FIXED_WINDOW'));
    
    // Premium users: 1000 requests per minute
    this.service.setRule('premium_user_1', new RateLimitRule(1000, 60000, 'FIXED_WINDOW'));
    
    // API key: 500 requests per hour (sliding window)
    this.service.setRule('api_key_123', new RateLimitRule(500, 3600000, 'SLIDING_WINDOW'));
  }

  handleRequest(identifier) {
    if (!this.service.isAllowed(identifier)) {
      const remaining = this.service.getRemainingRequests(identifier);
      throw new Error(`Rate limit exceeded. Try again later. Remaining: ${remaining}`);
    }

    // Process request
    const remaining = this.service.getRemainingRequests(identifier);
    return {
      success: true,
      remaining
    };
  }
}

// ============================================
// 8. MIDDLEWARE EXAMPLE
// ============================================

class RateLimitMiddleware {
  constructor(rateLimiter) {
    this.rateLimiter = rateLimiter;
  }

  handle(req, res, next) {
    const identifier = this.getIdentifier(req); // IP, user ID, API key, etc.

    try {
      const result = this.rateLimiter.handleRequest(identifier);
      res.setHeader('X-RateLimit-Remaining', result.remaining);
      next();
    } catch (error) {
      res.status(429).json({
        error: 'Too Many Requests',
        message: error.message
      });
    }
  }

  getIdentifier(req) {
    // Can use IP, user ID, API key, etc.
    return req.ip || req.user?.id || req.headers['api-key'] || 'anonymous';
  }
}

// ============================================
// 9. USAGE EXAMPLE
// ============================================

// Setup
const rateLimiter = new APIRateLimiter();

// Regular user
try {
  const result1 = rateLimiter.handleRequest('user_123');
  console.log('Request allowed:', result1);
} catch (error) {
  console.log('Request denied:', error.message);
}

// Premium user (higher limit)
try {
  const result2 = rateLimiter.handleRequest('premium_user_1');
  console.log('Premium request allowed:', result2);
} catch (error) {
  console.log('Premium request denied:', error.message);
}

// Simulate multiple requests
for (let i = 0; i < 105; i++) {
  try {
    rateLimiter.handleRequest('user_123');
    if (i === 99) {
      console.log('100th request allowed');
    }
  } catch (error) {
    console.log(`Request ${i + 1} denied:`, error.message);
    break;
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY COMPONENTS:
 * 
 * 1. RateLimitStrategy: Interface for different strategies
 * 2. FixedWindowRateLimiter: Fixed time window
 * 3. SlidingWindowRateLimiter: Sliding time window
 * 4. TokenBucketRateLimiter: Token bucket algorithm
 * 5. RateLimitRule: Defines limit and window
 * 6. RateLimiterService: Manages multiple limiters
 * 
 * STRATEGIES:
 * - Fixed Window: Simple, resets at window boundary
 * - Sliding Window: More accurate, tracks individual requests
 * - Token Bucket: Smooth rate limiting, allows bursts
 * 
 * USE CASES:
 * - API rate limiting
 * - User action limiting
 * - DDoS protection
 * - Resource protection
 */

export {
  RateLimitStrategy,
  FixedWindowRateLimiter,
  SlidingWindowRateLimiter,
  TokenBucketRateLimiter,
  RateLimitRule,
  RateLimiterService,
  APIRateLimiter,
  RateLimitMiddleware
};
