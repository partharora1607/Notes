/**
 * ============================================
 * TOKENS & BEARER TOKEN - DEEP DIVE
 * ============================================
 * 
 * 1. What are Tokens?
 * 2. What is Bearer Token?
 * 3. Why Bearer Token?
 * 4. How Bearer Token Works
 * 5. Token Structure
 * 6. Token Storage
 * 7. Token Security
 * 8. Implementation Examples
 */

const express = require('express');
const app = express();

// ============================================
// 1. WHAT ARE TOKENS?
// ============================================

/**
 * TOKEN DEFINITION:
 * 
 * A token is a piece of data that represents authentication/authorization.
 * It's issued by the server after successful authentication.
 * 
 * Types of Tokens:
 * 1. Access Token: Short-lived, used for API access
 * 2. Refresh Token: Long-lived, used to get new access tokens
 * 3. ID Token: Contains user identity information
 * 4. API Key: Long-lived token for API access
 * 
 * Token Characteristics:
 * - Stateless (no server-side storage needed)
 * - Self-contained (contains user info)
 * - Expirable (has expiration time)
 * - Revocable (can be invalidated)
 */

/**
 * TOKEN FLOW:
 * 
 * 1. User provides credentials (email/password)
 * 2. Server verifies credentials
 * 3. Server generates token
 * 4. Server returns token to client
 * 5. Client stores token
 * 6. Client sends token with requests
 * 7. Server validates token
 * 8. Server grants access
 */

// ============================================
// 2. WHAT IS BEARER TOKEN?
// ============================================

/**
 * BEARER TOKEN DEFINITION:
 * 
 * Bearer Token is an authentication scheme where the token
 * is sent in the Authorization header with "Bearer" prefix.
 * 
 * Format:
 * Authorization: Bearer <token>
 * 
 * "Bearer" means "the person who possesses this token"
 * - Anyone who has the token can use it
 * - Like a key - whoever has it can open the door
 * - Must be kept secret
 */

/**
 * BEARER TOKEN EXAMPLE:
 * 
 * Request:
 * GET /api/users
 * Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 * 
 * Server:
 * 1. Extracts token from header
 * 2. Validates token
 * 3. Grants access if valid
 */

// ============================================
// 3. WHY BEARER TOKEN?
// ============================================

/**
 * ADVANTAGES OF BEARER TOKEN:
 * 
 * 1. Stateless
 *    - No server-side session storage
 *    - Server doesn't need to store tokens
 *    - Scalable across multiple servers
 * 
 * 2. Flexible
 *    - Can be used across different domains
 *    - Works with mobile apps
 *    - Works with SPAs
 * 
 * 3. Secure
 *    - Can be signed and encrypted
 *    - Can include expiration
 *    - Can be revoked
 * 
 * 4. Standard
 *    - OAuth 2.0 standard
 *    - Widely supported
 *    - Industry best practice
 * 
 * 5. Self-contained
 *    - Token contains user info
 *    - No database lookup needed
 *    - Fast validation
 */

// ============================================
// 4. HOW BEARER TOKEN WORKS
// ============================================

/**
 * BEARER TOKEN FLOW DIAGRAM:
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
 *      │ 4. Return {token: "Bearer abc123"}
 *      ▼
 * ┌─────────┐
 * │ Client  │
 * └────┬────┘
 *      │ 5. Store token
 *      │ 6. GET /api/data
 *      │    Authorization: Bearer abc123
 *      ▼
 * ┌─────────┐
 * │ Server │
 * └────┬────┘
 *      │ 7. Extract token
 *      │ 8. Validate token
 *      │ 9. Return data
 *      ▼
 * ┌─────────┐
 * │ Client  │
 * └─────────┘
 */

// ============================================
// 5. TOKEN STRUCTURE
// ============================================

/**
 * TOKEN FORMATS:
 * 
 * 1. Simple Token
 *    Format: Random string
 *    Example: "abc123xyz789"
 *    Storage: Database lookup required
 * 
 * 2. JWT Token (JSON Web Token)
 *    Format: header.payload.signature
 *    Example: "eyJhbGci...xyz"
 *    Self-contained: Yes
 * 
 * 3. Opaque Token
 *    Format: Random string
 *    Example: "a1b2c3d4e5f6"
 *    Storage: Database lookup required
 */

// Simple token generation
const generateSimpleToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

// JWT token (covered in detail in JWT file)
// Format: header.payload.signature
// Example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c

// ============================================
// 6. IMPLEMENTING BEARER TOKEN
// ============================================

/**
 * SERVER-SIDE: ISSUE TOKEN
 */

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
  
  // Generate token
  const token = generateSimpleToken();
  
  // Store token (optional - for revocation)
  await Token.create({
    token,
    userId: user.id,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours
  });
  
  // Return token
  res.json({
    success: true,
    token,  // Client will use as: Bearer <token>
    user: {
      id: user.id,
      email: user.email
    }
  });
});

/**
 * SERVER-SIDE: VALIDATE TOKEN
 */

const authenticateBearer = async (req, res, next) => {
  // Get Authorization header
  const authHeader = req.headers.authorization;
  
  // Check if header exists
  if (!authHeader) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  // Check if it's Bearer token
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Invalid token format' });
  }
  
  // Extract token
  const token = authHeader.substring(7); // Remove "Bearer "
  
  // Validate token
  const tokenDoc = await Token.findOne({
    token,
    expiresAt: { $gt: new Date() }
  });
  
  if (!tokenDoc) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
  
  // Get user
  const user = await User.findById(tokenDoc.userId);
  req.user = user;
  req.token = token;
  
  next();
};

// Use middleware
app.get('/api/profile', authenticateBearer, (req, res) => {
  res.json({ user: req.user });
});

// ============================================
// 7. CLIENT-SIDE: USING BEARER TOKEN
// ============================================

/**
 * CLIENT-SIDE IMPLEMENTATION:
 */

// After login - store token
// fetch('/api/login', {
//   method: 'POST',
//   headers: { 'Content-Type': 'application/json' },
//   body: JSON.stringify({ email, password })
// })
// .then(res => res.json())
// .then(data => {
//   // Store token
//   localStorage.setItem('token', data.token);
// });

// Make authenticated request
// const token = localStorage.getItem('token');
// 
// fetch('/api/profile', {
//   headers: {
//     'Authorization': `Bearer ${token}`
//   }
// })
// .then(res => res.json())
// .then(data => console.log(data));

// Axios example
// axios.get('/api/profile', {
//   headers: {
//     'Authorization': `Bearer ${token}`
//   }
// });

// Axios interceptor (automatic)
// axios.interceptors.request.use(config => {
//   const token = localStorage.getItem('token');
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// ============================================
// 8. TOKEN STORAGE OPTIONS
// ============================================

/**
 * WHERE TO STORE TOKENS:
 * 
 * 1. Memory (JavaScript variable)
 *    ✅ Most secure
 *    ✅ Not accessible to XSS
 *    ❌ Lost on page refresh
 *    Use: Short-lived access tokens
 * 
 * 2. Local Storage
 *    ✅ Persistent
 *    ✅ Easy to use
 *    ❌ Accessible to XSS
 *    Use: If you must, with caution
 * 
 * 3. Session Storage
 *    ✅ Tab-specific
 *    ✅ Auto-cleared
 *    ❌ Accessible to XSS
 *    Use: Temporary tokens
 * 
 * 4. HttpOnly Cookie
 *    ✅ Not accessible to JavaScript
 *    ✅ XSS protection
 *    ✅ Sent automatically
 *    Use: Recommended for web apps
 * 
 * 5. Secure Cookie
 *    ✅ HttpOnly + Secure
 *    ✅ HTTPS only
 *    ✅ Most secure for web
 *    Use: Best practice for web apps
 */

// ============================================
// 9. TOKEN SECURITY
// ============================================

/**
 * SECURITY BEST PRACTICES:
 * 
 * 1. Use HTTPS
 *    - Encrypt token in transit
 *    - Prevent man-in-the-middle attacks
 * 
 * 2. Set Expiration
 *    - Short-lived access tokens (15 min - 1 hour)
 *    - Long-lived refresh tokens (7-30 days)
 * 
 * 3. Implement Refresh
 *    - Use refresh token to get new access token
 *    - Rotate refresh token
 * 
 * 4. Token Revocation
 *    - Blacklist revoked tokens
 *    - Check blacklist on validation
 * 
 * 5. Secure Storage
 *    - Use httpOnly cookies when possible
 *    - Avoid localStorage for sensitive tokens
 * 
 * 6. Token Rotation
 *    - Issue new token on refresh
 *    - Invalidate old token
 */

// Token with expiration
const generateTokenWithExpiry = (userId) => {
  return {
    token: generateSimpleToken(),
    expiresAt: new Date(Date.now() + 60 * 60 * 1000) // 1 hour
  };
};

// Token revocation
const revokeToken = async (token) => {
  await BlacklistToken.create({
    token,
    revokedAt: new Date()
  });
};

// Check if token is revoked
const isTokenRevoked = async (token) => {
  const blacklisted = await BlacklistToken.findOne({ token });
  return !!blacklisted;
};

// ============================================
// 10. COMPLETE BEARER TOKEN EXAMPLE
// ============================================

/**
 * FULL IMPLEMENTATION
 */

// Token Model
const tokenSchema = new mongoose.Schema({
  token: { type: String, required: true, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  expiresAt: { type: Date, required: true },
  type: { type: String, enum: ['access', 'refresh'], default: 'access' }
}, { timestamps: true });

const Token = mongoose.model('Token', tokenSchema);

// Login endpoint
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Generate tokens
  const accessToken = generateSimpleToken();
  const refreshToken = generateSimpleToken();
  
  // Store tokens
  await Token.create([
    {
      token: accessToken,
      userId: user.id,
      expiresAt: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
      type: 'access'
    },
    {
      token: refreshToken,
      userId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      type: 'refresh'
    }
  ]);
  
  res.json({
    accessToken,
    refreshToken,
    user: { id: user.id, email: user.email }
  });
});

// Enhanced Authentication middleware (with revocation)
const authenticateBearerEnhanced = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  const token = authHeader.substring(7);
  
  // Check blacklist
  if (await isTokenRevoked(token)) {
    return res.status(401).json({ error: 'Token revoked' });
  }
  
  // Validate token
  const tokenDoc = await Token.findOne({
    token,
    type: 'access',
    expiresAt: { $gt: new Date() }
  });
  
  if (!tokenDoc) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
  
  const user = await User.findById(tokenDoc.userId);
  req.user = user;
  next();
};

// Protected route with enhanced middleware
app.get('/api/profile', authenticateBearerEnhanced, (req, res) => {
  res.json({ user: req.user });
});

// ============================================
// SUMMARY
// ============================================

/**
 * BEARER TOKEN SUMMARY:
 * 
 * 1. Format: Authorization: Bearer <token>
 * 2. Why: Stateless, flexible, secure, standard
 * 3. Flow: Login → Get token → Send with requests → Validate
 * 4. Storage: Memory (best), httpOnly cookie (recommended), localStorage (if must)
 * 5. Security: HTTPS, expiration, revocation, rotation
 * 6. Implementation: Extract from header, validate, grant access
 */