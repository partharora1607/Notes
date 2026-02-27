/**
 * ============================================
 * AUTHORIZATION MIDDLEWARE
 * ============================================
 * 
 * 1. What is Authorization Middleware?
 * 2. Where Authorization Logic Lives
 * 3. Centralized vs Scattered Checks
 * 4. Pre-route Authorization
 * 5. Request Flow with Authorization
 */

const express = require('express');
const app = express();

// ============================================
// 1. WHAT IS AUTHORIZATION MIDDLEWARE?
// ============================================

/**
 * AUTHORIZATION MIDDLEWARE DEFINITION:
 * 
 * Middleware functions that check user permissions
 * before allowing access to routes.
 * 
 * Purpose:
 * - Verify user has required permissions
 * - Centralize authorization logic
 * - Reusable across routes
 * - Consistent authorization checks
 */

/**
 * REQUEST FLOW WITH AUTHORIZATION:
 * 
 * Request
 *   ↓
 * Middleware (CORS, Logging)
 *   ↓
 * Authentication Middleware (Who are you?)
 *   ↓
 * Authorization Middleware (What can you do?) ← HERE
 *   ↓
 * Route Handler (Controller)
 *   ↓
 * Response
 */

// ============================================
// 2. WHERE AUTHORIZATION LOGIC LIVES
// ============================================

/**
 * LOCATIONS FOR AUTHORIZATION:
 * 
 * 1. Middleware (Recommended)
 *    - Before route handler
 *    - Centralized
 *    - Reusable
 * 
 * 2. Route Handler
 *    - Inside controller
 *    - Scattered
 *    - Hard to maintain
 * 
 * 3. Service Layer
 *    - Business logic
 *    - Reusable
 *    - Can be called from multiple places
 * 
 * 4. Database Level
 *    - Row-level security
 *    - Last line of defense
 */

// ============================================
// 3. CENTRALIZED AUTHORIZATION
// ============================================

/**
 * CENTRALIZED APPROACH (Recommended):
 * 
 * All authorization logic in middleware.
 * Easy to maintain and test.
 */

// Centralized authorization service
class AuthorizationService {
  static async checkPermission(userId, permission) {
    const user = await User.findById(userId).populate('permissions');
    return user.permissions.some(p => p.name === permission);
  }
  
  static async checkRole(userId, role) {
    const user = await User.findById(userId);
    return user.role === role;
  }
  
  static async checkOwnership(userId, resourceId, resourceType) {
    const resource = await getResource(resourceType, resourceId);
    return resource.ownerId === userId;
  }
}

// Centralized middleware
const authorize = (checkFn) => {
  return async (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    const allowed = await checkFn(req.user, req);
    
    if (!allowed) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    next();
  };
};

// Usage
app.delete('/api/posts/:id',
  authenticate,
  authorize(async (user, req) => {
    return await AuthorizationService.checkPermission(user.id, 'delete:posts');
  }),
  (req, res) => {
    res.json({ message: 'Post deleted' });
  }
);

// ============================================
// 4. SCATTERED AUTHORIZATION (Anti-pattern)
// ============================================

/**
 * SCATTERED APPROACH (Not Recommended):
 * 
 * Authorization checks scattered in route handlers.
 * Hard to maintain and test.
 */

// ❌ Bad: Scattered checks
app.delete('/api/posts/:id', authenticate, async (req, res) => {
  // Authorization check here (scattered)
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

app.put('/api/posts/:id', authenticate, async (req, res) => {
  // Another authorization check (duplicated)
  const post = await Post.findById(req.params.id);
  if (post.ownerId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  await Post.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: 'Updated' });
});

// ✅ Good: Centralized
const requireAdmin = authorize(async (user) => {
  return user.role === 'admin';
});

const requireOwnership = authorize(async (user, req) => {
  const resource = await getResource(req.params.id);
  return resource.ownerId === user.id || user.role === 'admin';
});

app.delete('/api/posts/:id', authenticate, requireAdmin, deletePost);
app.put('/api/posts/:id', authenticate, requireOwnership, updatePost);

// ============================================
// 5. PRE-ROUTE AUTHORIZATION
// ============================================

/**
 * PRE-ROUTE AUTHORIZATION:
 * 
 * Authorization happens before route handler executes.
 * Middleware pattern.
 */

// Pre-route authorization middleware
const preRouteAuthorize = (requiredPermission) => {
  return async (req, res, next) => {
    // Authorization happens BEFORE route handler
    const hasPermission = await checkPermission(req.user.id, requiredPermission);
    
    if (!hasPermission) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    // Only proceed if authorized
    next();
  };
};

// Usage
app.get('/api/admin/users',
  authenticate,                           // 1. Authenticate
  preRouteAuthorize('read:admin:users'), // 2. Authorize (pre-route)
  (req, res) => {                        // 3. Route handler (only if authorized)
    res.json({ users: [] });
  }
);

// ============================================
// 6. REQUEST FLOW DIAGRAM
// ============================================

/**
 * COMPLETE REQUEST FLOW:
 * 
 * ┌─────────┐
 * │ Request │
 * └────┬────┘
 *      │
 *      ▼
 * ┌─────────────────┐
 * │ CORS Middleware │
 * └────┬────────────┘
 *      │
 *      ▼
 * ┌─────────────────┐
 * │ Logger          │
 * └────┬────────────┘
 *      │
 *      ▼
 * ┌─────────────────┐
 * │ Authenticate    │ ← Verify identity
 * │ Middleware      │
 * └────┬────────────┘
 *      │ (if authenticated)
 *      ▼
 * ┌─────────────────┐
 * │ Authorize       │ ← Check permissions
 * │ Middleware      │
 * └────┬────────────┘
 *      │ (if authorized)
 *      ▼
 * ┌─────────────────┐
 * │ Route Handler   │
 * │ (Controller)    │
 * └────┬────────────┘
 *      │
 *      ▼
 * ┌─────────┐
 * │Response │
 * └─────────┘
 */

// ============================================
// 7. COMPOSABLE AUTHORIZATION MIDDLEWARE
// ============================================

/**
 * COMPOSABLE MIDDLEWARE:
 * 
 * Combine multiple authorization checks
 */

// Individual checks
const requireRole = (role) => {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
};

const requirePermission = (permission) => {
  return async (req, res, next) => {
    const hasPerm = await checkPermission(req.user.id, permission);
    if (!hasPerm) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
};

const requireOwnership = async (req, res, next) => {
  const resource = await getResource(req.params.id);
  if (resource.ownerId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  next();
};

// Compose multiple checks
app.delete('/api/posts/:id',
  authenticate,
  requireRole('admin'),        // Check 1: Role
  requirePermission('delete:posts'), // Check 2: Permission
  requireOwnership,             // Check 3: Ownership
  (req, res) => {
    // All checks passed
    res.json({ message: 'Post deleted' });
  }
);

// ============================================
// 8. AUTHORIZATION MIDDLEWARE FACTORY
// ============================================

/**
 * FACTORY PATTERN FOR AUTHORIZATION
 */

class AuthorizationMiddlewareFactory {
  // Role-based
  static role(...roles) {
    return (req, res, next) => {
      if (!req.user) {
        return res.status(401).json({ error: 'Not authenticated' });
      }
      
      if (!roles.includes(req.user.role)) {
        return res.status(403).json({ error: 'Forbidden' });
      }
      
      next();
    };
  }
  
  // Permission-based
  static permission(permission) {
    return async (req, res, next) => {
      if (!req.user) {
        return res.status(401).json({ error: 'Not authenticated' });
      }
      
      const hasPerm = await checkPermission(req.user.id, permission);
      if (!hasPerm) {
        return res.status(403).json({ error: 'Forbidden' });
      }
      
      next();
    };
  }
  
  // Ownership-based
  static ownership(resourceType) {
    return async (req, res, next) => {
      if (!req.user) {
        return res.status(401).json({ error: 'Not authenticated' });
      }
      
      const resource = await getResource(resourceType, req.params.id);
      if (resource.ownerId !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Forbidden' });
      }
      
      req.resource = resource;
      next();
    };
  }
  
  // Combined
  static combined(options) {
    return async (req, res, next) => {
      if (!req.user) {
        return res.status(401).json({ error: 'Not authenticated' });
      }
      
      // Check role
      if (options.roles && !options.roles.includes(req.user.role)) {
        return res.status(403).json({ error: 'Forbidden' });
      }
      
      // Check permission
      if (options.permission) {
        const hasPerm = await checkPermission(req.user.id, options.permission);
        if (!hasPerm) {
          return res.status(403).json({ error: 'Forbidden' });
        }
      }
      
      // Check ownership
      if (options.ownership) {
        const resource = await getResource(req.params.id);
        if (resource.ownerId !== req.user.id && req.user.role !== 'admin') {
          return res.status(403).json({ error: 'Forbidden' });
        }
      }
      
      next();
    };
  }
}

// Usage
app.delete('/api/posts/:id',
  authenticate,
  AuthorizationMiddlewareFactory.role('admin', 'moderator'),
  AuthorizationMiddlewareFactory.permission('delete:posts'),
  (req, res) => {
    res.json({ message: 'Post deleted' });
  }
);

// ============================================
// SUMMARY
// ============================================

/**
 * AUTHORIZATION MIDDLEWARE SUMMARY:
 * 
 * 1. What: Functions that check permissions
 * 2. Where: Before route handler (pre-route)
 * 3. Centralized: Recommended approach
 * 4. Flow: Request → Auth → Authorization → Handler
 * 5. Composable: Combine multiple checks
 * 6. Factory: Create reusable middleware
 */