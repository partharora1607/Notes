/**
 * ============================================
 * ADVANCED MIDDLEWARE PATTERNS
 * ============================================
 * 
 * 1. Middleware composition
 * 2. Conditional middleware
 * 3. Middleware factories
 * 4. Async middleware patterns
 * 5. Middleware error boundaries
 * 6. Middleware chaining utilities
 */

const express = require('express');
const app = express();

// ============================================
// 1. MIDDLEWARE COMPOSITION
// ============================================

/**
 * Combine multiple middleware into one
 */

// Compose middleware function
const compose = (...middlewares) => {
  return (req, res, next) => {
    const dispatch = (index) => {
      if (index === middlewares.length) return next();
      const middleware = middlewares[index];
      try {
        return Promise.resolve(middleware(req, res, () => dispatch(index + 1)));
      } catch (error) {
        return Promise.reject(error);
      }
    };
    return dispatch(0);
  };
};

// Usage
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};

const auth = (req, res, next) => {
  req.user = { id: 1, name: 'John' };
  next();
};

const validate = (req, res, next) => {
  if (!req.body.name) {
    return res.status(400).json({ error: 'Name required' });
  }
  next();
};

// Compose multiple middleware
const composed = compose(logger, auth, validate);

app.post('/api/users', composed, (req, res) => {
  res.json({ message: 'User created', user: req.user });
});

// ============================================
// 2. CONDITIONAL MIDDLEWARE
// ============================================

/**
 * Apply middleware conditionally based on conditions
 */

// Conditional middleware factory
const conditional = (condition, middleware) => {
  return (req, res, next) => {
    if (condition(req)) {
      return middleware(req, res, next);
    }
    next();
  };
};

// Example: Auth only for API routes
const apiAuth = conditional(
  (req) => req.path.startsWith('/api'),
  (req, res, next) => {
    const token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    req.user = { id: 1 };
    next();
  }
);

app.use(apiAuth);

// Example: Logging only in development
const devLogger = conditional(
  () => process.env.NODE_ENV === 'development',
  (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
  }
);

app.use(devLogger);

// ============================================
// 3. MIDDLEWARE FACTORIES
// ============================================

/**
 * Create middleware with parameters
 */

// Rate limiting factory
const createRateLimiter = (windowMs, maxRequests) => {
  const requests = new Map();
  
  return (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();
    
    if (!requests.has(ip)) {
      requests.set(ip, { count: 1, resetTime: now + windowMs });
      return next();
    }
    
    const record = requests.get(ip);
    
    if (now > record.resetTime) {
      record.count = 1;
      record.resetTime = now + windowMs;
      return next();
    }
    
    if (record.count >= maxRequests) {
      return res.status(429).json({ error: 'Too many requests' });
    }
    
    record.count++;
    next();
  };
};

// Use factory
const rateLimiter = createRateLimiter(60000, 100); // 100 requests per minute
app.use('/api', rateLimiter);

// Authentication factory
const createAuth = (options = {}) => {
  const { required = true, roles = [] } = options;
  
  return (req, res, next) => {
    const token = req.headers.authorization;
    
    if (!token) {
      if (required) {
        return res.status(401).json({ error: 'Unauthorized' });
      }
      return next();
    }
    
    // Verify token and get user
    const user = { id: 1, role: 'admin' };
    
    if (roles.length > 0 && !roles.includes(user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    req.user = user;
    next();
  };
};

// Use with different options
app.use('/api/admin', createAuth({ required: true, roles: ['admin'] }));
app.use('/api/public', createAuth({ required: false }));

// ============================================
// 4. ASYNC MIDDLEWARE PATTERNS
// ============================================

/**
 * Handle async operations in middleware
 */

// Async handler wrapper
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// Usage
const asyncAuth = asyncHandler(async (req, res, next) => {
  const token = req.headers.authorization;
  const user = await verifyToken(token); // Async operation
  req.user = user;
  next();
});

app.use('/api', asyncAuth);

// Async middleware with error handling
const asyncMiddleware = (fn) => {
  return async (req, res, next) => {
    try {
      await fn(req, res, next);
    } catch (error) {
      next(error);
    }
  };
};

// ============================================
// 5. MIDDLEWARE ERROR BOUNDARIES
// ============================================

/**
 * Catch errors in middleware chain
 */

// Error boundary middleware
const errorBoundary = (middleware) => {
  return async (req, res, next) => {
    try {
      await middleware(req, res, next);
    } catch (error) {
      // Log error
      console.error('Middleware error:', error);
      
      // Don't call next() if response already sent
      if (!res.headersSent) {
        res.status(500).json({
          error: 'Middleware error',
          message: error.message
        });
      }
    }
  };
};

// Usage
const riskyMiddleware = errorBoundary(async (req, res, next) => {
  // Might throw error
  const data = await someRiskyOperation();
  req.data = data;
  next();
});

app.use(riskyMiddleware);

// ============================================
// 6. MIDDLEWARE CHAINING UTILITIES
// ============================================

/**
 * Utilities for chaining and managing middleware
 */

// Skip middleware if condition
const skipIf = (condition, middleware) => {
  return (req, res, next) => {
    if (condition(req)) {
      return next();
    }
    return middleware(req, res, next);
  };
};

// Usage: Skip auth for public routes
app.use(skipIf(
  (req) => req.path.startsWith('/public'),
  authMiddleware
));

// Apply middleware only if condition
const onlyIf = (condition, middleware) => {
  return (req, res, next) => {
    if (condition(req)) {
      return middleware(req, res, next);
    }
    next();
  };
};

// Usage: Log only POST requests
app.use(onlyIf(
  (req) => req.method === 'POST',
  loggerMiddleware
));

// Retry middleware on failure
const retry = (middleware, maxRetries = 3) => {
  return async (req, res, next) => {
    let lastError;
    
    for (let i = 0; i < maxRetries; i++) {
      try {
        await new Promise((resolve, reject) => {
          middleware(req, res, (err) => {
            if (err) reject(err);
            else resolve();
          });
        });
        return next();
      } catch (error) {
        lastError = error;
        if (i < maxRetries - 1) {
          await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
        }
      }
    }
    
    next(lastError);
  };
};

// ============================================
// 7. MIDDLEWARE TIMING AND METRICS
// ============================================

/**
 * Track middleware performance
 */

// Timing middleware
const timing = (name) => {
  return (req, res, next) => {
    const start = process.hrtime.bigint();
    
    res.on('finish', () => {
      const duration = Number(process.hrtime.bigint() - start) / 1000000;
      console.log(`[${name}] ${duration.toFixed(2)}ms`);
    });
    
    next();
  };
};

app.use(timing('Request'));

// Metrics collection middleware
const metrics = () => {
  const stats = {
    requests: 0,
    errors: 0,
    totalTime: 0
  };
  
  return {
    middleware: (req, res, next) => {
      const start = Date.now();
      stats.requests++;
      
      res.on('finish', () => {
        const duration = Date.now() - start;
        stats.totalTime += duration;
        
        if (res.statusCode >= 400) {
          stats.errors++;
        }
      });
      
      next();
    },
    getStats: () => ({
      ...stats,
      avgTime: stats.requests > 0 ? stats.totalTime / stats.requests : 0
    })
  };
};

const metricsMiddleware = metrics();
app.use(metricsMiddleware.middleware);

// Endpoint to get metrics
app.get('/metrics', (req, res) => {
  res.json(metricsMiddleware.getStats());
});

// ============================================
// 8. MIDDLEWARE PIPELINE PATTERN
// ============================================

/**
 * Create reusable middleware pipelines
 */

class MiddlewarePipeline {
  constructor() {
    this.middlewares = [];
  }
  
  use(middleware) {
    this.middlewares.push(middleware);
    return this;
  }
  
  execute(req, res, finalHandler) {
    let index = 0;
    
    const next = (err) => {
      if (err) {
        return finalHandler(err, req, res);
      }
      
      if (index >= this.middlewares.length) {
        return finalHandler(null, req, res);
      }
      
      const middleware = this.middlewares[index++];
      
      try {
        if (middleware.length === 4) {
          // Error handler
          return middleware(err, req, res, next);
        } else {
          // Regular middleware
          return middleware(req, res, next);
        }
      } catch (error) {
        return next(error);
      }
    };
    
    next();
  }
}

// Usage
const pipeline = new MiddlewarePipeline();
pipeline
  .use(logger)
  .use(auth)
  .use(validate);

app.post('/api/users', (req, res) => {
  pipeline.execute(req, res, (err, req, res) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Success' });
  });
});

// ============================================
// SUMMARY
// ============================================

/**
 * ADVANCED MIDDLEWARE PATTERNS:
 * 
 * 1. Composition: Combine multiple middleware
 * 2. Conditional: Apply based on conditions
 * 3. Factories: Create parameterized middleware
 * 4. Async: Handle async operations properly
 * 5. Error Boundaries: Catch middleware errors
 * 6. Chaining: Utilities for middleware flow
 * 7. Timing: Track middleware performance
 * 8. Pipelines: Reusable middleware chains
 */