/**
 * ============================================
 * AUTHORIZATION INTERVIEW SCENARIOS
 * ============================================
 * 
 * Common interview questions and answers:
 * 
 * 1. How do you restrict users from accessing others' data?
 * 2. How would you design role-based access?
 * 3. How do you prevent IDOR attacks?
 * 4. Where should authorization checks be placed?
 * 5. How does authorization scale?
 */

const express = require('express');
const app = express();

// ============================================
// 1. HOW DO YOU RESTRICT USERS FROM ACCESSING OTHERS' DATA?
// ============================================

/**
 * ANSWER:
 * 
 * 1. Ownership checks
 * 2. Resource-level authorization
 * 3. Multi-tenant isolation
 * 4. Server-side validation
 */

// Solution: Ownership Check
const restrictUserDataAccess = async (req, res, next) => {
  const resource = await Resource.findById(req.params.id);
  
  // Ownership check
  if (resource.ownerId !== req.user.id) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  req.resource = resource;
  next();
};

// Solution: Multi-tenant Isolation
const restrictTenantDataAccess = async (req, res, next) => {
  const resource = await Resource.findById(req.params.id);
  
  // Tenant check
  if (resource.tenantId !== req.user.tenantId) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  req.resource = resource;
  next();
};

// Solution: Query Filtering
app.get('/api/posts', authenticate, async (req, res) => {
  // Only return user's own posts
  const posts = await Post.find({ ownerId: req.user.id });
  res.json({ posts });
});

// Complete Solution
app.get('/api/posts/:id', 
  authenticate,
  restrictUserDataAccess,  // Ownership check
  (req, res) => {
    res.json({ post: req.resource });
  }
);

// ============================================
// 2. HOW WOULD YOU DESIGN ROLE-BASED ACCESS?
// ============================================

/**
 * ANSWER:
 * 
 * 1. Define roles and permissions
 * 2. Map roles to permissions
 * 3. Assign roles to users
 * 4. Check permissions in middleware
 */

// Step 1: Define Roles and Permissions
const roles = {
  admin: {
    permissions: ['*'],  // All permissions
    description: 'Full system access'
  },
  moderator: {
    permissions: [
      'read:posts',
      'write:posts',
      'delete:posts',
      'read:users'
    ],
    description: 'Content moderation'
  },
  user: {
    permissions: [
      'read:own:posts',
      'write:own:posts',
      'delete:own:posts'
    ],
    description: 'Basic user access'
  }
};

// Step 2: Role-based Middleware
const requireRole = (role) => {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
};

// Step 3: Permission-based Middleware
const requirePermission = (permission) => {
  return (req, res, next) => {
    const userRole = roles[req.user.role];
    
    if (!userRole) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    const hasPermission = 
      userRole.permissions.includes('*') ||
      userRole.permissions.includes(permission);
    
    if (!hasPermission) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    next();
  };
};

// Step 4: Usage
app.delete('/api/posts/:id',
  authenticate,
  requirePermission('delete:posts'),
  (req, res) => {
    res.json({ message: 'Post deleted' });
  }
);

// Database Schema
const userSchema = {
  email: String,
  role: { type: String, enum: ['admin', 'moderator', 'user'] },
  permissions: [{ type: String }]  // Can override role permissions
};

// ============================================
// 3. HOW DO YOU PREVENT IDOR ATTACKS?
// ============================================

/**
 * ANSWER:
 * 
 * 1. Always check ownership
 * 2. Use UUIDs instead of sequential IDs
 * 3. Validate resource access
 * 4. Never trust client-provided IDs
 */

// Solution 1: Ownership Check
const preventIDOR = async (req, res, next) => {
  const resourceId = req.params.id;
  const resource = await Resource.findById(resourceId);
  
  if (!resource) {
    return res.status(404).json({ error: 'Resource not found' });
  }
  
  // Always check ownership
  if (resource.ownerId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  req.resource = resource;
  next();
};

// Solution 2: Use UUIDs
const resourceSchema = {
  _id: { type: String, default: () => uuidv4() },  // UUID instead of sequential
  ownerId: String,
  // ...
};

// Solution 3: Resource Access Token
const generateResourceAccessToken = (userId, resourceId) => {
  return jwt.sign(
    { userId, resourceId },
    process.env.RESOURCE_SECRET,
    { expiresIn: '1h' }
  );
};

// Client must provide valid token for resource
app.get('/api/posts/:id', authenticate, async (req, res) => {
  const token = req.headers['x-resource-token'];
  
  if (!token) {
    return res.status(403).json({ error: 'Resource token required' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.RESOURCE_SECRET);
    
    // Verify token matches resource and user
    if (decoded.resourceId !== req.params.id || 
        decoded.userId !== req.user.id) {
      return res.status(403).json({ error: 'Invalid resource token' });
    }
    
    const post = await Post.findById(req.params.id);
    res.json({ post });
  } catch (error) {
    return res.status(403).json({ error: 'Invalid token' });
  }
});

// Solution 4: Indirect Resource Access
app.get('/api/posts/:id', authenticate, async (req, res) => {
  // Don't access post directly by ID
  // Instead, find post through user's posts
  const post = await Post.findOne({
    _id: req.params.id,
    ownerId: req.user.id  // Query includes ownership
  });
  
  if (!post) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  res.json({ post });
});

// ============================================
// 4. WHERE SHOULD AUTHORIZATION CHECKS BE PLACED?
// ============================================

/**
 * ANSWER:
 * 
 * 1. Middleware (Recommended)
 * 2. Service Layer
 * 3. Database Level
 * 4. Multiple Layers (Defense in Depth)
 */

// Option 1: Middleware (Recommended)
const authorizeMiddleware = (permission) => {
  return async (req, res, next) => {
    const allowed = await checkPermission(req.user.id, permission);
    
    if (!allowed) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    next();
  };
};

app.delete('/api/posts/:id',
  authenticate,
  authorizeMiddleware('delete:posts'),  // Middleware
  (req, res) => {
    res.json({ message: 'Deleted' });
  }
);

// Option 2: Service Layer
class PostService {
  static async deletePost(postId, userId, userRole) {
    // Authorization in service layer
    const post = await Post.findById(postId);
    
    if (post.ownerId !== userId && userRole !== 'admin') {
      throw new Error('Forbidden');
    }
    
    await Post.findByIdAndDelete(postId);
  }
}

app.delete('/api/posts/:id', authenticate, async (req, res) => {
  try {
    await PostService.deletePost(
      req.params.id,
      req.user.id,
      req.user.role
    );
    res.json({ message: 'Deleted' });
  } catch (error) {
    res.status(403).json({ error: error.message });
  }
});

// Option 3: Database Level (Row-Level Security)
// PostgreSQL example
const query = `
  SELECT * FROM posts
  WHERE id = $1
  AND (owner_id = $2 OR $3 = 'admin')
`;

// Option 4: Multiple Layers (Defense in Depth)
app.delete('/api/posts/:id',
  authenticate,
  authorizeMiddleware('delete:posts'),  // Layer 1: Middleware
  async (req, res) => {
    // Layer 2: Service layer
    await PostService.deletePost(
      req.params.id,
      req.user.id,
      req.user.role
    );
    res.json({ message: 'Deleted' });
  }
);

// ============================================
// 5. HOW DOES AUTHORIZATION SCALE?
// ============================================

/**
 * ANSWER:
 * 
 * 1. Caching permissions
 * 2. Centralized authorization service
 * 3. Database indexing
 * 4. Lazy loading
 * 5. Policy-based approach
 */

// Solution 1: Cache Permissions
const permissionCache = new Map();

const getCachedPermissions = async (userId) => {
  if (permissionCache.has(userId)) {
    return permissionCache.get(userId);
  }
  
  const permissions = await fetchPermissions(userId);
  permissionCache.set(userId, permissions);
  
  // Cache for 5 minutes
  setTimeout(() => {
    permissionCache.delete(userId);
  }, 5 * 60 * 1000);
  
  return permissions;
};

// Solution 2: Centralized Authorization Service
class AuthorizationService {
  constructor() {
    this.cache = new Map();
  }
  
  async canAccess(userId, resource, action) {
    const cacheKey = `${userId}:${resource}:${action}`;
    
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }
    
    // Check with authorization service
    const allowed = await this.checkWithAuthService(userId, resource, action);
    
    this.cache.set(cacheKey, allowed);
    return allowed;
  }
  
  async checkWithAuthService(userId, resource, action) {
    // Call centralized service
    const response = await fetch('http://auth-service/check', {
      method: 'POST',
      body: JSON.stringify({ userId, resource, action })
    });
    
    return await response.json();
  }
}

// Solution 3: Database Indexing
// Index on ownerId for fast ownership checks
const postSchema = {
  ownerId: { type: String, index: true },  // Indexed
  tenantId: { type: String, index: true }, // Indexed
  // ...
};

// Solution 4: Lazy Loading
const authorizeLazy = async (req, res, next) => {
  // Don't load full resource, just check ownership
  const ownership = await Post.findOne(
    { _id: req.params.id },
    { ownerId: 1 }  // Only fetch ownerId
  );
  
  if (ownership.ownerId !== req.user.id) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  next();
};

// Solution 5: Policy-Based (Scalable)
class PolicyEngine {
  constructor() {
    this.policies = [];
    this.cache = new Map();
  }
  
  async evaluate(user, resource, action) {
    const cacheKey = this.getCacheKey(user, resource, action);
    
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }
  
    // Evaluate policies
    for (const policy of this.policies) {
      if (await policy.matches(user, resource, action)) {
        const result = { allowed: policy.effect === 'allow' };
        this.cache.set(cacheKey, result);
        return result;
      }
    }
    
    const result = { allowed: false };
    this.cache.set(cacheKey, result);
    return result;
  }
  
  getCacheKey(user, resource, action) {
    return `${user.id}:${resource.id}:${action}`;
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * INTERVIEW SCENARIOS SUMMARY:
 * 
 * 1. Restrict Access: Ownership checks, tenant isolation, query filtering
 * 2. RBAC Design: Roles → Permissions → Users → Middleware
 * 3. Prevent IDOR: Ownership checks, UUIDs, resource tokens, indirect access
 * 4. Check Placement: Middleware (recommended), service layer, database, multiple layers
 * 5. Scaling: Caching, centralized service, indexing, lazy loading, policies
 */