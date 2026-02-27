/**
 * ============================================
 * COMPLETE AUTHENTICATION SYSTEM
 * ============================================
 * 
 * A complete, production-ready authentication system
 * combining all concepts learned
 */

const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const app = express();

app.use(express.json());
app.use(cookieParser());

// ============================================
// DATABASE MODELS
// ============================================

// User Model
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: String,
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

const User = mongoose.model('User', userSchema);

// Refresh Token Model
const refreshTokenSchema = new mongoose.Schema({
  token: { type: String, required: true, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  expiresAt: { type: Date, required: true }
}, { timestamps: true });

const RefreshToken = mongoose.model('RefreshToken', refreshTokenSchema);

// ============================================
// SESSION CONFIGURATION
// ============================================

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI,
    ttl: 24 * 60 * 60  // 24 hours
  }),
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000,
    sameSite: 'strict'
  }
}));

// ============================================
// AUTHENTICATION SERVICE
// ============================================

class AuthService {
  // Generate access token
  static generateAccessToken(user) {
    return jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );
  }
  
  // Generate refresh token
  static generateRefreshToken(user) {
    return jwt.sign(
      { id: user.id, type: 'refresh' },
      process.env.REFRESH_SECRET,
      { expiresIn: '7d' }
    );
  }
  
  // Verify access token
  static verifyAccessToken(token) {
    return jwt.verify(token, process.env.JWT_SECRET);
  }
  
  // Verify refresh token
  static verifyRefreshToken(token) {
    return jwt.verify(token, process.env.REFRESH_SECRET);
  }
}

// ============================================
// AUTHENTICATION MIDDLEWARE
// ============================================

const authenticate = async (req, res, next) => {
  // Try JWT token first
  const authHeader = req.headers.authorization;
  
  if (authHeader && authHeader.startsWith('Bearer ')) {
    try {
      const token = authHeader.substring(7);
      const decoded = AuthService.verifyAccessToken(token);
      req.user = decoded;
      req.authMethod = 'jwt';
      return next();
    } catch (error) {
      // Try session
    }
  }
  
  // Try session
  if (req.session && req.session.userId) {
    const user = await User.findById(req.session.userId);
    if (user && user.isActive) {
      req.user = user;
      req.authMethod = 'session';
      return next();
    }
  }
  
  return res.status(401).json({ error: 'Not authenticated' });
};

// ============================================
// ROUTES
// ============================================

// Register
app.post('/api/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    
    // Check if user exists
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: 'Email already exists' });
    }
    
    // Create user
    const user = await User.create({ email, password, name });
    
    // Generate tokens
    const accessToken = AuthService.generateAccessToken(user);
    const refreshToken = AuthService.generateRefreshToken(user);
    
    // Store refresh token
    await RefreshToken.create({
      token: refreshToken,
      userId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });
    
    // Set refresh token in httpOnly cookie
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
    
    res.status(201).json({
      success: true,
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Verify password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Check if active
    if (!user.isActive) {
      return res.status(403).json({ error: 'Account disabled' });
    }
    
    // Generate tokens
    const accessToken = AuthService.generateAccessToken(user);
    const refreshToken = AuthService.generateRefreshToken(user);
    
    // Store refresh token
    await RefreshToken.create({
      token: refreshToken,
      userId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });
    
    // Create session (optional - for session-based auth)
    req.session.userId = user.id;
    req.session.email = user.email;
    
    // Set refresh token in httpOnly cookie
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
    
    res.json({
      success: true,
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// Refresh token
app.post('/api/refresh', async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken || req.body.refreshToken;
    
    if (!refreshToken) {
      return res.status(401).json({ error: 'No refresh token' });
    }
    
    // Verify refresh token
    const decoded = AuthService.verifyRefreshToken(refreshToken);
    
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
    if (!user || !user.isActive) {
      return res.status(401).json({ error: 'User not found or inactive' });
    }
    
    // Generate new access token
    const newAccessToken = AuthService.generateAccessToken(user);
    
    res.json({
      success: true,
      accessToken: newAccessToken
    });
  } catch (error) {
    res.status(401).json({ error: 'Invalid refresh token' });
  }
});

// Protected route
app.get('/api/profile', authenticate, async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json({
    success: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    },
    authMethod: req.authMethod
  });
});

// Logout
app.post('/api/logout', authenticate, async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  
  // Delete refresh token from database
  if (refreshToken) {
    await RefreshToken.deleteOne({ token: refreshToken });
  }
  
  // Destroy session
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Logout failed' });
    }
    
    // Clear cookies
    res.clearCookie('refreshToken');
    res.clearCookie('connect.sid');
    
    res.json({ success: true, message: 'Logged out' });
  });
});

// ============================================
// SUMMARY
// ============================================

/**
 * COMPLETE AUTH SYSTEM INCLUDES:
 * 
 * 1. User registration
 * 2. User login (password-based)
 * 3. JWT access tokens (short-lived)
 * 4. Refresh tokens (long-lived, httpOnly cookie)
 * 5. Session support (optional)
 * 6. Token refresh endpoint
 * 7. Protected routes
 * 8. Logout with cleanup
 * 9. Multi-strategy authentication
 */