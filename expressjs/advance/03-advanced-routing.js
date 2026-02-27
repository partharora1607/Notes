/**
 * ============================================
 * ADVANCED ROUTING PATTERNS
 * ============================================
 * 
 * 1. Route organization patterns
 * 2. Dynamic route loading
 * 3. Route versioning
 * 4. Route middleware composition
 * 5. Route parameter validation
 * 6. Route caching
 */

const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

// ============================================
// 1. ROUTE ORGANIZATION PATTERNS
// ============================================

/**
 * Organize routes in multiple ways
 */

// Pattern 1: Feature-based routing
// routes/
//   users/
//     index.js
//     profile.js
//     settings.js
//   posts/
//     index.js
//     comments.js

// Pattern 2: Resource-based routing
// routes/
//   userRoutes.js
//   postRoutes.js
//   commentRoutes.js

// Pattern 3: Domain-driven routing
// routes/
//   api/
//     v1/
//       users.js
//       posts.js
//     v2/
//       users.js

// ============================================
// 2. DYNAMIC ROUTE LOADING
// ============================================

/**
 * Automatically load routes from directory
 */

const loadRoutes = (dir, app, basePath = '') => {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      // Recursively load subdirectories
      loadRoutes(filePath, app, path.join(basePath, file));
    } else if (file.endsWith('.js') && file !== 'index.js') {
      // Load route file
      const route = require(filePath);
      const routePath = path.join(basePath, path.basename(file, '.js'));
      
      if (typeof route === 'function') {
        app.use(`/api/${routePath}`, route);
      } else if (route.router) {
        app.use(`/api/${routePath}`, route.router);
      }
    }
  });
};

// Usage
// loadRoutes(path.join(__dirname, 'routes'), app);

// ============================================
// 3. ROUTE VERSIONING
// ============================================

/**
 * API versioning strategies
 */

// Strategy 1: URL versioning
// /api/v1/users
// /api/v2/users

const v1Router = express.Router();
const v2Router = express.Router();

v1Router.get('/users', (req, res) => {
  res.json({ version: 'v1', users: [] });
});

v2Router.get('/users', (req, res) => {
  res.json({ version: 'v2', users: [] });
});

app.use('/api/v1', v1Router);
app.use('/api/v2', v2Router);

// Strategy 2: Header versioning
// Accept: application/vnd.api+json;version=1

const versionMiddleware = (version) => {
  return (req, res, next) => {
    const acceptHeader = req.headers.accept || '';
    const versionMatch = acceptHeader.match(/version=(\d+)/);
    const requestedVersion = versionMatch ? parseInt(versionMatch[1]) : 1;
    
    if (requestedVersion !== version) {
      return next('route'); // Skip to next route
    }
    
    req.apiVersion = version;
    next();
  };
};

app.get('/api/users', versionMiddleware(1), (req, res) => {
  res.json({ version: 1, users: [] });
});

app.get('/api/users', versionMiddleware(2), (req, res) => {
  res.json({ version: 2, users: [] });
});

// Strategy 3: Query parameter versioning
// /api/users?version=2

app.get('/api/users', (req, res) => {
  const version = req.query.version || '1';
  
  if (version === '1') {
    return res.json({ version: 1, users: [] });
  } else if (version === '2') {
    return res.json({ version: 2, users: [] });
  }
  
  res.status(400).json({ error: 'Invalid version' });
});

// ============================================
// 4. ROUTE MIDDLEWARE COMPOSITION
// ============================================

/**
 * Compose middleware for routes
 */

// Create route with middleware
const createRoute = (method, path, ...middlewares) => {
  return app[method.toLowerCase()](path, ...middlewares);
};

// Usage
const auth = (req, res, next) => { req.user = { id: 1 }; next(); };
const validate = (req, res, next) => { next(); };
const handler = (req, res) => { res.json({ message: 'Success' }); };

createRoute('POST', '/api/users', auth, validate, handler);

// Route builder pattern
class RouteBuilder {
  constructor(app) {
    this.app = app;
    this.middlewares = [];
    this.path = '';
  }
  
  path(path) {
    this.path = path;
    return this;
  }
  
  use(...middlewares) {
    this.middlewares.push(...middlewares);
    return this;
  }
  
  get(handler) {
    this.app.get(this.path, ...this.middlewares, handler);
    return this;
  }
  
  post(handler) {
    this.app.post(this.path, ...this.middlewares, handler);
    return this;
  }
  
  put(handler) {
    this.app.put(this.path, ...this.middlewares, handler);
    return this;
  }
  
  delete(handler) {
    this.app.delete(this.path, ...this.middlewares, handler);
    return this;
  }
}

// Usage
const route = new RouteBuilder(app);
route
  .path('/api/users')
  .use(auth, validate)
  .get((req, res) => res.json({ users: [] }))
  .post((req, res) => res.json({ message: 'Created' }));

// ============================================
// 5. ROUTE PARAMETER VALIDATION
// ============================================

/**
 * Validate route parameters
 */

// Parameter validator
const validateParam = (paramName, validator) => {
  return (req, res, next) => {
    const value = req.params[paramName];
    
    if (!validator(value)) {
      return res.status(400).json({
        error: `Invalid ${paramName}`,
        value
      });
    }
    
    next();
  };
};

// Validators
const isObjectId = (value) => /^[0-9a-fA-F]{24}$/.test(value);
const isNumber = (value) => !isNaN(value);
const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

// Usage
app.get('/users/:id',
  validateParam('id', isObjectId),
  (req, res) => {
    res.json({ id: req.params.id });
  }
);

// Multiple validations
app.get('/posts/:postId/comments/:commentId',
  validateParam('postId', isObjectId),
  validateParam('commentId', isObjectId),
  (req, res) => {
    res.json({
      postId: req.params.postId,
      commentId: req.params.commentId
    });
  }
);

// ============================================
// 6. ROUTE CACHING
// ============================================

/**
 * Cache route responses
 */

// Simple in-memory cache
const cache = new Map();

const cacheMiddleware = (duration = 60) => {
  return (req, res, next) => {
    const key = `${req.method}:${req.originalUrl}`;
    const cached = cache.get(key);
    
    if (cached && Date.now() < cached.expiry) {
      return res.json(cached.data);
    }
    
    // Override res.json
    const originalJson = res.json.bind(res);
    res.json = function(data) {
      cache.set(key, {
        data,
        expiry: Date.now() + duration * 1000
      });
      return originalJson(data);
    };
    
    next();
  };
};

// Usage
app.get('/api/users', cacheMiddleware(300), (req, res) => {
  // This response will be cached for 5 minutes
  res.json({ users: [] });
});

// Cache invalidation
const invalidateCache = (pattern) => {
  for (const [key] of cache) {
    if (key.includes(pattern)) {
      cache.delete(key);
    }
  }
};

// ============================================
// 7. ROUTE REGISTRATION SYSTEM
// ============================================

/**
 * Centralized route registration
 */

class RouteRegistry {
  constructor() {
    this.routes = [];
  }
  
  register(method, path, ...handlers) {
    this.routes.push({
      method: method.toLowerCase(),
      path,
      handlers
    });
  }
  
  apply(app) {
    this.routes.forEach(({ method, path, handlers }) => {
      app[method](path, ...handlers);
    });
  }
}

// Usage
const registry = new RouteRegistry();

registry.register('GET', '/api/users', auth, (req, res) => {
  res.json({ users: [] });
});

registry.register('POST', '/api/users', auth, validate, (req, res) => {
  res.json({ message: 'Created' });
});

registry.apply(app);

// ============================================
// 8. ROUTE DOCUMENTATION
// ============================================

/**
 * Auto-generate route documentation
 */

const routeDocs = [];

const documentedRoute = (method, path, description, ...handlers) => {
  routeDocs.push({
    method,
    path,
    description,
    handlers: handlers.length
  });
  
  return app[method.toLowerCase()](path, ...handlers);
};

// Usage
documentedRoute('GET', '/api/users', 'Get all users', (req, res) => {
  res.json({ users: [] });
});

documentedRoute('POST', '/api/users', 'Create new user', (req, res) => {
  res.json({ message: 'Created' });
});

// Documentation endpoint
app.get('/api/docs', (req, res) => {
  res.json({ routes: routeDocs });
});

// ============================================
// SUMMARY
// ============================================

/**
 * ADVANCED ROUTING PATTERNS:
 * 
 * 1. Organization: Feature, resource, domain-based
 * 2. Dynamic Loading: Auto-load routes from files
 * 3. Versioning: URL, header, query parameter
 * 4. Composition: Build routes with middleware
 * 5. Validation: Validate route parameters
 * 6. Caching: Cache route responses
 * 7. Registry: Centralized route management
 * 8. Documentation: Auto-generate API docs
 */