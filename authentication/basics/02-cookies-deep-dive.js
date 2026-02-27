/**
 * ============================================
 * COOKIES - DEEP DIVE
 * ============================================
 * 
 * 1. What are Cookies?
 * 2. How Cookies Work
 * 3. Setting Cookies
 * 4. Reading Cookies
 * 5. Cookie Attributes
 * 6. Cookie Security
 * 7. Where Cookies are Stored
 * 8. Cookie Examples
 */

const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();

app.use(cookieParser());

// ============================================
// 1. WHAT ARE COOKIES?
// ============================================

/**
 * COOKIES DEFINITION:
 * 
 * Cookies are small pieces of data stored in the user's browser.
 * They are sent with every HTTP request to the same domain.
 * 
 * Purpose:
 * - Maintain state between requests
 * - Store user preferences
 * - Track user sessions
 * - Remember login status
 * 
 * Characteristics:
 * - Stored in browser
 * - Sent automatically with requests
 * - Domain-specific
 * - Can be persistent or session-based
 */

/**
 * COOKIE STRUCTURE:
 * 
 * Name=Value; Path=/; Domain=.example.com; Expires=Date; Secure; HttpOnly; SameSite=Strict
 * 
 * Components:
 * - Name: Cookie identifier
 * - Value: Cookie data
 * - Path: Where cookie is valid
 * - Domain: Which domain can access
 * - Expires: When cookie expires
 * - Secure: HTTPS only
 * - HttpOnly: JavaScript cannot access
 * - SameSite: CSRF protection
 */

// ============================================
// 2. HOW COOKIES WORK
// ============================================

/**
 * COOKIE FLOW:
 * 
 * 1. Server sets cookie in response
 *    Set-Cookie: sessionId=abc123; HttpOnly
 * 
 * 2. Browser stores cookie
 *    Stored in browser's cookie storage
 * 
 * 3. Browser sends cookie with requests
 *    Cookie: sessionId=abc123
 * 
 * 4. Server reads cookie
 *    Access via req.cookies
 */

/**
 * DIAGRAM:
 * 
 * ┌─────────┐                    ┌─────────┐
 * │ Client  │                    │ Server  │
 * └────┬────┘                    └────┬────┘
 *      │ POST /login                  │
 *      ├─────────────────────────────>│
 *      │                              │ Verify credentials
 *      │                              │ Generate session
 *      │ Set-Cookie: sessionId=abc123 │
 *      │<─────────────────────────────┤
 *      │ Store cookie                 │
 *      │                              │
 *      │ GET /api/data                │
 *      │ Cookie: sessionId=abc123     │
 *      ├─────────────────────────────>│
 *      │                              │ Read cookie
 *      │                              │ Validate session
 *      │                              │ Return data
 *      │<─────────────────────────────┤
 */

// ============================================
// 3. SETTING COOKIES
// ============================================

/**
 * SET COOKIE IN EXPRESS
 */

// Basic cookie
app.get('/set-cookie', (req, res) => {
  res.cookie('username', 'john');
  res.json({ message: 'Cookie set' });
});

// Cookie with options
app.get('/set-cookie-options', (req, res) => {
  res.cookie('sessionId', 'abc123', {
    maxAge: 24 * 60 * 60 * 1000,  // 24 hours
    httpOnly: true,                // Not accessible via JavaScript
    secure: true,                  // HTTPS only
    sameSite: 'strict'             // CSRF protection
  });
  res.json({ message: 'Secure cookie set' });
});

// Cookie with expiration date
app.get('/set-cookie-expires', (req, res) => {
  const expiryDate = new Date();
  expiryDate.setDate(expiryDate.getDate() + 7); // 7 days from now
  
  res.cookie('preference', 'dark-mode', {
    expires: expiryDate,
    httpOnly: false  // Accessible via JavaScript
  });
  res.json({ message: 'Cookie with expiration set' });
});

// Multiple cookies
app.get('/set-multiple', (req, res) => {
  res.cookie('theme', 'dark');
  res.cookie('language', 'en');
  res.cookie('sessionId', 'abc123', { httpOnly: true });
  res.json({ message: 'Multiple cookies set' });
});

// ============================================
// 4. READING COOKIES
// ============================================

/**
 * READ COOKIES IN EXPRESS
 * 
 * Need: cookie-parser middleware
 * npm install cookie-parser
 */

// Read single cookie
app.get('/read-cookie', (req, res) => {
  const username = req.cookies.username;
  res.json({ username });
});

// Read all cookies
app.get('/read-all', (req, res) => {
  res.json({ cookies: req.cookies });
});

// Check if cookie exists
app.get('/check-cookie', (req, res) => {
  if (req.cookies.sessionId) {
    res.json({ authenticated: true });
  } else {
    res.json({ authenticated: false });
  }
});

// Read signed cookie
app.use(cookieParser('secret-key')); // Signed cookies

app.get('/set-signed', (req, res) => {
  res.cookie('user', 'john', { signed: true });
  res.json({ message: 'Signed cookie set' });
});

app.get('/read-signed', (req, res) => {
  const user = req.signedCookies.user;
  res.json({ user });
});

// ============================================
// 5. COOKIE ATTRIBUTES
// ============================================

/**
 * COOKIE ATTRIBUTES EXPLAINED:
 */

// maxAge: Cookie lifetime in milliseconds
res.cookie('session', 'abc123', {
  maxAge: 3600000  // 1 hour
});

// expires: Cookie expiration date
res.cookie('session', 'abc123', {
  expires: new Date('2024-12-31')
});

// httpOnly: Prevents JavaScript access
res.cookie('sessionId', 'abc123', {
  httpOnly: true  // Cannot be accessed via document.cookie
});

// secure: HTTPS only
res.cookie('sessionId', 'abc123', {
  secure: true  // Only sent over HTTPS
});

// sameSite: CSRF protection
res.cookie('sessionId', 'abc123', {
  sameSite: 'strict'   // Not sent with cross-site requests
  // sameSite: 'lax'   // Sent with top-level navigation
  // sameSite: 'none'  // Always sent (requires secure: true)
});

// path: Cookie path
res.cookie('sessionId', 'abc123', {
  path: '/api'  // Only sent for /api/* requests
});

// domain: Cookie domain
res.cookie('sessionId', 'abc123', {
  domain: '.example.com'  // Available for all subdomains
});

// ============================================
// 6. COOKIE SECURITY
// ============================================

/**
 * SECURE COOKIE PRACTICES:
 */

// Secure session cookie
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  // Verify credentials
  const user = await User.findOne({ email });
  const isValid = await bcrypt.compare(password, user.password);
  
  if (isValid) {
    // Generate session ID
    const sessionId = generateSessionId();
    
    // Store session in database
    await Session.create({ sessionId, userId: user.id });
    
    // Set secure cookie
    res.cookie('sessionId', sessionId, {
      httpOnly: true,      // Prevent XSS
      secure: true,        // HTTPS only
      sameSite: 'strict',  // CSRF protection
      maxAge: 24 * 60 * 60 * 1000  // 24 hours
    });
    
    res.json({ message: 'Logged in' });
  }
});

// Cookie security checklist
const secureCookie = {
  httpOnly: true,    // ✅ Prevent XSS attacks
  secure: true,      // ✅ HTTPS only
  sameSite: 'strict', // ✅ CSRF protection
  maxAge: 3600000,  // ✅ Set expiration
  signed: true       // ✅ Tamper-proof
};

// ============================================
// 7. WHERE COOKIES ARE STORED
// ============================================

/**
 * COOKIE STORAGE LOCATIONS:
 * 
 * Browser Storage:
 * - Chrome: ~/Library/Application Support/Google/Chrome/Cookies
 * - Firefox: ~/Library/Application Support/Firefox/Profiles/*/cookies.sqlite
 * - Safari: ~/Library/Cookies/Cookies.binarycookies
 * 
 * Storage Format:
 * - SQLite database (Chrome, Firefox)
 * - Binary format (Safari)
 * - In-memory (session cookies)
 * 
 * Access:
 * - Via browser DevTools (Application/Storage tab)
 * - Via JavaScript (if not httpOnly)
 * - Automatically sent with HTTP requests
 */

// Check cookie storage in browser
// DevTools → Application → Cookies → domain

// Access via JavaScript (if not httpOnly)
// document.cookie = "name=value; path=/; max-age=3600";

// ============================================
// 8. COOKIE EXAMPLES
// ============================================

/**
 * COMPLETE AUTHENTICATION WITH COOKIES
 */

// Login with cookie
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // Generate session
  const sessionId = crypto.randomBytes(32).toString('hex');
  
  // Store in database
  await Session.create({
    sessionId,
    userId: user.id,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
  });
  
  // Set cookie
  res.cookie('sessionId', sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 24 * 60 * 60 * 1000
  });
  
  res.json({ message: 'Logged in successfully' });
});

// Authenticate with cookie
const authenticateCookie = async (req, res, next) => {
  const sessionId = req.cookies.sessionId;
  
  if (!sessionId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  
  // Verify session
  const session = await Session.findOne({
    sessionId,
    expiresAt: { $gt: new Date() }
  });
  
  if (!session) {
    return res.status(401).json({ error: 'Invalid session' });
  }
  
  // Get user
  const user = await User.findById(session.userId);
  req.user = user;
  next();
};

// Protected route
app.get('/profile', authenticateCookie, (req, res) => {
  res.json({ user: req.user });
});

// Logout (clear cookie)
app.post('/logout', authenticateCookie, async (req, res) => {
  const sessionId = req.cookies.sessionId;
  
  // Delete session from database
  await Session.deleteOne({ sessionId });
  
  // Clear cookie
  res.clearCookie('sessionId');
  
  res.json({ message: 'Logged out' });
});

// ============================================
// SUMMARY
// ============================================

/**
 * COOKIES SUMMARY:
 * 
 * 1. What: Small data stored in browser
 * 2. How: Set by server, sent automatically
 * 3. Set: res.cookie(name, value, options)
 * 4. Read: req.cookies (with cookie-parser)
 * 5. Attributes: maxAge, httpOnly, secure, sameSite
 * 6. Security: httpOnly, secure, sameSite, signed
 * 7. Storage: Browser cookie storage
 * 8. Use: Sessions, preferences, tracking
 */