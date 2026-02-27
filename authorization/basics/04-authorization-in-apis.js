/**
 * ============================================
 * AUTHORIZATION IN APIs
 * ============================================
 * 
 * 1. Authorization Headers
 * 2. Resource-Level Authorization
 * 3. Action-Level Authorization
 * 4. Ownership Checks
 * 5. Multi-tenant Authorization
 */

const express = require('express');
const app = express();

// ============================================
// 1. AUTHORIZATION HEADERS
// ============================================

/**
 * AUTHORIZATION HEADERS:
 * 
 * Headers used for authorization:
 * - Authorization: Bearer <token>
 * - X-API-Key: <api-key>
 * - X-User-Id: <user-id>
 * - X-Role: <role>
 */

// Extract authorization from headers
const getAuthFromHeaders = (req) => {
  // Token-based
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return {
      type: 'token',
      token: authHeader.substring(7)
    };
  }
  
  // API Key
  const apiKey = req.headers['x-api-key'];
  if (apiKey) {
    return {
      type: 'api-key',
      key: apiKey
    };
  }
  
  // Custom headers
  const userId = req.headers['x-user-id'];
  const role = req.headers['x-role'];
  if (userId && role) {
    return {
      type: 'header',
      userId,
      role
    };
  }
  
  return null;
};

// ============================================
// 2. RESOURCE-LEVEL AUTHORIZATION
// ============================================

/**
 * RESOURCE-LEVEL AUTHORIZATION:
 * 
 * Check if user can access specific resource.
 * 
 * Examples:
 * - Can user read this post?
 * - Can user access this file?
 * - Can user view this user's profile?
 */

// Resource-level check
const authorizeResource = async (req, res, next) => {
  const resourceId = req.params.id;
  const resource = await Resource.findById(resourceId);
  
  if (!resource) {
    return res.status(404).json({ error: 'Resource not found' });
  }
  
  // Check if user can access this resource
  if (resource.ownerId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  req.resource = resource;
  next();
};

// Usage
app.get('/api/posts/:id', authenticate, authorizeResource, (req, res) => {
  res.json({ post: req.resource });
});

// Resource with visibility levels
const authorizeResourceWithVisibility = async (req, res, next) => {
  const resource = await Resource.findById(req.params.id);
  
  // Public resources - anyone can access
  if (resource.visibility === 'public') {
    req.resource = resource;
    return next();
  }
  
  // Private resources - owner only
  if (resource.visibility === 'private') {
    if (resource.ownerId !== req.user.id) {
      return res.status(403).json({ error: 'Forbidden' });
    }
  }
  
  // Friends only
  if (resource.visibility === 'friends') {
    const isFriend = await checkFriendship(req.user.id, resource.ownerId);
    if (!isFriend && resource.ownerId !== req.user.id) {
      return res.status(403).json({ error: 'Forbidden' });
    }
  }
  
  req.resource = resource;
  next();
};

// ============================================
// 3. ACTION-LEVEL AUTHORIZATION
// ============================================

/**
 * ACTION-LEVEL AUTHORIZATION:
 * 
 * Check if user can perform specific action.
 * 
 * Examples:
 * - Can user delete posts?
 * - Can user edit comments?
 * - Can user create users?
 */

// Action-level check
const authorizeAction = (action) => {
  return async (req, res, next) => {
    // Check if user has permission for this action
    const hasPermission = await checkUserPermission(req.user.id, action);
    
    if (!hasPermission) {
      return res.status(403).json({ 
        error: 'Forbidden',
        message: `Action '${action}' not allowed`
      });
    }
    
    next();
  };
};

// Usage
app.post('/api/users', authenticate, authorizeAction('create:users'), (req, res) => {
  res.json({ message: 'User created' });
});

app.delete('/api/posts/:id', authenticate, authorizeAction('delete:posts'), (req, res) => {
  res.json({ message: 'Post deleted' });
});

// Action with resource context
const authorizeActionOnResource = (action) => {
  return async (req, res, next) => {
    const resource = await getResource(req.params.id);
    
    // Check action on this specific resource
    const allowed = await checkActionOnResource(
      req.user.id,
      action,
      resource
    );
    
    if (!allowed) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    req.resource = resource;
    next();
  };
};

// ============================================
// 4. OWNERSHIP CHECKS
// ============================================

/**
 * OWNERSHIP-BASED AUTHORIZATION:
 * 
 * User can only access their own resources.
 * Prevents horizontal privilege escalation.
 * 
 * Example:
 * - User can update only their own posts
 * - User can delete only their own comments
 */

// Ownership check
const checkOwnership = (req, res, next) => {
  const resource = req.resource;
  
  // Admin can access anything
  if (req.user.role === 'admin') {
    return next();
  }
  
  // Check ownership
  if (resource.ownerId !== req.user.id) {
    return res.status(403).json({ 
      error: 'Forbidden',
      message: 'You can only access your own resources'
    });
  }
  
  next();
};

// Complete ownership check
const requireOwnership = async (req, res, next) => {
  const resourceId = req.params.id;
  const resource = await Resource.findById(resourceId);
  
  if (!resource) {
    return res.status(404).json({ error: 'Resource not found' });
  }
  
  // Ownership check
  if (resource.ownerId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  req.resource = resource;
  next();
};

// Usage
app.put('/api/posts/:id', authenticate, requireOwnership, (req, res) => {
  // User can only update their own posts
  res.json({ message: 'Post updated' });
});

// Ownership with multiple owners
const checkMultipleOwners = async (req, res, next) => {
  const resource = await Resource.findById(req.params.id);
  
  // Check if user is one of the owners
  const isOwner = resource.owners.includes(req.user.id);
  const isAdmin = req.user.role === 'admin';
  
  if (!isOwner && !isAdmin) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  req.resource = resource;
  next();
};

// ============================================
// 5. MULTI-TENANT AUTHORIZATION
// ============================================

/**
 * MULTI-TENANT AUTHORIZATION:
 * 
 * Users can only access resources from their tenant.
 * Prevents cross-tenant data access.
 */

// Tenant isolation
const authorizeTenant = async (req, res, next) => {
  const resource = await Resource.findById(req.params.id);
  
  // Check tenant match
  if (resource.tenantId !== req.user.tenantId) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  req.resource = resource;
  next();
};

// Tenant-aware query
app.get('/api/posts', authenticate, async (req, res) => {
  // Only return posts from user's tenant
  const posts = await Post.find({ tenantId: req.user.tenantId });
  res.json({ posts });
});

// ============================================
// 6. COMPLETE API AUTHORIZATION EXAMPLE
// ============================================

/**
 * FULL API WITH ALL AUTHORIZATION TYPES
 */

// Resource + Action + Ownership
app.put('/api/posts/:id', 
  authenticate,                    // 1. Authentication
  authorizeAction('update:posts'),  // 2. Action authorization
  requireOwnership,                 // 3. Ownership check
  async (req, res) => {
    // All checks passed
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ post });
  }
);

// Role + Resource + Action
app.delete('/api/users/:id',
  authenticate,
  requireRole('admin'),            // Role check
  authorizeAction('delete:users'), // Action check
  async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  }
);

// ============================================
// SUMMARY
// ============================================

/**
 * API AUTHORIZATION SUMMARY:
 * 
 * 1. Headers: Extract auth info from headers
 * 2. Resource-level: Can access this resource?
 * 3. Action-level: Can perform this action?
 * 4. Ownership: Is user the owner?
 * 5. Multi-tenant: Same tenant check
 * 6. Combine: Use multiple checks together
 */