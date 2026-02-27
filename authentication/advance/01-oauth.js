/**
 * ============================================
 * OAUTH 2.0 - DEEP DIVE
 * ============================================
 * 
 * 1. What is OAuth?
 * 2. OAuth Flow
 * 3. OAuth Roles
 * 4. Authorization Code Flow
 * 5. Client Credentials Flow
 * 6. Implementation
 */

const express = require('express');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const app = express();

// ============================================
// 1. WHAT IS OAUTH?
// ============================================

/**
 * OAUTH DEFINITION:
 * 
 * OAuth 2.0 is an authorization framework that allows applications
 * to obtain limited access to user accounts on HTTP services.
 * 
 * Key Concept:
 * - Allows users to grant access to their resources
 * - Without sharing passwords
 * - Third-party applications can access user data
 * 
 * Use Cases:
 * - "Sign in with Google"
 * - "Sign in with GitHub"
 * - "Sign in with Facebook"
 * - API access delegation
 */

/**
 * OAUTH vs AUTHENTICATION:
 * 
 * OAuth is about AUTHORIZATION (permissions)
 * - "Can this app access my data?"
 * - Not about authentication (who you are)
 * 
 * However, OAuth is often used for authentication:
 * - "Sign in with Google" uses OAuth
 * - But it's actually using OAuth for authentication
 */

// ============================================
// 2. OAUTH ROLES
// ============================================

/**
 * OAUTH ROLES:
 * 
 * 1. Resource Owner (User)
 *    - The user who owns the data
 *    - Grants access to their resources
 * 
 * 2. Client (Your App)
 *    - Application requesting access
 *    - Wants to access user's data
 * 
 * 3. Authorization Server (Google, GitHub, etc.)
 *    - Issues access tokens
 *    - Validates credentials
 *    - Manages permissions
 * 
 * 4. Resource Server (API)
 *    - Holds user's protected resources
 *    - Accepts access tokens
 *    - Returns data if token valid
 */

/**
 * OAUTH FLOW DIAGRAM:
 * 
 * ┌─────────────┐
 * │   User      │
 * └──────┬──────┘
 *        │
 *        │ 1. Click "Sign in with Google"
 *        ▼
 * ┌─────────────┐
 * │ Your App    │
 * └──────┬──────┘
 *        │
 *        │ 2. Redirect to Google
 *        ▼
 * ┌─────────────┐
 * │   Google    │
 * └──────┬──────┘
 *        │
 *        │ 3. User logs in & grants permission
 *        │ 4. Google redirects back with code
 *        ▼
 * ┌─────────────┐
 * │ Your App    │
 * └──────┬──────┘
 *        │
 *        │ 5. Exchange code for token
 *        ▼
 * ┌─────────────┐
 * │   Google    │
 * └──────┬──────┘
 *        │
 *        │ 6. Return access token
 *        ▼
 * ┌─────────────┐
 * │ Your App    │
 * └─────────────┘
 *        │
 *        │ 7. Use token to access user data
 */

// ============================================
// 3. AUTHORIZATION CODE FLOW
// ============================================

/**
 * MOST COMMON OAUTH FLOW
 * 
 * Steps:
 * 1. User clicks "Sign in with Google"
 * 2. App redirects to Google authorization URL
 * 3. User logs in and grants permission
 * 4. Google redirects back with authorization code
 * 5. App exchanges code for access token
 * 6. App uses token to access user data
 */

// ============================================
// 4. OAUTH IMPLEMENTATION (GOOGLE)
// ============================================

/**
 * GOOGLE OAUTH SETUP
 * npm install passport passport-google-oauth20
 */

// Configure Google Strategy
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: '/auth/google/callback'
}, async (accessToken, refreshToken, profile, done) => {
  // This function is called after user grants permission
  try {
    // Find or create user
    let user = await User.findOne({ googleId: profile.id });
    
    if (!user) {
      // Create new user
      user = await User.create({
        googleId: profile.id,
        email: profile.emails[0].value,
        name: profile.displayName,
        avatar: profile.photos[0].value
      });
    }
    
    return done(null, user);
  } catch (error) {
    return done(error, null);
  }
}));

// Serialize user (store in session)
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize user (retrieve from session)
passport.deserializeUser(async (id, done) => {
  const user = await User.findById(id);
  done(null, user);
});

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// OAuth routes
app.get('/auth/google',
  passport.authenticate('google', {
    scope: ['profile', 'email']  // Requested permissions
  })
);

app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => {
    // Successful authentication
    // Generate JWT token
    const token = jwt.sign(
      { id: req.user.id, email: req.user.email },
      process.env.JWT_SECRET
    );
    
    // Redirect with token
    res.redirect(`/auth/callback?token=${token}`);
  }
);

// ============================================
// 5. OAUTH IMPLEMENTATION (MANUAL)
// ============================================

/**
 * MANUAL OAUTH IMPLEMENTATION (without Passport)
 */

// Step 1: Redirect to OAuth provider
app.get('/auth/google', (req, res) => {
  const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
    `client_id=${process.env.GOOGLE_CLIENT_ID}&` +
    `redirect_uri=${encodeURIComponent('http://localhost:3000/auth/google/callback')}&` +
    `response_type=code&` +
    `scope=profile email&` +
    `access_type=offline&` +
    `prompt=consent`;
  
  res.redirect(authUrl);
});

// Step 2: Handle callback
app.get('/auth/google/callback', async (req, res) => {
  const { code } = req.query;
  
  if (!code) {
    return res.status(400).json({ error: 'No authorization code' });
  }
  
  try {
    // Exchange code for token
    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: 'http://localhost:3000/auth/google/callback',
        grant_type: 'authorization_code'
      })
    });
    
    const tokens = await tokenResponse.json();
    const { access_token, refresh_token } = tokens;
    
    // Get user info
    const userResponse = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { 'Authorization': `Bearer ${access_token}` }
    });
    
    const userInfo = await userResponse.json();
    
    // Find or create user
    let user = await User.findOne({ googleId: userInfo.id });
    
    if (!user) {
      user = await User.create({
        googleId: userInfo.id,
        email: userInfo.email,
        name: userInfo.name,
        avatar: userInfo.picture
      });
    }
    
    // Generate JWT
    const jwtToken = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET
    );
    
    res.json({
      token: jwtToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'OAuth error' });
  }
});

// ============================================
// 6. CLIENT CREDENTIALS FLOW
// ============================================

/**
 * FOR MACHINE-TO-MACHINE COMMUNICATION
 * No user interaction required
 */

app.post('/auth/client-credentials', async (req, res) => {
  const { client_id, client_secret } = req.body;
  
  // Verify client credentials
  const client = await Client.findOne({ client_id });
  if (!client || client.client_secret !== client_secret) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Generate access token
  const accessToken = jwt.sign(
    { client_id, type: 'client' },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
  
  res.json({
    access_token: accessToken,
    token_type: 'Bearer',
    expires_in: 3600
  });
});

// ============================================
// SUMMARY
// ============================================

/**
 * OAUTH SUMMARY:
 * 
 * 1. What: Authorization framework
 * 2. Roles: Resource Owner, Client, Auth Server, Resource Server
 * 3. Flow: Redirect → Authorize → Code → Token → Access
 * 4. Implementation: Passport.js or manual
 * 5. Use: Third-party authentication
 */