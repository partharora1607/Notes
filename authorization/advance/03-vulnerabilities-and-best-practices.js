/**
 * ============================================
 * AUTHORIZATION VULNERABILITIES & BEST PRACTICES
 * ============================================
 * 
 * 1. Common Authorization Vulnerabilities
 * 2. Broken Access Control (OWASP #1)
 * 3. Privilege Escalation
 * 4. IDOR (Insecure Direct Object Reference)
 * 5. Missing Authorization Checks
 * 6. Best Practices
 */

const express = require('express');
const app = express();

// ============================================
// 1. BROKEN ACCESS CONTROL (OWASP #1)
// ============================================

/**
 * BROKEN ACCESS CONTROL:
 * 
 * OWASP Top 10 #1 vulnerability.
 * Users can access resources they shouldn't.
 * 
 * Common Causes:
 * - Missing authorization checks
 * - Weak authorization logic
 * - Trusting client-side checks
 */

// ❌ Vulnerable: No authorization check
app.get('/api/users/:id', authenticate, async (req, res) => {
  // Anyone can access any user!
  const user = await User.findById(req.params.id);
  res.json({ user });
});

// ✅ Secure: Authorization check
app.get('/api/users/:id', authenticate, async (req, res) => {
  const user = await User.findById(req.params.id);
  
  // Authorization check
  if (user.id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  res.json({ user });
});

// ❌ Vulnerable: Weak check
app.delete('/api/posts/:id', authenticate, async (req, res) => {
  // Only checks if user is logged in, not if they own the post
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

// ✅ Secure: Strong check
app.delete('/api/posts/:id', authenticate, async (req, res) => {
  const post = await Post.findById(req.params.id);
  
  // Strong ownership check
  if (post.ownerId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

// ============================================
// 2. PRIVILEGE ESCALATION
// ============================================

/**
 * PRIVILEGE ESCALATION:
 * 
 * User gains access to resources/actions
 * beyond their intended permissions.
 * 
 * Types:
 * - Horizontal: Same level, different user
 * - Vertical: Higher level permissions
 */

// ❌ Vulnerable: Horizontal privilege escalation
app.put('/api/posts/:id', authenticate, async (req, res) => {
  // User can update any post, not just their own
  const post = await Post.findByIdAndUpdate(req.params.id, req.body);
  res.json({ post });
});

// ✅ Secure: Prevent horizontal escalation
app.put('/api/posts/:id', authenticate, async (req, res) => {
  const post = await Post.findById(req.params.id);
  
  // Ownership check prevents horizontal escalation
  if (post.ownerId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  const updated = await Post.findByIdAndUpdate(req.params.id, req.body);
  res.json({ post: updated });
});

// ❌ Vulnerable: Vertical privilege escalation
app.post('/api/users', authenticate, async (req, res) => {
  // User can create admin accounts!
  const user = await User.create({
    ...req.body,
    role: req.body.role  // ❌ Client can set role!
  });
  res.json({ user });
});

// ✅ Secure: Prevent vertical escalation
app.post('/api/users', authenticate, requireRole('admin'), async (req, res) => {
  // Only admin can create users
  // Role is set server-side, not from client
  const user = await User.create({
    ...req.body,
    role: req.body.role || 'user'  // Default to 'user', ignore client role
  });
  res.json({ user });
});

// ============================================
// 3. IDOR (INSECURE DIRECT OBJECT REFERENCE)
// ============================================

/**
 * IDOR VULNERABILITY:
 * 
 * User can access resources by guessing/changing IDs.
 * 
 * Example:
 * - User accesses /api/users/123 (their ID)
 * - Changes to /api/users/456 (another user's ID)
 * - Gets access to other user's data
 */

// ❌ Vulnerable: IDOR
app.get('/api/users/:id', authenticate, async (req, res) => {
  // No check if user can access this ID
  const user = await User.findById(req.params.id);
  res.json({ user });
});

// ✅ Secure: IDOR prevention
app.get('/api/users/:id', authenticate, async (req, res) => {
  const userId = req.params.id;
  
  // Check if user can access this ID
  if (userId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  const user = await User.findById(userId);
  res.json({ user });
});

// ❌ Vulnerable: Predictable IDs
app.get('/api/documents/:id', authenticate, async (req, res) => {
  // Sequential IDs are easy to guess
  const doc = await Document.findById(req.params.id);
  res.json({ doc });
});

// ✅ Secure: Use UUIDs or check ownership
app.get('/api/documents/:id', authenticate, async (req, res) => {
  const doc = await Document.findById(req.params.id);
  
  // Always check ownership, even with UUIDs
  if (doc.ownerId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  res.json({ doc });
});

// ============================================
// 4. MISSING AUTHORIZATION CHECKS
// ============================================

/**
 * MISSING AUTHORIZATION CHECKS:
 * 
 * Common mistake: Forgetting to check authorization.
 * 
 * Prevention:
 * - Always check authorization
 * - Use middleware
 * - Code reviews
 * - Automated testing
 */

// ❌ Missing check on update
app.put('/api/posts/:id', authenticate, async (req, res) => {
  // No authorization check!
  const post = await Post.findByIdAndUpdate(req.params.id, req.body);
  res.json({ post });
});

// ✅ With authorization check
app.put('/api/posts/:id', 
  authenticate,
  checkOwnership,  // Authorization middleware
  async (req, res) => {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body);
    res.json({ post });
  }
);

// ❌ Missing check on delete
app.delete('/api/comments/:id', authenticate, async (req, res) => {
  // No check!
  await Comment.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

// ✅ With check
app.delete('/api/comments/:id',
  authenticate,
  async (req, res) => {
    const comment = await Comment.findById(req.params.id);
    
    // Authorization check
    if (comment.authorId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    await Comment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  }
);

// ============================================
// 5. TRUSTING CLIENT-SIDE AUTHORIZATION
// ============================================

/**
 * NEVER TRUST CLIENT-SIDE:
 * 
 * Client can be manipulated.
 * Always verify server-side.
 */

// ❌ Vulnerable: Trusting client
app.delete('/api/posts/:id', authenticate, async (req, res) => {
  // Trusting client-provided isOwner flag
  if (!req.body.isOwner) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

// ✅ Secure: Server-side check
app.delete('/api/posts/:id', authenticate, async (req, res) => {
  const post = await Post.findById(req.params.id);
  
  // Server-side check, ignore client
  if (post.ownerId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

// ============================================
// 6. AUTHORIZATION BEST PRACTICES
// ============================================

/**
 * BEST PRACTICES:
 * 
 * 1. Principle of Least Privilege
 * 2. Deny by Default
 * 3. Centralize Authorization Logic
 * 4. Never Trust Client-Side
 * 5. Log Authorization Failures
 * 6. Test Authorization
 * 7. Use Middleware
 * 8. Validate All Inputs
 */

// 1. Principle of Least Privilege
const requireMinimalPermission = (action) => {
  return async (req, res, next) => {
    // Grant only minimum required permission
    const hasPermission = await checkExactPermission(req.user.id, action);
    
    if (!hasPermission) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    next();
  };
};

// 2. Deny by Default
const authorize = async (req, res, next) => {
  // Default: deny
  let allowed = false;
  
  // Only allow if explicitly permitted
  if (req.user.role === 'admin') {
    allowed = true;
  } else if (await checkOwnership(req.user.id, req.params.id)) {
    allowed = true;
  }
  
  if (!allowed) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  next();
};

// 3. Centralize Authorization Logic
class AuthorizationService {
  static async canAccess(user, resource, action) {
    // All authorization logic in one place
    if (user.role === 'admin') {
      return true;
    }
    
    if (resource.ownerId === user.id) {
      return true;
    }
    
    if (await this.checkPermission(user.id, action)) {
      return true;
    }
    
    return false;
  }
}

// 4. Never Trust Client-Side
app.put('/api/posts/:id', authenticate, async (req, res) => {
  const post = await Post.findById(req.params.id);
  
  // Server-side check (ignore client)
  if (post.ownerId !== req.user.id) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  // Ignore client-provided sensitive fields
  const { ownerId, createdAt, ...safeUpdates } = req.body;
  
  const updated = await Post.findByIdAndUpdate(req.params.id, safeUpdates);
  res.json({ post: updated });
});

// 5. Log Authorization Failures
const authorizeWithLogging = async (req, res, next) => {
  const allowed = await AuthorizationService.canAccess(
    req.user,
    req.resource,
    req.method
  );
  
  if (!allowed) {
    // Log authorization failure
    await logAuthorizationFailure({
      userId: req.user.id,
      resource: req.params.id,
      action: req.method,
      path: req.path,
      ip: req.ip,
      timestamp: new Date()
    });
    
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  next();
};

// 6. Test Authorization
describe('Authorization', () => {
  it('should deny access to other user\'s resources', async () => {
    const user1 = await createUser();
    const user2 = await createUser();
    const post = await createPost({ ownerId: user1.id });
    
    const response = await request(app)
      .get(`/api/posts/${post.id}`)
      .set('Authorization', `Bearer ${user2.token}`);
    
    expect(response.status).toBe(403);
  });
});

// 7. Use Middleware
app.use('/api', authenticate);  // Authenticate all API routes
app.use('/api/admin', requireRole('admin'));  // Admin routes

// 8. Validate All Inputs
const validateAndAuthorize = async (req, res, next) => {
  // Validate input
  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  
  // Authorize
  const allowed = await AuthorizationService.canAccess(
    req.user,
    req.resource,
    req.method
  );
  
  if (!allowed) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  next();
};

// ============================================
// SUMMARY
// ============================================

/**
 * VULNERABILITIES & BEST PRACTICES SUMMARY:
 * 
 * Vulnerabilities:
 * 1. Broken Access Control (OWASP #1)
 * 2. Privilege Escalation (horizontal/vertical)
 * 3. IDOR (Insecure Direct Object Reference)
 * 4. Missing Authorization Checks
 * 5. Trusting Client-Side
 * 
 * Best Practices:
 * 1. Principle of Least Privilege
 * 2. Deny by Default
 * 3. Centralize Logic
 * 4. Never Trust Client
 * 5. Log Failures
 * 6. Test Authorization
 * 7. Use Middleware
 * 8. Validate Inputs
 */