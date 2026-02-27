/**
 * ============================================
 * SSO (SINGLE SIGN-ON) - DEEP DIVE
 * ============================================
 * 
 * 1. What is SSO?
 * 2. How SSO Works
 * 3. SSO Protocols
 * 4. SAML
 * 5. OpenID Connect
 * 6. Implementation
 */

const express = require('express');
const app = express();

// ============================================
// 1. WHAT IS SSO?
// ============================================

/**
 * SSO DEFINITION:
 * 
 * Single Sign-On (SSO) allows users to authenticate once
 * and access multiple applications without logging in again.
 * 
 * Benefits:
 * - User logs in once
 * - Access multiple apps
 * - Better user experience
 * - Centralized authentication
 * - Easier password management
 * 
 * Example:
 * - Login to Google
 * - Access Gmail, YouTube, Drive without logging in again
 */

/**
 * SSO FLOW DIAGRAM:
 * 
 * ┌─────────┐
 * │  User   │
 * └────┬────┘
 *      │ 1. Login to App A
 *      ▼
 * ┌─────────┐
 * │ App A   │
 * └────┬────┘
 *      │ 2. Redirect to SSO Provider
 *      ▼
 * ┌─────────┐
 * │  SSO    │
 * │Provider │
 * └────┬────┘
 *      │ 3. User authenticates
 *      │ 4. SSO creates session
 *      │ 5. Redirect back with token
 *      ▼
 * ┌─────────┐
 * │ App A   │
 * └────┬────┘
 *      │ 6. User accesses App A
 *      │ 7. User clicks link to App B
 *      ▼
 * ┌─────────┐
 * │ App B   │
 * └────┬────┘
 *      │ 8. Check SSO session
 *      │ 9. User already authenticated
 *      │ 10. Grant access
 *      ▼
 * ┌─────────┐
 * │  User   │
 * └─────────┘
 */

// ============================================
// 2. HOW SSO WORKS
// ============================================

/**
 * SSO MECHANISM:
 * 
 * 1. User tries to access App A
 * 2. App A redirects to SSO Provider
 * 3. User authenticates with SSO Provider
 * 4. SSO Provider creates session
 * 5. SSO Provider redirects back with token
 * 6. App A validates token
 * 7. User accesses App A
 * 8. User tries to access App B
 * 9. App B checks SSO Provider
 * 10. SSO Provider confirms user is authenticated
 * 11. App B grants access
 */

// ============================================
// 3. SSO PROTOCOLS
// ============================================

/**
 * SSO PROTOCOLS:
 * 
 * 1. SAML (Security Assertion Markup Language)
 *    - XML-based
 *    - Enterprise SSO
 *    - Complex but powerful
 * 
 * 2. OpenID Connect (OIDC)
 *    - Built on OAuth 2.0
 *    - JSON-based
 *    - Modern, simpler
 * 
 * 3. CAS (Central Authentication Service)
 *    - Open-source
 *    - Simple protocol
 *    - Academic institutions
 */

// ============================================
// 4. OPENID CONNECT IMPLEMENTATION
// ============================================

/**
 * OPENID CONNECT (OIDC)
 * 
 * OIDC = OAuth 2.0 + Identity Layer
 * Provides authentication (not just authorization)
 */

// OIDC Configuration
const oidcConfig = {
  issuer: 'https://accounts.google.com',
  clientId: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  redirectUri: 'http://localhost:3000/auth/oidc/callback',
  responseType: 'code',
  scope: 'openid profile email'
};

// OIDC Login
app.get('/auth/oidc', (req, res) => {
  const authUrl = `${oidcConfig.issuer}/o/oauth2/v2/auth?` +
    `client_id=${oidcConfig.clientId}&` +
    `redirect_uri=${encodeURIComponent(oidcConfig.redirectUri)}&` +
    `response_type=${oidcConfig.responseType}&` +
    `scope=${oidcConfig.scope}&` +
    `nonce=${generateNonce()}`;  // CSRF protection
  
  res.redirect(authUrl);
});

// OIDC Callback
app.get('/auth/oidc/callback', async (req, res) => {
  const { code, state } = req.query;
  
  // Exchange code for tokens
  const tokenResponse = await fetch(`${oidcConfig.issuer}/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: oidcConfig.clientId,
      client_secret: oidcConfig.clientSecret,
      redirect_uri: oidcConfig.redirectUri,
      grant_type: 'authorization_code'
    })
  });
  
  const tokens = await tokenResponse.json();
  const { access_token, id_token } = tokens;
  
  // Decode ID token (contains user info)
  const decoded = jwt.decode(id_token);
  
  // Verify ID token (in production, verify signature)
  // const verified = jwt.verify(id_token, publicKey);
  
  // Find or create user
  let user = await User.findOne({ email: decoded.email });
  if (!user) {
    user = await User.create({
      email: decoded.email,
      name: decoded.name,
      sub: decoded.sub  // Subject (unique ID from provider)
    });
  }
  
  // Create session
  req.session.userId = user.id;
  
  res.json({
    success: true,
    user: {
      id: user.id,
      email: user.email
    }
  });
});

// ============================================
// 5. SIMPLE SSO IMPLEMENTATION
// ============================================

/**
 * CUSTOM SSO IMPLEMENTATION
 */

// SSO Provider (separate service)
const ssoProvider = express();

// SSO Login
ssoProvider.post('/sso/login', async (req, res) => {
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
  
  // Generate SSO token
  const ssoToken = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.SSO_SECRET,
    { expiresIn: '24h' }
  );
  
  // Store SSO session
  await SSOSession.create({
    token: ssoToken,
    userId: user.id,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
  });
  
  res.json({
    ssoToken,
    user: { id: user.id, email: user.email }
  });
});

// SSO Validation (used by all apps)
ssoProvider.get('/sso/validate', async (req, res) => {
  const token = req.headers.authorization?.substring(7);
  
  if (!token) {
    return res.status(401).json({ valid: false });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.SSO_SECRET);
    
    // Check session
    const session = await SSOSession.findOne({
      token,
      expiresAt: { $gt: new Date() }
    });
    
    if (!session) {
      return res.json({ valid: false });
    }
    
    const user = await User.findById(decoded.userId);
    
    res.json({
      valid: true,
      user: {
        id: user.id,
        email: user.email
      }
    });
  } catch (error) {
    res.json({ valid: false });
  }
});

// Application A (uses SSO)
app.get('/auth/sso', (req, res) => {
  // Redirect to SSO provider
  res.redirect(`http://sso-provider.com/login?redirect=${encodeURIComponent('http://app-a.com/auth/sso/callback')}`);
});

app.get('/auth/sso/callback', async (req, res) => {
  const { token } = req.query;
  
  // Validate token with SSO provider
  const validationResponse = await fetch('http://sso-provider.com/sso/validate', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  
  const { valid, user } = await validationResponse.json();
  
  if (valid) {
    // Create local session
    req.session.userId = user.id;
    res.json({ message: 'Logged in via SSO', user });
  } else {
    res.status(401).json({ error: 'Invalid SSO token' });
  }
});

// ============================================
// SUMMARY
// ============================================

/**
 * SSO SUMMARY:
 * 
 * 1. What: Single login for multiple apps
 * 2. How: Central authentication provider
 * 3. Protocols: SAML, OIDC, CAS
 * 4. Benefits: Better UX, centralized auth
 * 5. Implementation: OIDC or custom SSO
 */