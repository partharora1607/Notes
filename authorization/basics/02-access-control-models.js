/**
 * ============================================
 * ACCESS CONTROL MODELS
 * ============================================
 * 
 * 1. Role-Based Access Control (RBAC)
 * 2. Attribute-Based Access Control (ABAC)
 * 3. Permission-Based Access Control
 * 4. Discretionary Access Control (DAC)
 * 5. Mandatory Access Control (MAC)
 */

const express = require('express');
const app = express();

// ============================================
// 1. ROLE-BASED ACCESS CONTROL (RBAC)
// ============================================

/**
 * RBAC DEFINITION:
 * 
 * Access control based on user roles.
 * Users are assigned roles, roles have permissions.
 * 
 * Structure:
 * User → Role → Permissions → Resources
 * 
 * Example:
 * - Admin role: Can do everything
 * - User role: Can only access own data
 * - Moderator role: Can moderate content
 */

/**
 * RBAC DIAGRAM:
 * 
 * ┌─────────┐
 * │  User   │
 * └────┬────┘
 *      │ assigned to
 *      ▼
 * ┌─────────┐
 * │  Role   │ (admin, user, moderator)
 * └────┬────┘
 *      │ has
 *      ▼
 * ┌─────────┐
 * │Permission│ (read:users, write:posts)
 * └────┬────┘
 *      │ grants access to
 *      ▼
 * ┌─────────┐
 * │Resource │ (users, posts, comments)
 * └─────────┘
 */

// RBAC Implementation

// Role Model
const roleSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  permissions: [{ type: String }]
});

const Role = mongoose.model('Role', roleSchema);

// User Model with Role
const userSchema = new mongoose.Schema({
  email: String,
  role: { type: String, enum: ['admin', 'user', 'moderator'], default: 'user' }
});

const User = mongoose.model('User', userSchema);

// Define Roles and Permissions
const roles = {
  admin: ['read:users', 'write:users', 'delete:users', 'read:posts', 'write:posts', 'delete:posts'],
  moderator: ['read:users', 'read:posts', 'write:posts', 'delete:posts'],
  user: ['read:own:posts', 'write:own:posts', 'delete:own:posts']
};

// RBAC Middleware
const requireRole = (role) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    if (req.user.role !== role) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    next();
  };
};

// RBAC with Permission Check
const requirePermission = (permission) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    const userRole = req.user.role;
    const rolePermissions = roles[userRole] || [];
    
    if (!rolePermissions.includes(permission)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    next();
  };
};

// Usage
app.delete('/api/users/:id', 
  authenticate, 
  requireRole('admin'),  // Only admin role
  (req, res) => {
    res.json({ message: 'User deleted' });
  }
);

app.delete('/api/posts/:id',
  authenticate,
  requirePermission('delete:posts'),  // Check permission
  (req, res) => {
    res.json({ message: 'Post deleted' });
  }
);

/**
 * RBAC PROS:
 * ✅ Simple to understand
 * ✅ Easy to implement
 * ✅ Scalable
 * ✅ Centralized management
 * ✅ Common pattern
 * 
 * RBAC CONS:
 * ❌ Less flexible
 * ❌ Role explosion (many roles)
 * ❌ Can't handle complex rules
 * ❌ Not context-aware
 */

// ============================================
// 2. ATTRIBUTE-BASED ACCESS CONTROL (ABAC)
// ============================================

/**
 * ABAC DEFINITION:
 * 
 * Access control based on attributes of:
 * - User (role, department, clearance)
 * - Resource (type, owner, classification)
 * - Environment (time, location, IP)
 * - Action (read, write, delete)
 * 
 * More flexible than RBAC
 * Policy-based decisions
 */

/**
 * ABAC DIAGRAM:
 * 
 * ┌─────────────┐
 * │   Request   │
 * └──────┬──────┘
 *        │
 *        ▼
 * ┌─────────────────┐
 * │ Policy Engine   │
 * └──────┬──────────┘
 *        │ Evaluates
 *        ▼
 * ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
 * │User Attr    │  │Resource Attr│  │Environment  │
 * │- role       │  │- type       │  │- time       │
 * │- dept       │  │- owner      │  │- location   │
 * │- clearance │  │- class      │  │- IP         │
 * └─────────────┘  └─────────────┘  └─────────────┘
 *        │                │                │
 *        └────────┬───────┴────────────────┘
 *                 ▼
 *          ┌─────────────┐
 *          │  Decision   │ (Allow/Deny)
 *          └─────────────┘
 */

// ABAC Implementation

// Policy Engine
class PolicyEngine {
  static evaluate(user, resource, action, environment = {}) {
    // User attributes
    const userAttrs = {
      role: user.role,
      department: user.department,
      clearance: user.clearance,
      id: user.id
    };
    
    // Resource attributes
    const resourceAttrs = {
      type: resource.type,
      owner: resource.ownerId,
      classification: resource.classification,
      department: resource.department
    };
    
    // Environment attributes
    const envAttrs = {
      time: new Date(),
      location: environment.location,
      ip: environment.ip
    };
    
    // Policy evaluation
    return this.checkPolicies(userAttrs, resourceAttrs, action, envAttrs);
  }
  
  static checkPolicies(userAttrs, resourceAttrs, action, envAttrs) {
    // Policy 1: User can access own resources
    if (userAttrs.id === resourceAttrs.owner) {
      return { allowed: true, reason: 'Owner access' };
    }
    
    // Policy 2: Same department access
    if (userAttrs.department === resourceAttrs.department && action === 'read') {
      return { allowed: true, reason: 'Same department' };
    }
    
    // Policy 3: Admin can do anything
    if (userAttrs.role === 'admin') {
      return { allowed: true, reason: 'Admin access' };
    }
    
    // Policy 4: Time-based access (9 AM - 5 PM)
    const hour = envAttrs.time.getHours();
    if (hour < 9 || hour > 17) {
      return { allowed: false, reason: 'Outside business hours' };
    }
    
    // Policy 5: Classification check
    if (resourceAttrs.classification === 'confidential' && userAttrs.clearance < 3) {
      return { allowed: false, reason: 'Insufficient clearance' };
    }
    
    return { allowed: false, reason: 'No matching policy' };
  }
}

// ABAC Middleware
const authorizeABAC = async (req, res, next) => {
  const resource = await getResource(req.params.id);
  const action = getAction(req.method);
  
  const decision = PolicyEngine.evaluate(
    req.user,
    resource,
    action,
    { location: req.ip, time: new Date() }
  );
  
  if (!decision.allowed) {
    return res.status(403).json({ 
      error: 'Forbidden',
      reason: decision.reason
    });
  }
  
  next();
};

// Usage
app.get('/api/documents/:id', authenticate, authorizeABAC, (req, res) => {
  res.json({ document: req.document });
});

/**
 * ABAC PROS:
 * ✅ Very flexible
 * ✅ Context-aware
 * ✅ Fine-grained control
 * ✅ Complex policies
 * ✅ Dynamic decisions
 * 
 * ABAC CONS:
 * ❌ Complex to implement
 * ❌ Performance overhead
 * ❌ Harder to understand
 * ❌ Policy management
 */

// ============================================
// 3. PERMISSION-BASED ACCESS CONTROL
// ============================================

/**
 * PERMISSION-BASED DEFINITION:
 * 
 * Direct assignment of permissions to users.
 * No roles - just permissions.
 * 
 * Structure:
 * User → Permissions → Resources
 * 
 * Fine-grained but can scale poorly
 */

// Permission Model
const permissionSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  resource: String,
  action: String
});

const Permission = mongoose.model('Permission', permissionSchema);

// User with Permissions
const userWithPermissionsSchema = new mongoose.Schema({
  email: String,
  permissions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Permission' }]
});

const UserWithPermissions = mongoose.model('UserWithPermissions', userWithPermissionsSchema);

// Permission Check
const hasPermission = async (userId, permissionName) => {
  const user = await UserWithPermissions.findById(userId).populate('permissions');
  return user.permissions.some(p => p.name === permissionName);
};

// Permission Middleware
const requirePermission = (permissionName) => {
  return async (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    const hasPerm = await hasPermission(req.user.id, permissionName);
    if (!hasPerm) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    next();
  };
};

// Usage
app.delete('/api/posts/:id', 
  authenticate, 
  requirePermission('delete:posts'),
  (req, res) => {
    res.json({ message: 'Post deleted' });
  }
);

/**
 * PERMISSION-BASED PROS:
 * ✅ Fine-grained control
 * ✅ Direct assignment
 * ✅ Flexible
 * 
 * PERMISSION-BASED CONS:
 * ❌ Scales poorly
 * ❌ Permission explosion
 * ❌ Hard to manage
 * ❌ No grouping
 */

// ============================================
// 4. DISCRETIONARY ACCESS CONTROL (DAC)
// ============================================

/**
 * DAC DEFINITION:
 * 
 * Resource owner decides who can access.
 * Owner has full control over their resources.
 * 
 * Example:
 * - File owner sets permissions
 * - Owner can grant/revoke access
 * - Common in file systems
 */

// DAC Implementation
const checkOwnership = (req, res, next) => {
  const resource = req.resource;
  
  // Owner has full access
  if (resource.ownerId === req.user.id) {
    return next();
  }
  
  // Check if user is in allowed list
  if (resource.allowedUsers && resource.allowedUsers.includes(req.user.id)) {
    return next();
  }
  
  res.status(403).json({ error: 'Forbidden' });
};

// Owner can grant access
app.post('/api/documents/:id/share', authenticate, async (req, res) => {
  const document = await Document.findById(req.params.id);
  
  // Only owner can share
  if (document.ownerId !== req.user.id) {
    return res.status(403).json({ error: 'Only owner can share' });
  }
  
  const { userId } = req.body;
  document.allowedUsers.push(userId);
  await document.save();
  
  res.json({ message: 'Access granted' });
});

/**
 * DAC PROS:
 * ✅ User control
 * ✅ Flexible
 * ✅ Simple concept
 * 
 * DAC CONS:
 * ❌ Security risk (user error)
 * ❌ Hard to audit
 * ❌ No centralized control
 */

// ============================================
// 5. MANDATORY ACCESS CONTROL (MAC)
// ============================================

/**
 * MAC DEFINITION:
 * 
 * System-enforced access control policies.
 * Users cannot override policies.
 * 
 * Common in:
 * - Military systems
 * - Government systems
 * - High-security environments
 * 
 * Based on:
 * - Security labels
 * - Clearance levels
 * - Classification levels
 */

// MAC Implementation (Conceptual)
class MACPolicy {
  static checkAccess(user, resource, action) {
    // User clearance level
    const userClearance = user.clearance; // 1-5
    
    // Resource classification
    const resourceClass = resource.classification; // public, internal, confidential, secret, top-secret
    
    // MAC Rule: User clearance must be >= resource classification
    const clearanceMap = {
      'public': 1,
      'internal': 2,
      'confidential': 3,
      'secret': 4,
      'top-secret': 5
    };
    
    const requiredClearance = clearanceMap[resourceClass];
    
    if (userClearance < requiredClearance) {
      return { allowed: false, reason: 'Insufficient clearance' };
    }
    
    // Additional rules
    if (action === 'write' && userClearance < 4) {
      return { allowed: false, reason: 'Write requires higher clearance' };
    }
    
    return { allowed: true };
  }
}

// MAC Middleware
const authorizeMAC = async (req, res, next) => {
  const resource = await getResource(req.params.id);
  const action = getAction(req.method);
  
  const decision = MACPolicy.checkAccess(req.user, resource, action);
  
  if (!decision.allowed) {
    return res.status(403).json({ 
      error: 'Forbidden',
      reason: decision.reason
    });
  }
  
  next();
};

/**
 * MAC PROS:
 * ✅ Very secure
 * ✅ System-enforced
 * ✅ No user override
 * ✅ Audit-friendly
 * 
 * MAC CONS:
 * ❌ Inflexible
 * ❌ Complex
 * ❌ Not user-friendly
 * ❌ Requires classification
 */

// ============================================
// 6. MODEL COMPARISON
// ============================================

/**
 * ACCESS CONTROL MODELS COMPARISON:
 * 
 * ┌──────────┬──────────┬──────────┬──────────┬──────────┐
 * │ Model    │Flexibility│Complexity│Security  │Use Case  │
 * ├──────────┼──────────┼──────────┼──────────┼──────────┤
 * │ RBAC     │ Medium   │  Low     │  High    │ General  │
 * │ ABAC     │  High    │  High    │ Very High│ Complex  │
 * │ Permission│  High   │  Medium  │  High    │ Fine-grain│
 * │ DAC      │  High    │  Low     │  Medium  │ User-owned│
 * │ MAC      │   Low    │  High    │ Very High│ Military │
 * └──────────┴──────────┴──────────┴──────────┴──────────┘
 */

// ============================================
// SUMMARY
// ============================================

/**
 * ACCESS CONTROL MODELS SUMMARY:
 * 
 * 1. RBAC: Roles → Permissions (most common)
 * 2. ABAC: Attributes → Policies (most flexible)
 * 3. Permission-based: Direct permissions (fine-grained)
 * 4. DAC: Owner decides (user control)
 * 5. MAC: System enforces (highest security)
 * 
 * Choose based on:
 * - Security requirements
 * - Flexibility needs
 * - Complexity tolerance
 * - Use case
 */