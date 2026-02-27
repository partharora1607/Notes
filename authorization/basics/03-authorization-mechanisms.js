/**
 * ============================================
 * AUTHORIZATION MECHANISMS
 * ============================================
 * 
 * 1. Token-Based Authorization
 * 2. Scope-Based Authorization
 * 3. Policy-Based Authorization
 */

const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();

// ============================================
// 1. TOKEN-BASED AUTHORIZATION
// ============================================

/**
 * TOKEN-BASED AUTHORIZATION:
 * 
 * Access token carries permissions/claims.
 * Authorization decisions made from token content.
 * 
 * How it works:
 * 1. Token contains user info + permissions
 * 2. Server extracts permissions from token
 * 3. Server checks permissions for requested action
 * 4. Grant or deny access
 */

// JWT with Permissions
const generateTokenWithPermissions = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
      permissions: user.permissions  // Permissions in token
    },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
};

// Token-based Authorization
const authorizeFromToken = (requiredPermission) => {
  return (req, res, next) => {
    const token = req.headers.authorization?.substring(7);
    
    if (!token) {
      return res.status(401).json({ error: 'No token' });
    }
    
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Check permissions from token
      if (!decoded.permissions || !decoded.permissions.includes(requiredPermission)) {
        return res.status(403).json({ error: 'Forbidden' });
      }
      
      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({ error: 'Invalid token' });
    }
  };
};

// Usage
app.delete('/api/posts/:id', 
  authorizeFromToken('delete:posts'),
  (req, res) => {
    res.json({ message: 'Post deleted' });
  }
);

// ============================================
// 2. SCOPE-BASED AUTHORIZATION
// ============================================

/**
 * SCOPE-BASED AUTHORIZATION:
 * 
 * Scopes define allowed actions.
 * Token contains scopes.
 * Server checks if scope allows requested action.
 * 
 * Common Scopes:
 * - read:users
 * - write:users
 * - delete:users
 * - read:posts
 * - write:posts
 * - admin
 */

// Scope Definitions
const SCOPES = {
  'read:users': ['GET /api/users', 'GET /api/users/:id'],
  'write:users': ['POST /api/users', 'PUT /api/users/:id'],
  'delete:users': ['DELETE /api/users/:id'],
  'read:posts': ['GET /api/posts', 'GET /api/posts/:id'],
  'write:posts': ['POST /api/posts', 'PUT /api/posts/:id'],
  'delete:posts': ['DELETE /api/posts/:id'],
  'admin': ['*']  // All actions
};

// Generate Token with Scopes
const generateTokenWithScopes = (user, requestedScopes) => {
  // Validate requested scopes
  const validScopes = requestedScopes.filter(scope => 
    user.permissions.includes(scope)
  );
  
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      scopes: validScopes  // Scopes in token
    },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
};

// Scope-based Authorization Middleware
const requireScope = (requiredScope) => {
  return (req, res, next) => {
    const token = req.headers.authorization?.substring(7);
    
    if (!token) {
      return res.status(401).json({ error: 'No token' });
    }
    
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const userScopes = decoded.scopes || [];
      
      // Check if user has required scope
      if (!userScopes.includes(requiredScope) && !userScopes.includes('admin')) {
        return res.status(403).json({ 
          error: 'Forbidden',
          message: `Required scope: ${requiredScope}`
        });
      }
      
      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({ error: 'Invalid token' });
    }
  };
};

// Usage
app.get('/api/users', requireScope('read:users'), (req, res) => {
  res.json({ users: [] });
});

app.post('/api/users', requireScope('write:users'), (req, res) => {
  res.json({ message: 'User created' });
});

app.delete('/api/users/:id', requireScope('delete:users'), (req, res) => {
  res.json({ message: 'User deleted' });
});

// OAuth-style Scope Request
app.get('/auth/authorize', (req, res) => {
  const { client_id, redirect_uri, scope, response_type } = req.query;
  
  // Parse scopes
  const requestedScopes = scope.split(' ');
  
  // Show consent screen (user grants scopes)
  // After consent, generate token with granted scopes
  const token = generateTokenWithScopes(req.user, requestedScopes);
  
  res.redirect(`${redirect_uri}?token=${token}`);
});

// ============================================
// 3. POLICY-BASED AUTHORIZATION
// ============================================

/**
 * POLICY-BASED AUTHORIZATION:
 * 
 * Central policy engine makes authorization decisions.
 * Policies are separate from code.
 * Decouples authorization logic.
 * 
 * Benefits:
 * - Centralized policies
 * - Easy to update
 * - Reusable across services
 * - Audit-friendly
 */

// Policy Definition
const policies = [
  {
    name: 'AdminFullAccess',
    effect: 'allow',
    conditions: {
      user: { role: 'admin' }
    },
    actions: ['*'],
    resources: ['*']
  },
  {
    name: 'UserOwnResources',
    effect: 'allow',
    conditions: {
      user: { role: 'user' },
      resource: { owner: '${user.id}' }
    },
    actions: ['read', 'write', 'delete'],
    resources: ['posts', 'comments']
  },
  {
    name: 'PublicRead',
    effect: 'allow',
    conditions: {
      resource: { public: true }
    },
    actions: ['read'],
    resources: ['posts']
  },
  {
    name: 'DepartmentAccess',
    effect: 'allow',
    conditions: {
      user: { department: '${resource.department}' }
    },
    actions: ['read'],
    resources: ['documents']
  }
];

// Policy Engine
class PolicyEngine {
  static evaluate(user, resource, action) {
    for (const policy of policies) {
      if (this.matchesPolicy(policy, user, resource, action)) {
        return {
          allowed: policy.effect === 'allow',
          policy: policy.name
        };
      }
    }
    
    // Deny by default
    return { allowed: false, policy: 'DefaultDeny' };
  }
  
  static matchesPolicy(policy, user, resource, action) {
    // Check actions
    if (!policy.actions.includes('*') && !policy.actions.includes(action)) {
      return false;
    }
    
    // Check resources
    if (!policy.resources.includes('*') && !policy.resources.includes(resource.type)) {
      return false;
    }
    
    // Check conditions
    return this.evaluateConditions(policy.conditions, user, resource);
  }
  
  static evaluateConditions(conditions, user, resource) {
    // User conditions
    if (conditions.user) {
      if (conditions.user.role && user.role !== conditions.user.role) {
        return false;
      }
    }
    
    // Resource conditions
    if (conditions.resource) {
      if (conditions.resource.owner === '${user.id}') {
        if (resource.ownerId !== user.id) {
          return false;
        }
      }
      
      if (conditions.resource.public !== undefined) {
        if (resource.public !== conditions.resource.public) {
          return false;
        }
      }
      
      if (conditions.resource.department) {
        if (resource.department !== user.department) {
          return false;
        }
      }
    }
    
    return true;
  }
}

// Policy-based Authorization Middleware
const authorizeWithPolicy = async (req, res, next) => {
  const resource = await getResource(req.params.id);
  const action = getAction(req.method);
  
  const decision = PolicyEngine.evaluate(req.user, resource, action);
  
  if (!decision.allowed) {
    return res.status(403).json({
      error: 'Forbidden',
      policy: decision.policy
    });
  }
  
  next();
};

// Usage
app.get('/api/posts/:id', authenticate, authorizeWithPolicy, (req, res) => {
  res.json({ post: req.post });
});

// ============================================
// 4. COMPARISON
// ============================================

/**
 * MECHANISM COMPARISON:
 * 
 * ┌──────────────┬──────────┬──────────┬──────────┐
 * │ Mechanism    │Flexibility│Complexity│Use Case  │
 * ├──────────────┼──────────┼──────────┼──────────┤
 * │ Token-based │ Medium   │  Low     │ APIs     │
 * │ Scope-based │  High    │  Medium  │ OAuth    │
 * │ Policy-based│ Very High│  High    │ Enterprise│
 * └──────────────┴──────────┴──────────┴──────────┘
 */

// ============================================
// SUMMARY
// ============================================

/**
 * AUTHORIZATION MECHANISMS SUMMARY:
 * 
 * 1. Token-based: Permissions in token
 * 2. Scope-based: Scopes define actions (OAuth style)
 * 3. Policy-based: Central policy engine (most flexible)
 */