/**
 * ============================================
 * JWT (JSON WEB TOKEN) - DEEP DIVE
 * ============================================
 * 
 * 1. What is JWT?
 * 2. JWT Structure
 * 3. How JWT Works
 * 4. Creating JWT
 * 5. Verifying JWT
 * 6. JWT Payload
 * 7. JWT Security
 * 8. Refresh Tokens
 * 9. Complete Implementation
 */

const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();

// ============================================
// 1. WHAT IS JWT?
// ============================================

/**
 * JWT DEFINITION:
 * 
 * JSON Web Token (JWT) is a compact, URL-safe token format
 * that represents claims to be transferred between parties.
 * 
 * Key Features:
 * - Self-contained (contains user info)
 * - Stateless (no server-side storage)
 * - Signed (tamper-proof)
 * - Standard (RFC 7519)
 * 
 * Use Cases:
 * - Authentication
 * - Authorization
 * - Information exchange
 * - API access
 */

/**
 * JWT vs OTHER TOKENS:
 * 
 * Simple Token:
 * - Random string: "abc123"
 * - Requires database lookup
 * - Server must store token
 * 
 * JWT Token:
 * - Self-contained: "header.payload.signature"
 * - No database lookup needed
 * - Server doesn't store token
 * - Contains user info
 */

// ============================================
// 2. JWT STRUCTURE
// ============================================

/**
 * JWT HAS 3 PARTS (separated by dots):
 * 
 * header.payload.signature
 * 
 * Example:
 * eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
 * 
 * Part 1: Header (Base64 encoded)
 * {
 *   "alg": "HS256",  // Algorithm
 *   "typ": "JWT"     // Type
 * }
 * 
 * Part 2: Payload (Base64 encoded)
 * {
 *   "sub": "1234567890",  // Subject (user ID)
 *   "name": "John Doe",
 *   "iat": 1516239022     // Issued at
 * }
 * 
 * Part 3: Signature
 * HMACSHA256(
 *   base64UrlEncode(header) + "." + base64UrlEncode(payload),
 *   secret
 * )
 */

/**
 * JWT STRUCTURE DIAGRAM:
 * 
 * ┌─────────────────────────────────────────┐
 * │              JWT TOKEN                  │
 * ├─────────────────────────────────────────┤
 * │                                         │
 * │  ┌──────────┐  ┌──────────┐  ┌──────┐ │
 * │  │ Header   │. │ Payload  │. │  Sig  │ │
 * │  │ (Alg)    │  │ (Claims) │  │ (HMAC)│ │
 * │  └──────────┘  └──────────┘  └──────┘ │
 * │                                         │
 * │  Base64(Header) + "." +                │
 * │  Base64(Payload) + "." +                │
 * │  Signature                              │
 * │                                         │
 * └─────────────────────────────────────────┘
 */

// ============================================
// 3. HOW JWT WORKS
// ============================================

/**
 * JWT FLOW:
 * 
 * 1. User logs in with credentials
 * 2. Server verifies credentials
 * 3. Server creates JWT with user info
 * 4. Server signs JWT with secret key
 * 5. Server returns JWT to client
 * 6. Client stores JWT
 * 7. Client sends JWT with requests
 * 8. Server verifies JWT signature
 * 9. Server extracts user info from JWT
 * 10. Server grants access
 */

/**
 * JWT FLOW DIAGRAM:
 * 
 * Login:
 * Client → POST /login → Server
 * Server → Verify → Create JWT → Sign → Client
 * 
 * Authenticated Request:
 * Client → GET /api/data + JWT → Server
 * Server → Verify Signature → Extract Payload → Grant Access
 */

// ============================================
// 4. CREATING JWT
// ============================================

/**
 * CREATE JWT TOKEN
 * npm install jsonwebtoken
 */

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Basic JWT creation
const token = jwt.sign(
  { userId: 123, email: 'john@example.com' },
  JWT_SECRET
);

// JWT with expiration
const tokenWithExpiry = jwt.sign(
  { userId: 123, email: 'john@example.com' },
  JWT_SECRET,
  { expiresIn: '24h' }  // 24 hours
);

// JWT with options
const tokenWithOptions = jwt.sign(
  {
    userId: 123,
    email: 'john@example.com',
    role: 'admin'
  },
  JWT_SECRET,
  {
    expiresIn: '1h',        // Expiration
    issuer: 'my-app',      // Issuer
    audience: 'my-users',   // Audience
    subject: '123'          // Subject
  }
);

// Login endpoint - create JWT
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
  
  // Create JWT payload
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role
  };
  
  // Generate JWT
  const token = jwt.sign(payload, JWT_SECRET, {
    expiresIn: '24h',
    issuer: 'my-app'
  });
  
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
// 5. VERIFYING JWT
// ============================================

/**
 * VERIFY JWT TOKEN
 */

// Basic verification
try {
  const decoded = jwt.verify(token, JWT_SECRET);
  console.log('Decoded:', decoded);
} catch (error) {
  console.error('Invalid token:', error.message);
}

// Verification with options
const decoded = jwt.verify(token, JWT_SECRET, {
  issuer: 'my-app',
  audience: 'my-users'
});

// Authentication middleware
const authenticateJWT = (req, res, next) => {
  // Get token from header
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  // Extract token (Bearer <token>)
  const token = authHeader.startsWith('Bearer ')
    ? authHeader.substring(7)
    : authHeader;
  
  try {
    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Attach user to request
    req.user = decoded;
    req.token = token;
    
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired' });
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid token' });
    }
    return res.status(401).json({ error: 'Authentication failed' });
  }
};

// Use middleware
app.get('/api/profile', authenticateJWT, (req, res) => {
  res.json({ user: req.user });
});

// ============================================
// 6. JWT PAYLOAD (CLAIMS)
// ============================================

/**
 * JWT CLAIMS:
 * 
 * Registered Claims (Standard):
 * - iss (issuer): Who issued the token
 * - sub (subject): Who the token is about
 * - aud (audience): Who the token is for
 * - exp (expiration): When token expires
 * - nbf (not before): Token not valid before
 * - iat (issued at): When token was issued
 * - jti (JWT ID): Unique token identifier
 * 
 * Public Claims:
 * - Can be defined by anyone
 * - Should be registered in IANA registry
 * 
 * Private Claims:
 * - Custom claims for your application
 * - userId, role, permissions, etc.
 */

// JWT with standard claims
const tokenWithClaims = jwt.sign(
  {
    // Registered claims
    iss: 'my-app',                    // Issuer
    sub: user.id.toString(),          // Subject (user ID)
    aud: 'my-users',                  // Audience
    exp: Math.floor(Date.now() / 1000) + 3600,  // Expiration (1 hour)
    iat: Math.floor(Date.now() / 1000),         // Issued at
    jti: crypto.randomUUID(),         // JWT ID
    
    // Private claims
    userId: user.id,
    email: user.email,
    role: user.role,
    permissions: ['read', 'write']
  },
  JWT_SECRET
);

// ============================================
// 7. JWT SECURITY
// ============================================

/**
 * JWT SECURITY BEST PRACTICES:
 * 
 * 1. Use Strong Secret
 *    - Long, random, secret key
 *    - Store in environment variables
 *    - Never commit to version control
 * 
 * 2. Set Expiration
 *    - Short-lived access tokens (15 min - 1 hour)
 *    - Use refresh tokens for longer sessions
 * 
 * 3. Use HTTPS
 *    - Encrypt token in transit
 *    - Prevent token interception
 * 
 * 4. Validate Token
 *    - Always verify signature
 *    - Check expiration
 *    - Validate claims
 * 
 * 5. Don't Store Sensitive Data
 *    - JWT is base64 encoded (not encrypted)
 *    - Anyone can decode and read payload
 *    - Only store non-sensitive data
 * 
 * 6. Implement Token Revocation
 *    - Blacklist revoked tokens
 *    - Check blacklist on validation
 */

// Strong secret generation
const generateSecret = () => {
  return crypto.randomBytes(64).toString('hex');
};

// Secure JWT creation
const createSecureJWT = (user) => {
  return jwt.sign(
    {
      // Only non-sensitive data
      id: user.id,
      email: user.email,
      role: user.role
      // Don't include: password, SSN, credit card, etc.
    },
    process.env.JWT_SECRET,  // From environment
    {
      expiresIn: '1h',
      issuer: 'my-app',
      algorithm: 'HS256'  // Specify algorithm
    }
  );
};

// Token revocation (blacklist)
const blacklist = new Set();

const revokeToken = (token) => {
  blacklist.add(token);
};

const isTokenRevoked = (token) => {
  return blacklist.has(token);
};

// Enhanced authentication with revocation check
const authenticateJWTWithRevocation = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  const token = authHeader.substring(7);
  
  // Check blacklist
  if (isTokenRevoked(token)) {
    return res.status(401).json({ error: 'Token revoked' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// ============================================
// 8. REFRESH TOKENS
// ============================================

/**
 * REFRESH TOKEN PATTERN:
 * 
 * Access Token: Short-lived (15 min - 1 hour)
 * Refresh Token: Long-lived (7-30 days)
 * 
 * Flow:
 * 1. Login → Get access token + refresh token
 * 2. Use access token for API calls
 * 3. When access token expires → Use refresh token
 * 4. Get new access token
 * 5. Continue using new access token
 */

// Login with refresh token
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
  
  // Generate access token (short-lived)
  const accessToken = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }  // 15 minutes
  );
  
  // Generate refresh token (long-lived)
  const refreshToken = jwt.sign(
    { id: user.id, type: 'refresh' },
    process.env.REFRESH_SECRET,
    { expiresIn: '7d' }  // 7 days
  );
  
  // Store refresh token (in database)
  await RefreshToken.create({
    token: refreshToken,
    userId: user.id,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  });
  
  res.json({
    accessToken,
    refreshToken,
    user: { id: user.id, email: user.email }
  });
});

// Refresh access token
app.post('/api/refresh', async (req, res) => {
  const { refreshToken } = req.body;
  
  if (!refreshToken) {
    return res.status(401).json({ error: 'No refresh token' });
  }
  
  try {
    // Verify refresh token
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_SECRET);
    
    // Check if token exists in database
    const tokenDoc = await RefreshToken.findOne({
      token: refreshToken,
      userId: decoded.id,
      expiresAt: { $gt: new Date() }
    });
    
    if (!tokenDoc) {
      return res.status(401).json({ error: 'Invalid refresh token' });
    }
    
    // Get user
    const user = await User.findById(decoded.id);
    
    // Generate new access token
    const newAccessToken = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );
    
    res.json({
      accessToken: newAccessToken
    });
  } catch (error) {
    return res.status(401).json({ error: 'Invalid refresh token' });
  }
});

// ============================================
// 9. COMPLETE JWT IMPLEMENTATION
// ============================================

/**
 * FULL JWT AUTHENTICATION SYSTEM
 */

// JWT Service
class JWTService {
  static generateAccessToken(user) {
    return jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '15m',
        issuer: 'my-app',
        subject: user.id.toString()
      }
    );
  }
  
  static generateRefreshToken(user) {
    return jwt.sign(
      {
        id: user.id,
        type: 'refresh'
      },
      process.env.REFRESH_SECRET,
      {
        expiresIn: '7d',
        issuer: 'my-app'
      }
    );
  }
  
  static verifyAccessToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET, {
        issuer: 'my-app'
      });
    } catch (error) {
      throw error;
    }
  }
  
  static verifyRefreshToken(token) {
    try {
      return jwt.verify(token, process.env.REFRESH_SECRET, {
        issuer: 'my-app'
      });
    } catch (error) {
      throw error;
    }
  }
}

// Authentication middleware
const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  const token = authHeader.substring(7);
  
  try {
    const decoded = JWTService.verifyAccessToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired', code: 'TOKEN_EXPIRED' });
    }
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// ============================================
// SUMMARY
// ============================================

/**
 * JWT SUMMARY:
 * 
 * 1. Structure: header.payload.signature
 * 2. Self-contained: Contains user info
 * 3. Stateless: No server-side storage
 * 4. Signed: Tamper-proof
 * 5. Create: jwt.sign(payload, secret, options)
 * 6. Verify: jwt.verify(token, secret)
 * 7. Claims: Registered, public, private
 * 8. Security: Strong secret, expiration, HTTPS
 * 9. Refresh: Use refresh tokens for long sessions
 */