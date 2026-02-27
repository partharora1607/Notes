/**
 * ============================================
 * SESSION-BASED AUTHENTICATION
 * ============================================
 * 
 * 1. What is Session-based Auth?
 * 2. How Sessions Work
 * 3. Server-side Sessions
 * 4. Session Storage Options
 * 5. Session vs Token
 * 6. Implementation
 * 7. Session Security
 */

const express = require('express');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const app = express();

// ============================================
// 1. WHAT IS SESSION-BASED AUTHENTICATION?
// ============================================

/**
 * SESSION DEFINITION:
 * 
 * A session is a server-side storage mechanism that maintains
 * user state across multiple requests.
 * 
 * How it works:
 * 1. User logs in
 * 2. Server creates session
 * 3. Server stores session data
 * 4. Server sends session ID to client (cookie)
 * 5. Client sends session ID with requests
 * 6. Server retrieves session data
 * 7. Server validates and grants access
 * 
 * Characteristics:
 * - Server-side storage
 * - Stateful (server remembers)
 * - Cookie-based (session ID in cookie)
 * - Can store large amounts of data
 */

/**
 * SESSION FLOW DIAGRAM:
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
 *      │ 3. Create session
 *      │ 4. Store session data
 *      │ 5. Set-Cookie: sessionId=abc123
 *      ▼
 * ┌─────────┐
 * │ Client  │
 * └────┬────┘
 *      │ 6. Store cookie
 *      │ 7. GET /api/data
 *      │    Cookie: sessionId=abc123
 *      ▼
 * ┌─────────┐
 * │ Server  │
 * └────┬────┘
 *      │ 8. Read session ID
 *      │ 9. Retrieve session data
 *      │ 10. Validate session
 *      │ 11. Return data
 *      ▼
 * ┌─────────┐
 * │ Client  │
 * └─────────┘
 */

// ============================================
// 2. HOW SESSIONS WORK
// ============================================

/**
 * SESSION MECHANISM:
 * 
 * 1. Session Creation
 *    - Server generates unique session ID
 *    - Stores session data (in memory/database)
 *    - Sends session ID to client (cookie)
 * 
 * 2. Session Storage
 *    - Server stores: { sessionId: 'abc123', userId: 123, data: {...} }
 *    - Client stores: sessionId in cookie
 * 
 * 3. Session Retrieval
 *    - Client sends session ID with request
 *    - Server looks up session by ID
 *    - Server retrieves session data
 * 
 * 4. Session Validation
 *    - Check if session exists
 *    - Check if session expired
 *    - Check if session valid
 */

// ============================================
// 3. SERVER-SIDE SESSIONS
// ============================================

/**
 * EXPRESS SESSION SETUP
 * npm install express-session
 */

// Basic session setup
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',  // HTTPS only
    httpOnly: true,                                  // Not accessible via JS
    maxAge: 24 * 60 * 60 * 1000                     // 24 hours
  }
}));

// Session with MongoDB storage
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI,
    collectionName: 'sessions',
    ttl: 24 * 60 * 60  // 24 hours in seconds
  }),
  cookie: {
    secure: true,
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000,
    sameSite: 'strict'
  }
}));

// ============================================
// 4. SESSION STORAGE OPTIONS
// ============================================

/**
 * SESSION STORAGE TYPES:
 * 
 * 1. Memory Store (Default)
 *    - Stored in server memory
 *    - Lost on server restart
 *    - Not scalable (multiple servers)
 *    - Fast
 * 
 * 2. MongoDB Store
 *    - Stored in database
 *    - Persistent
 *    - Scalable
 *    - Requires database
 * 
 * 3. Redis Store
 *    - Stored in Redis
 *    - Fast
 *    - Scalable
 *    - Persistent
 *    - Requires Redis
 * 
 * 4. File Store
 *    - Stored in files
 *    - Persistent
 *    - Not scalable
 *    - Simple
 */

// Memory store (default)
app.use(session({
  secret: 'secret',
  // Uses memory store by default
}));

// MongoDB store
const MongoStore = require('connect-mongo');
app.use(session({
  secret: 'secret',
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI
  })
}));

// Redis store
const RedisStore = require('connect-redis')(session);
const redis = require('redis');
const redisClient = redis.createClient();

app.use(session({
  secret: 'secret',
  store: new RedisStore({ client: redisClient })
}));

// ============================================
// 5. SESSION vs TOKEN
// ============================================

/**
 * SESSION vs TOKEN COMPARISON:
 * 
 * ┌──────────────────┬──────────────────┬──────────────────┐
 * │ Feature         │ Session          │ Token (JWT)      │
 * ├──────────────────┼──────────────────┼──────────────────┤
 * │ Storage         │ Server-side      │ Client-side      │
 * │ State           │ Stateful         │ Stateless        │
 * │ Scalability     │ Requires sharing │ No sharing       │
 * │ Data Size       │ Unlimited        │ Limited          │
 * │ Revocation      │ Easy             │ Difficult        │
 * │ Security        │ Server control   │ Client control   │
 * │ Performance     │ DB lookup        │ No lookup        │
 * │ Use Case        │ Web apps         │ APIs, SPAs       │
 * └──────────────────┴──────────────────┴──────────────────┘
 */

// ============================================
// 6. IMPLEMENTATION
// ============================================

/**
 * COMPLETE SESSION AUTHENTICATION
 */

// Login - create session
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  
  // Verify credentials
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Create session
  req.session.userId = user.id;
  req.session.email = user.email;
  req.session.role = user.role;
  req.session.loginTime = new Date();
  
  // Session is automatically saved
  res.json({
    success: true,
    message: 'Logged in',
    user: {
      id: user.id,
      email: user.email
    }
  });
});

// Authentication middleware
const requireAuth = (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  
  // User is authenticated
  next();
};

// Protected route
app.get('/api/profile', requireAuth, async (req, res) => {
  const user = await User.findById(req.session.userId);
  res.json({ user });
});

// Logout - destroy session
app.post('/api/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Logout failed' });
    }
    
    res.clearCookie('connect.sid');  // Clear session cookie
    res.json({ message: 'Logged out' });
  });
});

// ============================================
// 7. SESSION SECURITY
// ============================================

/**
 * SESSION SECURITY BEST PRACTICES:
 * 
 * 1. Strong Secret
 *    - Long, random secret key
 *    - Store in environment variables
 * 
 * 2. HttpOnly Cookie
 *    - Prevents JavaScript access
 *    - Protects against XSS
 * 
 * 3. Secure Cookie
 *    - HTTPS only
 *    - Prevents interception
 * 
 * 4. SameSite
 *    - CSRF protection
 *    - Prevents cross-site requests
 * 
 * 5. Session Expiration
 *    - Set maxAge
 *    - Auto-expire old sessions
 * 
 * 6. Regenerate Session ID
 *    - After login
 *    - After privilege change
 *    - Prevents session fixation
 */

// Secure session configuration
app.use(session({
  secret: process.env.SESSION_SECRET,  // Strong secret
  name: 'sessionId',                    // Custom name
  resave: false,                        // Don't save if unchanged
  saveUninitialized: false,             // Don't create empty sessions
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI,
    touchAfter: 24 * 3600  // Update session every 24 hours
  }),
  cookie: {
    secure: process.env.NODE_ENV === 'production',  // HTTPS only
    httpOnly: true,                                  // No JS access
    maxAge: 24 * 60 * 60 * 1000,                    // 24 hours
    sameSite: 'strict'                                // CSRF protection
  },
  genid: () => {
    // Custom session ID generation
    return crypto.randomBytes(32).toString('hex');
  }
}));

// Regenerate session ID after login
app.post('/api/login', async (req, res) => {
  // ... verify credentials ...
  
  // Regenerate session ID (prevent session fixation)
  req.session.regenerate((err) => {
    if (err) {
      return res.status(500).json({ error: 'Session error' });
    }
    
    req.session.userId = user.id;
    res.json({ message: 'Logged in' });
  });
});

// ============================================
// SUMMARY
// ============================================

/**
 * SESSION-BASED AUTHENTICATION SUMMARY:
 * 
 * 1. What: Server-side state management
 * 2. How: Session ID in cookie, data on server
 * 3. Storage: Memory, MongoDB, Redis
 * 4. vs Token: Stateful vs Stateless
 * 5. Security: HttpOnly, Secure, SameSite
 * 6. Use: Traditional web applications
 */