/**
 * ============================================
 * AUTHENTICATION MIDDLEWARES
 * ============================================
 * 
 * 1. What are Auth Middlewares?
 * 2. Basic Auth Middleware
 * 3. JWT Auth Middleware
 * 4. Session Auth Middleware
 * 5. Role-based Middleware
 * 6. Permission-based Middleware
 * 7. Optional Auth Middleware
 * 8. Multi-strategy Middleware
 */

const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();

// ============================================
// 1. WHAT ARE AUTH MIDDLEWARES?
// ============================================

/**
 * AUTHENTICATION MIDDLEWARE DEFINITION:
 * 
 * Middleware functions that verify user authentication
 * before allowing access to protected routes.
 * 
 * Purpose:
 * - Verify user identity
 * - Attach user to request
 * - Protect routes
 * - Handle authentication errors
 * 
 * Types:
 * - Token-based (JWT)
 * - Session-based
 * - API key-based
 * - Multi-strategy
 */

// ============================================
// 2. BASIC AUTH MIDDLEWARE
// ============================================

/**
 * SIMPLE AUTHENTICATION MIDDLEWARE
 */

// Basic token check
const requireAuth = (req, res, next) => {
  const token = req.headers.authorization;
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  // Simple validation (not secure - just example)
  if (token === 'valid-token') {
    req.user = { id: 1, name: 'John' };
    next();
  } else {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Usage
app.get('/api/protected', requireAuth, (req, res) => {
  res.json({ message: 'Protected route', user: req.user });
});

// ============================================
// 3. JWT AUTH MIDDLEWARE
// ============================================

/**
 * JWT AUTHENTICATION MIDDLEWARE
 */

// Basic JWT middleware
const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  const token = authHeader.startsWith('Bearer ')
    ? authHeader.substring(7)
    : authHeader;
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    req.token = token;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired' });
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid token' });
    }
    return res.status(401).json({ error: 'Authentication failed' });
  }
};

// Enhanced JWT middleware with refresh
const authenticateJWTWithRefresh = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  const token = authHeader.substring(7);
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      // Try to refresh token
      const refreshToken = req.headers['x-refresh-token'];
      
      if (refreshToken) {
        try {
          const refreshDecoded = jwt.verify(refreshToken, process.env.REFRESH_SECRET);
          
          // Generate new access token
          const newAccessToken = jwt.sign(
            { id: refreshDecoded.id, email: refreshDecoded.email },
            process.env.JWT_SECRET,
            { expiresIn: '15m' }
          );
          
          // Set new token in response header
          res.setHeader('X-New-Access-Token', newAccessToken);
          
          req.user = refreshDecoded;
          next();
        } catch (refreshError) {
          return res.status(401).json({ error: 'Refresh token invalid' });
        }
      } else {
        return res.status(401).json({ error: 'Token expired', code: 'TOKEN_EXPIRED' });
      }
    } else {
      return res.status(401).json({ error: 'Invalid token' });
    }
  }
};

// ============================================
// 4. SESSION AUTH MIDDLEWARE
// ============================================

/**
 * SESSION-BASED AUTHENTICATION MIDDLEWARE
 */

// Basic session middleware
const requireSession = (req, res, next) => {
  if (!req.session || !req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  
  // User is authenticated
  next();
};

// Session middleware with user loading
const requireSessionWithUser = async (req, res, next) => {
  if (!req.session || !req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  
  try {
    // Load user from database
    const user = await User.findById(req.session.userId);
    
    if (!user) {
      req.session.destroy();
      return res.status(401).json({ error: 'User not found' });
    }
    
    req.user = user;
    next();
  } catch (error) {
    return res.status(500).json({ error: 'Server error' });
  }
};

// ============================================
// 5. ROLE-BASED MIDDLEWARE
// ============================================

/**
 * ROLE-BASED ACCESS CONTROL MIDDLEWARE
 */

// Check single role
const requireRole = (role) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    if (req.user.role !== role) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    
    next();
  };
};

// Check multiple roles
const requireAnyRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    
    next();
  };
};

// Check all roles (user must have all)
const requireAllRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    const userRoles = req.user.roles || [];
    const hasAllRoles = roles.every(role => userRoles.includes(role));
    
    if (!hasAllRoles) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    
    next();
  };
};

// Usage
app.get('/api/admin', authenticateJWT, requireRole('admin'), (req, res) => {
  res.json({ message: 'Admin only' });
});

app.get('/api/moderator', authenticateJWT, requireAnyRole('admin', 'moderator'), (req, res) => {
  res.json({ message: 'Admin or Moderator' });
});

// ============================================
// 6. PERMISSION-BASED MIDDLEWARE
// ============================================

/**
 * PERMISSION-BASED ACCESS CONTROL
 */

// Check single permission
const requirePermission = (permission) => {
  return async (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    // Get user permissions
    const user = await User.findById(req.user.id).populate('permissions');
    const permissions = user.permissions.map(p => p.name);
    
    if (!permissions.includes(permission)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    
    next();
  };
};

// Check multiple permissions (any)
const requireAnyPermission = (...permissions) => {
  return async (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    const user = await User.findById(req.user.id).populate('permissions');
    const userPermissions = user.permissions.map(p => p.name);
    
    const hasPermission = permissions.some(p => userPermissions.includes(p));
    
    if (!hasPermission) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    
    next();
  };
};

// ============================================
// 7. OPTIONAL AUTH MIDDLEWARE
// ============================================

/**
 * OPTIONAL AUTHENTICATION
 * 
 * Authenticate if token provided, but don't require it
 */

const optionalAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (authHeader) {
    try {
      const token = authHeader.substring(7);
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
    } catch (error) {
      // Ignore errors - auth is optional
    }
  }
  
  next();
};

// Usage: Public route, but personalized if authenticated
app.get('/api/posts', optionalAuth, async (req, res) => {
  if (req.user) {
    // Return personalized content
    const posts = await Post.find({ userId: req.user.id });
    res.json({ posts, personalized: true });
  } else {
    // Return public content
    const posts = await Post.find({ public: true });
    res.json({ posts, personalized: false });
  }
});

// ============================================
// 8. MULTI-STRATEGY MIDDLEWARE
// ============================================

/**
 * SUPPORT MULTIPLE AUTHENTICATION METHODS
 */

const authenticateMulti = async (req, res, next) => {
  // Try JWT first
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    try {
      const token = authHeader.substring(7);
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      req.authMethod = 'jwt';
      return next();
    } catch (error) {
      // Try next method
    }
  }
  
  // Try session
  if (req.session && req.session.userId) {
    const user = await User.findById(req.session.userId);
    if (user) {
      req.user = user;
      req.authMethod = 'session';
      return next();
    }
  }
  
  // Try API key
  const apiKey = req.headers['x-api-key'];
  if (apiKey) {
    const key = await APIKey.findOne({ key: apiKey, active: true });
    if (key) {
      const user = await User.findById(key.userId);
      req.user = user;
      req.authMethod = 'api-key';
      return next();
    }
  }
  
  return res.status(401).json({ error: 'Not authenticated' });
};

// ============================================
// 9. COMPLETE AUTH MIDDLEWARE SYSTEM
// ============================================

/**
 * PRODUCTION-READY AUTH MIDDLEWARE
 */

class AuthMiddleware {
  // JWT authentication
  static jwt() {
    return async (req, res, next) => {
      const authHeader = req.headers.authorization;
      
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'No token provided'
        });
      }
      
      const token = authHeader.substring(7);
      
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Check blacklist
        const isBlacklisted = await BlacklistToken.exists({ token });
        if (isBlacklisted) {
          return res.status(401).json({ error: 'Token revoked' });
        }
        
        req.user = decoded;
        req.token = token;
        next();
      } catch (error) {
        if (error.name === 'TokenExpiredError') {
          return res.status(401).json({
            error: 'Token expired',
            code: 'TOKEN_EXPIRED'
          });
        }
        return res.status(401).json({ error: 'Invalid token' });
      }
    };
  }
  
  // Role check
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
  
  // Permission check
  static permission(permission) {
    return async (req, res, next) => {
      if (!req.user) {
        return res.status(401).json({ error: 'Not authenticated' });
      }
      
      const user = await User.findById(req.user.id);
      const hasPermission = user.permissions.includes(permission);
      
      if (!hasPermission) {
        return res.status(403).json({ error: 'Forbidden' });
      }
      
      next();
    };
  }
  
  // Owner check
  static owner(field = 'userId') {
    return (req, res, next) => {
      if (!req.user) {
        return res.status(401).json({ error: 'Not authenticated' });
      }
      
      // Check if user owns the resource
      if (req.resource && req.resource[field] !== req.user.id) {
        return res.status(403).json({ error: 'Not owner' });
      }
      
      next();
    };
  }
}

// Usage
app.get('/api/users/:id', 
  AuthMiddleware.jwt(),
  AuthMiddleware.role('admin', 'user'),
  async (req, res) => {
    res.json({ user: req.user });
  }
);

// ============================================
// SUMMARY
// ============================================

/**
 * AUTH MIDDLEWARES SUMMARY:
 * 
 * 1. Purpose: Verify authentication before route access
 * 2. Types: JWT, Session, API Key, Multi-strategy
 * 3. Role-based: Check user roles
 * 4. Permission-based: Check specific permissions
 * 5. Optional: Authenticate if token provided
 * 6. Best Practice: Reusable, composable middleware
 */