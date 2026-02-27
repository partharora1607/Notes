/**
 * ============================================
 * WHAT IS AUTHENTICATION?
 * ============================================
 * 
 * 1. What is Authentication?
 * 2. Why Authentication?
 * 3. Authentication vs Authorization
 * 4. How Authentication Works
 * 5. Types of Authentication
 * 6. Authentication Flow Diagrams
 */

// ============================================
// 1. WHAT IS AUTHENTICATION?
// ============================================

/**
 * AUTHENTICATION DEFINITION:
 * 
 * Authentication is the process of verifying who a user is.
 * It answers the question: "Who are you?"
 * 
 * It confirms that a user is who they claim to be by validating
 * their identity through credentials like:
 * - Username and password
 * - Email and password
 * - Biometric data (fingerprint, face)
 * - Security tokens
 * - Digital certificates
 */

/**
 * REAL-WORLD ANALOGY:
 * 
 * Authentication is like showing your ID card at the entrance.
 * The security guard checks your ID to verify you are who you say you are.
 * 
 * In web applications:
 * - You provide credentials (username/password)
 * - Server verifies your identity
 * - If valid, you're authenticated
 */

// ============================================
// 2. WHY AUTHENTICATION?
// ============================================

/**
 * REASONS FOR AUTHENTICATION:
 * 
 * 1. Security
 *    - Protect user data
 *    - Prevent unauthorized access
 *    - Secure sensitive information
 * 
 * 2. Personalization
 *    - Customized user experience
 *    - User-specific content
 *    - Personal settings
 * 
 * 3. Accountability
 *    - Track user actions
 *    - Audit trails
 *    - Compliance requirements
 * 
 * 4. Access Control
 *    - Different users, different access
 *    - Role-based permissions
 *    - Resource protection
 */

// Example: Without Authentication
app.get('/profile', (req, res) => {
  // ❌ Anyone can access - no security!
  res.json({ user: 'John', email: 'john@example.com' });
});

// Example: With Authentication
app.get('/profile', authenticate, (req, res) => {
  // ✅ Only authenticated users can access
  res.json({ user: req.user });
});

// ============================================
// 3. AUTHENTICATION vs AUTHORIZATION
// ============================================

/**
 * AUTHENTICATION (AuthN):
 * - Verifies WHO you are
 * - "Are you really John?"
 * - Identity verification
 * 
 * AUTHORIZATION (AuthZ):
 * - Verifies WHAT you can do
 * - "Can John delete this post?"
 * - Permission verification
 */

// Authentication Example
const authenticate = (req, res, next) => {
  const token = req.headers.authorization;
  
  if (!token) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  
  // Verify token - AUTHENTICATION
  const user = verifyToken(token);
  req.user = user; // User is authenticated
  next();
};

// Authorization Example
const authorize = (role) => {
  return (req, res, next) => {
    // User must be authenticated first
    if (!req.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    // Check permissions - AUTHORIZATION
    if (req.user.role !== role) {
      return res.status(403).json({ error: 'Not authorized' });
    }
    
    next();
  };
};

// Usage
app.delete('/posts/:id', authenticate, authorize('admin'), (req, res) => {
  // User is authenticated AND authorized
  res.json({ message: 'Post deleted' });
});

/**
 * FLOW DIAGRAM:
 * 
 * Request
 *   ↓
 * Authentication (Who are you?)
 *   ↓ (if valid)
 * Authorization (What can you do?)
 *   ↓ (if allowed)
 * Access Granted
 */

// ============================================
// 4. HOW AUTHENTICATION WORKS
// ============================================

/**
 * AUTHENTICATION FLOW:
 * 
 * 1. User provides credentials
 *    - Username/Password
 *    - Email/Password
 *    - Token
 * 
 * 2. Server validates credentials
 *    - Check database
 *    - Verify password hash
 *    - Validate token
 * 
 * 3. Server creates session/token
 *    - Generate session ID
 *    - Create JWT token
 *    - Set cookie
 * 
 * 4. Server sends response
 *    - Return token
 *    - Set cookie
 *    - Redirect user
 * 
 * 5. Client stores credentials
 *    - Store token
 *    - Save cookie
 *    - Keep in memory
 * 
 * 6. Subsequent requests
 *    - Send token/cookie
 *    - Server validates
 *    - Grant access
 */

// Step-by-step implementation
app.post('/login', async (req, res) => {
  // Step 1: Get credentials
  const { email, password } = req.body;
  
  // Step 2: Find user
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Step 3: Verify password
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Step 4: Generate token
  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );
  
  // Step 5: Send response
  res.json({
    success: true,
    token,
    user: {
      id: user.id,
      email: user.email
    }
  });
});

// ============================================
// 5. TYPES OF AUTHENTICATION
// ============================================

/**
 * AUTHENTICATION TYPES:
 * 
 * 1. Password-based
 *    - Username/Password
 *    - Email/Password
 *    - Most common
 * 
 * 2. Token-based
 *    - JWT tokens
 *    - API keys
 *    - OAuth tokens
 * 
 * 3. Session-based
 *    - Server-side sessions
 *    - Cookies
 *    - Traditional web apps
 * 
 * 4. Biometric
 *    - Fingerprint
 *    - Face recognition
 *    - Voice recognition
 * 
 * 5. Multi-factor (MFA)
 *    - Password + SMS
 *    - Password + Email
 *    - Password + Authenticator app
 * 
 * 6. Certificate-based
 *    - SSL certificates
 *    - Client certificates
 *    - Public/Private keys
 */

// Password-based
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  const isValid = await bcrypt.compare(password, user.password);
  // ...
});

// Token-based
app.post('/login', async (req, res) => {
  // After password verification
  const token = generateToken(user);
  res.json({ token });
});

// Session-based
app.post('/login', async (req, res) => {
  // After password verification
  req.session.userId = user.id;
  res.json({ message: 'Logged in' });
});

// ============================================
// 6. AUTHENTICATION FLOW DIAGRAMS
// ============================================

/**
 * BASIC AUTHENTICATION FLOW:
 * 
 * ┌─────────┐
 * │ Client  │
 * └────┬────┘
 *      │ 1. POST /login {email, password}
 *      ▼
 * ┌─────────┐
 * │ Server  │
 * └────┬────┘
 *      │ 2. Verify credentials
 *      │ 3. Generate token
 *      │ 4. Return token
 *      ▼
 * ┌─────────┐
 * │ Client  │
 * └────┬────┘
 *      │ 5. Store token
 *      │ 6. Include in requests
 *      ▼
 * ┌─────────┐
 * │ Server  │
 * └─────────┘
 *      │ 7. Validate token
 *      │ 8. Grant access
 */

/**
 * TOKEN-BASED AUTHENTICATION FLOW:
 * 
 * Login:
 * Client → POST /login → Server
 * Server → Verify → Generate Token → Client
 * Client → Store Token
 * 
 * Authenticated Request:
 * Client → GET /api/data + Token → Server
 * Server → Validate Token → Process Request → Client
 */

/**
 * SESSION-BASED AUTHENTICATION FLOW:
 * 
 * Login:
 * Client → POST /login → Server
 * Server → Verify → Create Session → Set Cookie → Client
 * Client → Store Cookie
 * 
 * Authenticated Request:
 * Client → GET /api/data + Cookie → Server
 * Server → Validate Session → Process Request → Client
 */

// ============================================
// 7. AUTHENTICATION COMPONENTS
// ============================================

/**
 * KEY COMPONENTS:
 * 
 * 1. Credentials
 *    - What user provides (password, token)
 * 
 * 2. Storage
 *    - Where credentials stored (database, memory)
 * 
 * 3. Verification
 *    - How credentials verified (hash comparison, token validation)
 * 
 * 4. Session Management
 *    - How authenticated state maintained (token, session, cookie)
 * 
 * 5. Security
 *    - How credentials protected (encryption, hashing, HTTPS)
 */

// ============================================
// SUMMARY
// ============================================

/**
 * AUTHENTICATION SUMMARY:
 * 
 * 1. Authentication = Verifying identity ("Who are you?")
 * 2. Authorization = Verifying permissions ("What can you do?")
 * 3. Flow: Credentials → Verification → Token/Session → Access
 * 4. Types: Password, Token, Session, Biometric, MFA
 * 5. Components: Credentials, Storage, Verification, Session, Security
 * 6. Essential for: Security, Personalization, Accountability
 */