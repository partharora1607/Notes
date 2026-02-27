/**
 * ============================================
 * FINE-GRAINED vs COARSE-GRAINED AUTHORIZATION
 * ============================================
 * 
 * 1. Fine-Grained Authorization
 * 2. Coarse-Grained Authorization
 * 3. Comparison
 * 4. Trade-offs
 * 5. When to Use Each
 */

const express = require('express');
const app = express();

// ============================================
// 1. COARSE-GRAINED AUTHORIZATION
// ============================================

/**
 * COARSE-GRAINED DEFINITION:
 * 
 * Authorization at endpoint/route level.
 * All-or-nothing access.
 * 
 * Example:
 * - User can access /api/posts or cannot
 * - No field-level or action-level granularity
 */

// Coarse-grained: Endpoint level
const requireRole = (role) => {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
};

// All or nothing
app.get('/api/admin/users', authenticate, requireRole('admin'), (req, res) => {
  // Admin can access entire endpoint
  res.json({ users: [] });
});

// Coarse-grained: Resource type level
app.get('/api/posts', authenticate, (req, res) => {
  // User can access all posts or none
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  res.json({ posts: [] });
});

/**
 * COARSE-GRAINED CHARACTERISTICS:
 * 
 * ✅ Simple to implement
 * ✅ Fast (fewer checks)
 * ✅ Easy to understand
 * ❌ Less flexible
 * ❌ All-or-nothing
 * ❌ Can't restrict specific fields
 */

// ============================================
// 2. FINE-GRAINED AUTHORIZATION
// ============================================

/**
 * FINE-GRAINED DEFINITION:
 * 
 * Authorization at field/action level.
 * Granular control over what user can access.
 * 
 * Examples:
 * - User can read email but not SSN
 * - User can update title but not price
 * - User can delete own posts but not others'
 */

// Fine-grained: Field level
app.get('/api/users/:id', authenticate, async (req, res) => {
  const user = await User.findById(req.params.id);
  
  // Fine-grained: Return different fields based on permissions
  if (req.user.role === 'admin') {
    // Admin sees everything
    return res.json({
      id: user.id,
      email: user.email,
      ssn: user.ssn,        // Admin only
      salary: user.salary,  // Admin only
      address: user.address
    });
  } else if (req.user.id === user.id) {
    // Own profile: Most fields
    return res.json({
      id: user.id,
      email: user.email,
      address: user.address
      // No SSN, no salary
    });
  } else {
    // Other users: Limited fields
    return res.json({
      id: user.id,
      email: user.email
      // Only public info
    });
  }
});

// Fine-grained: Action level
app.put('/api/posts/:id', authenticate, async (req, res) => {
  const post = await Post.findById(req.params.id);
  const updates = req.body;
  
  // Fine-grained: Check each field
  const allowedUpdates = {};
  
  // Owner can update everything
  if (post.ownerId === req.user.id) {
    allowedUpdates = updates;
  } else if (req.user.role === 'moderator') {
    // Moderator can only update certain fields
    if (updates.status) allowedUpdates.status = updates.status;
    if (updates.tags) allowedUpdates.tags = updates.tags;
    // Cannot update title, content
  } else {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  const updated = await Post.findByIdAndUpdate(req.params.id, allowedUpdates);
  res.json({ post: updated });
});

// Fine-grained: Field-level permissions
class FieldLevelAuthorization {
  static filterFields(user, resource, fields) {
    const filtered = {};
    
    fields.forEach(field => {
      if (this.canAccessField(user, resource, field)) {
        filtered[field] = resource[field];
      }
    });
    
    return filtered;
  }
  
  static canAccessField(user, resource, field) {
    // Field-level permissions
    const fieldPermissions = {
      'email': ['admin', 'user'],  // Admin and user can see email
      'ssn': ['admin'],            // Only admin can see SSN
      'salary': ['admin'],         // Only admin can see salary
      'address': ['admin', 'user'] // Admin and user can see address
    };
    
    const allowedRoles = fieldPermissions[field] || [];
    return allowedRoles.includes(user.role) || resource.ownerId === user.id;
  }
}

// Usage
app.get('/api/users/:id', authenticate, async (req, res) => {
  const user = await User.findById(req.params.id);
  const fields = ['id', 'email', 'ssn', 'salary', 'address'];
  
  const filtered = FieldLevelAuthorization.filterFields(req.user, user, fields);
  res.json(filtered);
});

/**
 * FINE-GRAINED CHARACTERISTICS:
 * 
 * ✅ Very flexible
 * ✅ Granular control
 * ✅ Field-level security
 * ❌ Complex to implement
 * ❌ Performance overhead
 * ❌ More code
 */

// ============================================
// 3. COMPARISON
// ============================================

/**
 * FINE-GRAINED vs COARSE-GRAINED:
 * 
 * ┌──────────────────┬──────────────────┬──────────────────┐
 * │ Aspect           │ Coarse-Grained    │ Fine-Grained     │
 * ├──────────────────┼──────────────────┼──────────────────┤
 * │ Granularity      │ Endpoint/Route   │ Field/Action     │
 * │ Flexibility      │ Low              │ High             │
 * │ Complexity       │ Low              │ High             │
 * │ Performance      │ Fast             │ Slower           │
 * │ Security         │ Good             │ Better           │
 * │ Implementation   │ Easy            │ Complex          │
 * │ Use Case         │ Simple apps      │ Complex apps     │
 * └──────────────────┴──────────────────┴──────────────────┘
 */

// ============================================
// 4. TRADE-OFFS
// ============================================

/**
 * TRADE-OFFS:
 * 
 * Performance vs Flexibility:
 * - Coarse: Fast but less flexible
 * - Fine: Flexible but slower
 * 
 * Complexity vs Security:
 * - Coarse: Simple but less secure
 * - Fine: Complex but more secure
 * 
 * Development Time:
 * - Coarse: Quick to implement
 * - Fine: Takes more time
 */

// ============================================
// 5. HYBRID APPROACH
// ============================================

/**
 * COMBINE BOTH APPROACHES:
 * 
 * Use coarse-grained for:
 * - Route-level checks
 * - Quick filtering
 * 
 * Use fine-grained for:
 * - Sensitive fields
 * - Critical operations
 * - Complex business rules
 */

// Hybrid: Coarse at route, fine at field
app.get('/api/users/:id', 
  authenticate,
  requireRole('user'),  // Coarse: Must be user
  async (req, res) => {
    const user = await User.findById(req.params.id);
    
    // Fine-grained: Filter fields
    const response = {
      id: user.id,
      email: user.email
    };
    
    if (req.user.role === 'admin') {
      response.ssn = user.ssn;      // Fine-grained: Admin only
      response.salary = user.salary; // Fine-grained: Admin only
    }
    
    res.json(response);
  }
);

// ============================================
// 6. WHEN TO USE EACH
// ============================================

/**
 * WHEN TO USE COARSE-GRAINED:
 * 
 * ✅ Simple applications
 * ✅ Performance critical
 * ✅ Limited security requirements
 * ✅ Quick development needed
 * ✅ Clear role boundaries
 * 
 * WHEN TO USE FINE-GRAINED:
 * 
 * ✅ Complex applications
 * ✅ High security requirements
 * ✅ Field-level restrictions needed
 * ✅ Complex business rules
 * ✅ Compliance requirements
 */

// ============================================
// SUMMARY
// ============================================

/**
 * FINE-GRAINED vs COARSE-GRAINED SUMMARY:
 * 
 * 1. Coarse: Endpoint/route level (simple, fast)
 * 2. Fine: Field/action level (complex, flexible)
 * 3. Trade-off: Performance vs Flexibility
 * 4. Hybrid: Combine both approaches
 * 5. Choose based on requirements
 */