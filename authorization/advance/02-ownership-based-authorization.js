/**
 * ============================================
 * OWNERSHIP-BASED AUTHORIZATION
 * ============================================
 * 
 * 1. Resource Ownership Checks
 * 2. Multi-tenant Authorization
 * 3. Preventing Horizontal Privilege Escalation
 * 4. Ownership Patterns
 * 5. Complex Ownership Scenarios
 */

const express = require('express');
const app = express();

// ============================================
// 1. RESOURCE OWNERSHIP CHECKS
// ============================================

/**
 * OWNERSHIP-BASED AUTHORIZATION:
 * 
 * User can only access resources they own.
 * Prevents horizontal privilege escalation.
 * 
 * Key Principle:
 * user.id === resource.ownerId
 */

// Basic ownership check
const checkOwnership = async (req, res, next) => {
  const resource = await Resource.findById(req.params.id);
  
  if (!resource) {
    return res.status(404).json({ error: 'Resource not found' });
  }
  
  // Ownership check
  if (resource.ownerId !== req.user.id) {
    return res.status(403).json({ 
      error: 'Forbidden',
      message: 'You can only access your own resources'
    });
  }
  
  req.resource = resource;
  next();
};

// Usage
app.get('/api/posts/:id', authenticate, checkOwnership, (req, res) => {
  res.json({ post: req.resource });
});

app.put('/api/posts/:id', authenticate, checkOwnership, (req, res) => {
  res.json({ message: 'Post updated' });
});

app.delete('/api/posts/:id', authenticate, checkOwnership, (req, res) => {
  res.json({ message: 'Post deleted' });
});

// ============================================
// 2. MULTI-TENANT AUTHORIZATION
// ============================================

/**
 * MULTI-TENANT AUTHORIZATION:
 * 
 * Users can only access resources from their tenant.
 * Prevents cross-tenant data access.
 * 
 * Key Principle:
 * user.tenantId === resource.tenantId
 */

// Tenant isolation
const checkTenantOwnership = async (req, res, next) => {
  const resource = await Resource.findById(req.params.id);
  
  if (!resource) {
    return res.status(404).json({ error: 'Resource not found' });
  }
  
  // Tenant check
  if (resource.tenantId !== req.user.tenantId) {
    return res.status(403).json({ 
      error: 'Forbidden',
      message: 'Cannot access resources from other tenants'
    });
  }
  
  // Ownership check (within tenant)
  if (resource.ownerId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  req.resource = resource;
  next();
};

// Tenant-aware queries
app.get('/api/posts', authenticate, async (req, res) => {
  // Only return posts from user's tenant
  const posts = await Post.find({ 
    tenantId: req.user.tenantId 
  });
  res.json({ posts });
});

// Tenant + Ownership
app.get('/api/posts/:id', authenticate, checkTenantOwnership, (req, res) => {
  res.json({ post: req.resource });
});

// ============================================
// 3. PREVENTING HORIZONTAL PRIVILEGE ESCALATION
// ============================================

/**
 * HORIZONTAL PRIVILEGE ESCALATION:
 * 
 * User accesses resources belonging to other users
 * at the same privilege level.
 * 
 * Prevention:
 * - Always check ownership
 * - Never trust client-provided IDs
 * - Validate resource ownership
 */

// ❌ Vulnerable: No ownership check
app.get('/api/posts/:id', authenticate, async (req, res) => {
  // Anyone can access any post!
  const post = await Post.findById(req.params.id);
  res.json({ post });
});

// ✅ Secure: Ownership check
app.get('/api/posts/:id', authenticate, async (req, res) => {
  const post = await Post.findById(req.params.id);
  
  // Ownership check
  if (post.ownerId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  res.json({ post });
});

// ❌ Vulnerable: Trusting client ID
app.put('/api/posts/:id', authenticate, async (req, res) => {
  // Client can change ownerId!
  const post = await Post.findByIdAndUpdate(req.params.id, {
    ...req.body,
    ownerId: req.body.ownerId  // ❌ Dangerous!
  });
  res.json({ post });
});

// ✅ Secure: Ignore client-provided ownerId
app.put('/api/posts/:id', authenticate, checkOwnership, async (req, res) => {
  const { ownerId, ...updates } = req.body;  // Remove ownerId
  
  const post = await Post.findByIdAndUpdate(
    req.params.id,
    updates,  // ownerId not included
    { new: true }
  );
  res.json({ post });
});

// ============================================
// 4. OWNERSHIP PATTERNS
// ============================================

/**
 * COMMON OWNERSHIP PATTERNS:
 * 
 * 1. Direct Ownership
 *    - resource.ownerId === user.id
 * 
 * 2. Indirect Ownership
 *    - resource.parent.ownerId === user.id
 * 
 * 3. Shared Ownership
 *    - resource.owners.includes(user.id)
 * 
 * 4. Delegated Ownership
 *    - resource.delegatedTo.includes(user.id)
 */

// Direct Ownership
const checkDirectOwnership = async (req, res, next) => {
  const resource = await Resource.findById(req.params.id);
  
  if (resource.ownerId !== req.user.id) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  req.resource = resource;
  next();
};

// Indirect Ownership (Parent resource)
const checkIndirectOwnership = async (req, res, next) => {
  const resource = await Resource.findById(req.params.id);
  const parent = await Resource.findById(resource.parentId);
  
  // User owns parent resource
  if (parent.ownerId !== req.user.id) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  req.resource = resource;
  next();
};

// Shared Ownership
const checkSharedOwnership = async (req, res, next) => {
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

// Delegated Ownership
const checkDelegatedOwnership = async (req, res, next) => {
  const resource = await Resource.findById(req.params.id);
  
  // Check direct ownership
  if (resource.ownerId === req.user.id) {
    req.resource = resource;
    return next();
  }
  
  // Check delegated access
  const isDelegated = resource.delegatedTo?.some(
    delegation => delegation.userId === req.user.id && 
                  delegation.active === true
  );
  
  if (!isDelegated && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  req.resource = resource;
  next();
};

// ============================================
// 5. COMPLEX OWNERSHIP SCENARIOS
// ============================================

/**
 * COMPLEX SCENARIOS:
 * 
 * 1. Hierarchical Ownership
 *    - User owns organization, can access org resources
 * 
 * 2. Team Ownership
 *    - User is team member, can access team resources
 * 
 * 3. Project Ownership
 *    - User is project member, can access project resources
 */

// Hierarchical Ownership
const checkHierarchicalOwnership = async (req, res, next) => {
  const resource = await Resource.findById(req.params.id);
  
  // Direct ownership
  if (resource.ownerId === req.user.id) {
    req.resource = resource;
    return next();
  }
  
  // Check organization ownership
  if (resource.organizationId) {
    const org = await Organization.findById(resource.organizationId);
    if (org.ownerId === req.user.id) {
      req.resource = resource;
      return next();
    }
  }
  
  // Check department ownership
  if (resource.departmentId) {
    const dept = await Department.findById(resource.departmentId);
    if (dept.managerId === req.user.id) {
      req.resource = resource;
      return next();
    }
  }
  
  return res.status(403).json({ error: 'Forbidden' });
};

// Team Ownership
const checkTeamOwnership = async (req, res, next) => {
  const resource = await Resource.findById(req.params.id);
  
  // Direct ownership
  if (resource.ownerId === req.user.id) {
    req.resource = resource;
    return next();
  }
  
  // Check team membership
  if (resource.teamId) {
    const team = await Team.findById(resource.teamId);
    const isMember = team.members.includes(req.user.id);
    
    if (isMember) {
      req.resource = resource;
      return next();
    }
  }
  
  return res.status(403).json({ error: 'Forbidden' });
};

// Project Ownership
const checkProjectOwnership = async (req, res, next) => {
  const resource = await Resource.findById(req.params.id);
  
  // Direct ownership
  if (resource.ownerId === req.user.id) {
    req.resource = resource;
    return next();
  }
  
  // Check project membership
  if (resource.projectId) {
    const project = await Project.findById(resource.projectId);
    const isMember = project.members.some(
      member => member.userId === req.user.id && member.active
    );
    
    if (isMember) {
      req.resource = resource;
      return next();
    }
  }
  
  return res.status(403).json({ error: 'Forbidden' });
};

// ============================================
// 6. OWNERSHIP MIDDLEWARE FACTORY
// ============================================

/**
 * REUSABLE OWNERSHIP MIDDLEWARE
 */

class OwnershipMiddlewareFactory {
  // Direct ownership
  static direct(resourceModel) {
    return async (req, res, next) => {
      const resource = await resourceModel.findById(req.params.id);
      
      if (!resource) {
        return res.status(404).json({ error: 'Resource not found' });
      }
      
      if (resource.ownerId !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Forbidden' });
      }
      
      req.resource = resource;
      next();
    };
  }
  
  // Tenant + Ownership
  static tenantOwnership(resourceModel) {
    return async (req, res, next) => {
      const resource = await resourceModel.findById(req.params.id);
      
      if (!resource) {
        return res.status(404).json({ error: 'Resource not found' });
      }
      
      // Tenant check
      if (resource.tenantId !== req.user.tenantId) {
        return res.status(403).json({ error: 'Forbidden' });
      }
      
      // Ownership check
      if (resource.ownerId !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Forbidden' });
      }
      
      req.resource = resource;
      next();
    };
  }
  
  // Shared ownership
  static shared(resourceModel) {
    return async (req, res, next) => {
      const resource = await resourceModel.findById(req.params.id);
      
      if (!resource) {
        return res.status(404).json({ error: 'Resource not found' });
      }
      
      const isOwner = resource.owners?.includes(req.user.id);
      const isAdmin = req.user.role === 'admin';
      
      if (!isOwner && !isAdmin) {
        return res.status(403).json({ error: 'Forbidden' });
      }
      
      req.resource = resource;
      next();
    };
  }
}

// Usage
app.get('/api/posts/:id',
  authenticate,
  OwnershipMiddlewareFactory.direct(Post),
  (req, res) => {
    res.json({ post: req.resource });
  }
);

// ============================================
// SUMMARY
// ============================================

/**
 * OWNERSHIP-BASED AUTHORIZATION SUMMARY:
 * 
 * 1. Basic: user.id === resource.ownerId
 * 2. Multi-tenant: tenantId check + ownership
 * 3. Prevention: Always check ownership
 * 4. Patterns: Direct, indirect, shared, delegated
 * 5. Complex: Hierarchical, team, project ownership
 * 6. Factory: Reusable ownership middleware
 */