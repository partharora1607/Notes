/**
 * ============================================
 * WHAT IS AUTHORIZATION?
 * ============================================
 * 
 * 1. What is Authorization?
 * 2. Authorization vs Authentication
 * 3. Why Authorization is Required
 * 4. When Authorization is Checked
 * 5. Authorization vs Validation vs Authentication
 */

const express = require('express');
const app = express();

// ============================================
// 1. WHAT IS AUTHORIZATION?
// ============================================

/**
 * AUTHORIZATION DEFINITION:
 * 
 * Authorization is the process of determining what a user
 * is allowed to do after they have been authenticated.
 * 
 * It answers the question: "What can you do?"
 * 
 * Key Points:
 * - Happens AFTER authentication
 * - Determines permissions/access rights
 * - Controls what resources user can access
 * - Controls what actions user can perform
 */

/**
 * REAL-WORLD ANALOGY:
 * 
 * Authentication: "Show me your ID card" (Who are you?)
 * Authorization: "You have access to floor 5, but not floor 10" (What can you do?)
 * 
 * Example:
 * - You're authenticated as "John" (Authentication)
 * - But you can only access your own files, not others' files (Authorization)
 */

// ============================================
// 2. AUTHORIZATION vs AUTHENTICATION
// ============================================

/**
 * KEY DIFFERENCE (1-LINE):
 * 
 * Authentication: "Who are you?" (Identity verification)
 * Authorization: "What can you do?" (Permission verification)
 * 
 * Flow:
 * Authentication → Authorization → Access
 * 
 * You must be authenticated FIRST, then authorization is checked
 */

/**
 * DETAILED COMPARISON:
 * 
 * ┌──────────────────┬──────────────────┬──────────────────┐
 * │ Aspect          │ Authentication   │ Authorization    │
 * ├──────────────────┼──────────────────┼──────────────────┤
 * │ Question        │ Who are you?     │ What can you do? │
 * │ Purpose         │ Verify identity │ Verify permissions│
 * │ When            │ Before auth      │ After auth       │
 * │ Example         │ Login            │ Access control   │
 * │ Failure         │ 401 Unauthorized │ 403 Forbidden    │
 * │ Data            │ Credentials      │ Permissions      │
 * └──────────────────┴──────────────────┴──────────────────┘
 */

// Authentication Example
const authenticate = (req, res, next) => {
  const token = req.headers.authorization;
  
  if (!token) {
    return res.status(401).json({ error: 'Not authenticated' }); // 401
  }
  
  // Verify token - AUTHENTICATION
  const user = verifyToken(token);
  req.user = user;
  next();
};

// Authorization Example
const authorize = (req, res, next) => {
  // User must be authenticated first
  if (!req.user) {
    return res.status(401).json({ error: 'Not authenticated' }); // 401
  }
  
  // Check permissions - AUTHORIZATION
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' }); // 403
  }
  
  next();
};

// Combined
app.delete('/api/users/:id', authenticate, authorize, (req, res) => {
  // User is authenticated AND authorized
  res.json({ message: 'User deleted' });
});

/**
 * FLOW DIAGRAM:
 * 
 * Request
 *   ↓
 * Authentication (401 if fails)
 *   ↓ (if authenticated)
 * Authorization (403 if fails)
 *   ↓ (if authorized)
 * Access Granted
 */

// ============================================
// 3. WHY AUTHORIZATION IS REQUIRED
// ============================================

/**
 * REASONS FOR AUTHORIZATION:
 * 
 * 1. Security
 *    - Prevent unauthorized access
 *    - Protect sensitive data
 *    - Prevent privilege escalation
 * 
 * 2. Data Protection
 *    - Users can only access their data
 *    - Prevent data breaches
 *    - Compliance requirements
 * 
 * 3. Resource Control
 *    - Limit access to resources
 *    - Control actions (read, write, delete)
 *    - Enforce business rules
 * 
 * 4. Multi-tenancy
 *    - Separate data by tenant
 *    - Isolate user data
 *    - Prevent cross-tenant access
 * 
 * 5. Compliance
 *    - Meet regulatory requirements
 *    - Audit trails
 *    - Access logging
 */

// Example: Without Authorization
app.get('/api/users/:id', (req, res) => {
  // ❌ Anyone can access any user's data!
  const user = getUserById(req.params.id);
  res.json(user);
});

// Example: With Authorization
app.get('/api/users/:id', authenticate, (req, res) => {
  const userId = req.params.id;
  
  // ✅ Check authorization
  if (req.user.role !== 'admin' && req.user.id !== userId) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  const user = getUserById(userId);
  res.json(user);
});

// ============================================
// 4. WHEN AUTHORIZATION IS CHECKED
// ============================================

/**
 * AUTHORIZATION IN REQUEST LIFECYCLE:
 * 
 * Request Flow:
 * 1. Request arrives
 * 2. Authentication check (Who are you?)
 * 3. Authorization check (What can you do?) ← HERE
 * 4. Route handler execution
 * 5. Response sent
 * 
 * Where to Check:
 * - Middleware (before route handler)
 * - Route handler (inside controller)
 * - Service layer (business logic)
 * - Database level (row-level security)
 */

/**
 * REQUEST LIFECYCLE DIAGRAM:
 * 
 * ┌─────────┐
 * │ Request │
 * └────┬────┘
 *      │
 *      ▼
 * ┌─────────────────┐
 * │ Middleware      │
 * │ (CORS, Logging) │
 * └────┬────────────┘
 *      │
 *      ▼
 * ┌─────────────────┐
 * │ Authentication  │ ← Verify identity
 * │ Middleware      │
 * └────┬────────────┘
 *      │
 *      ▼
 * ┌─────────────────┐
 * │ Authorization   │ ← Check permissions
 * │ Middleware      │
 * └────┬────────────┘
 *      │
 *      ▼
 * ┌─────────────────┐
 * │ Route Handler   │
 * │ (Controller)     │
 * └────┬────────────┘
 *      │
 *      ▼
 * ┌─────────┐
 * │Response │
 * └─────────┘
 */

// Authorization in middleware (recommended)
const checkPermission = (permission) => {
  return async (req, res, next) => {
    // Authorization check happens here
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    const hasPermission = await checkUserPermission(req.user.id, permission);
    if (!hasPermission) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    next();
  };
};

app.delete('/api/posts/:id', authenticate, checkPermission('delete:posts'), (req, res) => {
  // User is authenticated and authorized
  res.json({ message: 'Post deleted' });
});

// Authorization in route handler (alternative)
app.delete('/api/posts/:id', authenticate, async (req, res) => {
  // Authorization check inside handler
  if (req.user.role !== 'admin' && req.user.id !== req.post.authorId) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  await deletePost(req.params.id);
  res.json({ message: 'Post deleted' });
});

// ============================================
// 5. AUTHORIZATION vs VALIDATION vs AUTHENTICATION
// ============================================

/**
 * THREE DISTINCT CONCEPTS:
 * 
 * 1. VALIDATION
 *    Question: "Is the data correct?"
 *    Purpose: Verify data format, type, constraints
 *    Example: Email format, required fields, data types
 *    Failure: 400 Bad Request
 * 
 * 2. AUTHENTICATION
 *    Question: "Who are you?"
 *    Purpose: Verify user identity
 *    Example: Login, token verification
 *    Failure: 401 Unauthorized
 * 
 * 3. AUTHORIZATION
 *    Question: "What can you do?"
 *    Purpose: Verify user permissions
 *    Example: Role check, permission check
 *    Failure: 403 Forbidden
 */

// Validation Example
const validateUserData = (req, res, next) => {
  const { email, name } = req.body;
  
  // VALIDATION: Is data correct?
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Invalid email' }); // 400
  }
  
  if (!name || name.length < 2) {
    return res.status(400).json({ error: 'Invalid name' }); // 400
  }
  
  next();
};

// Authentication Example
const authenticate = (req, res, next) => {
  const token = req.headers.authorization;
  
  // AUTHENTICATION: Who are you?
  if (!token) {
    return res.status(401).json({ error: 'Not authenticated' }); // 401
  }
  
  const user = verifyToken(token);
  req.user = user;
  next();
};

// Authorization Example
const authorize = (req, res, next) => {
  // AUTHORIZATION: What can you do?
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' }); // 403
  }
  
  next();
};

// Complete flow
app.post('/api/users',
  validateUserData,  // 1. Validation (400 if fails)
  authenticate,       // 2. Authentication (401 if fails)
  authorize,          // 3. Authorization (403 if fails)
  (req, res) => {
    // All checks passed
    res.json({ message: 'User created' });
  }
);

/**
 * COMPARISON TABLE:
 * 
 * ┌──────────────┬──────────────┬──────────────┬──────────────┐
 * │ Concept      │ Question     │ Purpose      │ Status Code │
 * ├──────────────┼──────────────┼──────────────┼──────────────┤
 * │ Validation   │ Is data OK?  │ Data format  │ 400         │
 * │ AuthN        │ Who are you? │ Identity     │ 401         │
 * │ AuthZ        │ What can do? │ Permissions  │ 403         │
 * └──────────────┴──────────────┴──────────────┴──────────────┘
 */

// ============================================
// 6. AUTHORIZATION CHECKPOINTS
// ============================================

/**
 * WHERE TO CHECK AUTHORIZATION:
 * 
 * 1. Middleware (Recommended)
 *    - Before route handler
 *    - Centralized logic
 *    - Reusable
 * 
 * 2. Route Handler
 *    - Inside controller
 *    - Fine-grained control
 *    - Can be scattered
 * 
 * 3. Service Layer
 *    - Business logic level
 *    - Data access control
 *    - Reusable across routes
 * 
 * 4. Database Level
 *    - Row-level security
 *    - Last line of defense
 *    - Database-specific
 */

// Middleware approach (recommended)
const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  next();
};

app.delete('/api/users/:id', authenticate, requireAdmin, deleteUser);

// Service layer approach
class UserService {
  static async deleteUser(userId, requesterId, requesterRole) {
    // Authorization check in service
    if (requesterRole !== 'admin' && requesterId !== userId) {
      throw new Error('Forbidden');
    }
    
    await User.findByIdAndDelete(userId);
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * AUTHORIZATION SUMMARY:
 * 
 * 1. Definition: Determines what user can do
 * 2. vs Authentication: AuthN = Who, AuthZ = What
 * 3. Why: Security, data protection, compliance
 * 4. When: After authentication, before access
 * 5. vs Validation: Validation = Data, AuthZ = Permissions
 * 6. Status Codes: 401 (AuthN), 403 (AuthZ), 400 (Validation)
 * 7. Checkpoints: Middleware, Route, Service, Database
 */