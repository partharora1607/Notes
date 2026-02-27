/**
 * ============================================
 * AUTHENTICATION & AUTHORIZATION
 * ============================================
 * 
 * 1. JWT Authentication
 * 2. Password hashing (bcrypt)
 * 3. Session-based authentication
 * 4. OAuth integration
 * 5. Role-based access control (RBAC)
 * 6. Permission-based authorization
 */

const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const app = express();

app.use(express.json());

// ============================================
// 1. JWT AUTHENTICATION
// ============================================

/**
 * JSON Web Token authentication
 * npm install jsonwebtoken
 */

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '24h';

// Generate JWT token
const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN
  });
};

// Verify JWT token
const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    throw new Error('Invalid token');
  }
};

// JWT Authentication middleware
const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  const token = authHeader.split(' ')[1]; // Bearer <token>
  
  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid token' });
  }
};

// Login route
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  // Find user (mock)
  const user = { id: 1, email: 'user@example.com', password: '$2b$10$...' };
  
  // Verify password
  const isValid = await bcrypt.compare(password, user.password);
  
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Generate token
  const token = generateToken({
    id: user.id,
    email: user.email
  });
  
  res.json({
    token,
    user: {
      id: user.id,
      email: user.email
    }
  });
});

// Protected route
app.get('/api/profile', authenticateJWT, (req, res) => {
  res.json({ user: req.user });
});

// ============================================
// 2. PASSWORD HASHING (BCRYPT)
// ============================================

/**
 * Hash passwords before storing
 * npm install bcrypt
 */

// Hash password
const hashPassword = async (password) => {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
};

// Compare password
const comparePassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};

// Register route
app.post('/api/auth/register', async (req, res) => {
  const { email, password } = req.body;
  
  // Hash password
  const hashedPassword = await hashPassword(password);
  
  // Save user (mock)
  const user = {
    id: 1,
    email,
    password: hashedPassword
  };
  
  // Generate token
  const token = generateToken({
    id: user.id,
    email: user.email
  });
  
  res.status(201).json({
    token,
    user: {
      id: user.id,
      email: user.email
    }
  });
});

// ============================================
// 3. REFRESH TOKENS
// ============================================

/**
 * Implement refresh token pattern
 */

const REFRESH_SECRET = process.env.REFRESH_SECRET || 'refresh-secret';

// Generate refresh token
const generateRefreshToken = (payload) => {
  return jwt.sign(payload, REFRESH_SECRET, {
    expiresIn: '7d' // Longer expiry
  });
};

// Login with refresh token
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  // Verify credentials
  const user = { id: 1, email };
  
  // Generate tokens
  const accessToken = generateToken({ id: user.id, email: user.email });
  const refreshToken = generateRefreshToken({ id: user.id });
  
  // Store refresh token (in database)
  // await saveRefreshToken(user.id, refreshToken);
  
  res.json({
    accessToken,
    refreshToken,
    user: { id: user.id, email: user.email }
  });
});

// Refresh access token
app.post('/api/auth/refresh', async (req, res) => {
  const { refreshToken } = req.body;
  
  try {
    const decoded = jwt.verify(refreshToken, REFRESH_SECRET);
    
    // Verify refresh token exists in database
    // const isValid = await verifyRefreshToken(refreshToken);
    // if (!isValid) throw new Error('Invalid refresh token');
    
    // Generate new access token
    const accessToken = generateToken({
      id: decoded.id,
      email: decoded.email
    });
    
    res.json({ accessToken });
  } catch (error) {
    return res.status(403).json({ error: 'Invalid refresh token' });
  }
});

// ============================================
// 4. ROLE-BASED ACCESS CONTROL (RBAC)
// ============================================

/**
 * Control access based on user roles
 */

// Roles enum
const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  MODERATOR: 'moderator'
};

// Check role middleware
const checkRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    next();
  };
};

// Admin only route
app.get('/api/admin/users', authenticateJWT, checkRole(ROLES.ADMIN), (req, res) => {
  res.json({ users: [] });
});

// Admin or Moderator route
app.delete('/api/posts/:id', authenticateJWT, checkRole(ROLES.ADMIN, ROLES.MODERATOR), (req, res) => {
  res.json({ message: 'Post deleted' });
});

// ============================================
// 5. PERMISSION-BASED AUTHORIZATION
// ============================================

/**
 * Fine-grained permission control
 */

// Permissions
const PERMISSIONS = {
  READ_USERS: 'read:users',
  WRITE_USERS: 'write:users',
  DELETE_USERS: 'delete:users',
  READ_POSTS: 'read:posts',
  WRITE_POSTS: 'write:posts',
  DELETE_POSTS: 'delete:posts'
};

// User permissions (from database)
const getUserPermissions = (userId) => {
  // Mock: Get from database
  return [PERMISSIONS.READ_USERS, PERMISSIONS.WRITE_USERS];
};

// Check permission middleware
const checkPermission = (permission) => {
  return async (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    const permissions = await getUserPermissions(req.user.id);
    
    if (!permissions.includes(permission)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    
    next();
  };
};

// Permission-based route
app.post('/api/users', authenticateJWT, checkPermission(PERMISSIONS.WRITE_USERS), (req, res) => {
  res.json({ message: 'User created' });
});

// ============================================
// 6. SESSION-BASED AUTHENTICATION
// ============================================

/**
 * Traditional session-based auth
 * npm install express-session
 */

// const session = require('express-session');
// const MongoDBStore = require('connect-mongodb-session')(session);
// 
// const store = new MongoDBStore({
//   uri: process.env.MONGODB_URI,
//   collection: 'sessions'
// });
// 
// app.use(session({
//   secret: process.env.SESSION_SECRET,
//   resave: false,
//   saveUninitialized: false,
//   store: store,
//   cookie: {
//     secure: process.env.NODE_ENV === 'production',
//     httpOnly: true,
//     maxAge: 24 * 60 * 60 * 1000 // 24 hours
//   }
// }));
// 
// // Login
// app.post('/api/auth/login', async (req, res) => {
//   const { email, password } = req.body;
//   
//   // Verify credentials
//   const user = await findUser(email, password);
//   
//   if (!user) {
//     return res.status(401).json({ error: 'Invalid credentials' });
//   }
//   
//   // Create session
//   req.session.userId = user.id;
//   req.session.role = user.role;
//   
//   res.json({ message: 'Logged in' });
// });
// 
// // Session middleware
// const requireAuth = (req, res, next) => {
//   if (!req.session.userId) {
//     return res.status(401).json({ error: 'Unauthorized' });
//   }
//   req.user = { id: req.session.userId, role: req.session.role };
//   next();
// };
// 
// // Logout
// app.post('/api/auth/logout', (req, res) => {
//   req.session.destroy((err) => {
//     if (err) {
//       return res.status(500).json({ error: 'Logout failed' });
//     }
//     res.json({ message: 'Logged out' });
//   });
// });

// ============================================
// 7. OAUTH INTEGRATION
// ============================================

/**
 * OAuth 2.0 integration
 * npm install passport passport-google-oauth20
 */

// const passport = require('passport');
// const GoogleStrategy = require('passport-google-oauth20').Strategy;
// 
// passport.use(new GoogleStrategy({
//   clientID: process.env.GOOGLE_CLIENT_ID,
//   clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//   callbackURL: '/api/auth/google/callback'
// }, async (accessToken, refreshToken, profile, done) => {
//   // Find or create user
//   let user = await findUserByGoogleId(profile.id);
//   
//   if (!user) {
//     user = await createUser({
//       googleId: profile.id,
//       email: profile.emails[0].value,
//       name: profile.displayName
//     });
//   }
//   
//   return done(null, user);
// }));
// 
// // OAuth routes
// app.get('/api/auth/google',
//   passport.authenticate('google', { scope: ['profile', 'email'] })
// );
// 
// app.get('/api/auth/google/callback',
//   passport.authenticate('google', { failureRedirect: '/login' }),
//   (req, res) => {
//     // Generate JWT token
//     const token = generateToken({ id: req.user.id });
//     res.redirect(`/auth/callback?token=${token}`);
//   }
// );

// ============================================
// 8. COMPLETE AUTH SYSTEM
// ============================================

/**
 * Complete authentication system example
 */

// Auth middleware with optional auth
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (authHeader) {
    const token = authHeader.split(' ')[1];
    try {
      req.user = verifyToken(token);
    } catch (error) {
      // Continue without user
    }
  }
  
  next();
};

// Multi-level authorization
const authorize = (options = {}) => {
  return async (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    if (options.role && req.user.role !== options.role) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    if (options.permission) {
      const permissions = await getUserPermissions(req.user.id);
      if (!permissions.includes(options.permission)) {
        return res.status(403).json({ error: 'Insufficient permissions' });
      }
    }
    
    if (options.owner && req.user.id !== req.params.id) {
      return res.status(403).json({ error: 'Not owner' });
    }
    
    next();
  };
};

// Usage
app.get('/api/users/:id', authenticateJWT, authorize({ owner: true }), (req, res) => {
  res.json({ user: { id: req.params.id } });
});

// ============================================
// SUMMARY
// ============================================

/**
 * AUTHENTICATION & AUTHORIZATION SUMMARY:
 * 
 * 1. JWT: Token-based authentication
 * 2. Bcrypt: Password hashing
 * 3. Refresh Tokens: Long-lived sessions
 * 4. RBAC: Role-based access control
 * 5. Permissions: Fine-grained control
 * 6. Sessions: Traditional session auth
 * 7. OAuth: Third-party authentication
 * 8. Multi-level: Combine auth methods
 */