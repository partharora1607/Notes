/**
 * ============================================
 * SECURITY DEEP DIVE - BACKEND
 * ============================================
 * 
 * This file covers:
 * - CORS (Cross-Origin Resource Sharing)
 * - CSRF (Cross-Site Request Forgery)
 * - XSS (Cross-Site Scripting)
 * - SQL Injection prevention
 * - Input validation and sanitization
 * - Authentication security
 * - Password hashing
 * - Secure headers
 * - API security best practices
 */

// ============================================
// 1. CORS (CROSS-ORIGIN RESOURCE SHARING)
// ============================================

/**
 * CORS: Allows web pages to make requests to different domain
 * 
 * Why needed: Browser same-origin policy blocks cross-origin requests
 * 
 * Security: Must be configured properly
 */

class CORSSecurity {
  // Basic CORS setup
  static basicCORS() {
    const cors = require('cors');
    
    return {
      // Allow all origins (NOT for production)
      allowAll: cors(),
      
      // Allow specific origins
      allowSpecific: cors({
        origin: 'https://example.com',
        credentials: true
      }),
      
      // Allow multiple origins
      allowMultiple: cors({
        origin: ['https://example.com', 'https://app.example.com'],
        credentials: true
      }),
      
      // Dynamic origin (check against whitelist)
      dynamicOrigin: cors({
        origin: (origin, callback) => {
          const allowedOrigins = [
            'https://example.com',
            'https://app.example.com'
          ];
          
          if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
          } else {
            callback(new Error('Not allowed by CORS'));
          }
        },
        credentials: true
      })
    };
  }

  // CORS with Express
  static expressCORS() {
    return {
      setup: `
const express = require('express');
const cors = require('cors');
const app = express();

// Global CORS
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS.split(','),
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Route-specific CORS
app.get('/api/public', cors(), (req, res) => {
  res.json({ message: 'Public endpoint' });
});`
    };
  }
}

// ============================================
// 2. CSRF (CROSS-SITE REQUEST FORGERY)
// ============================================

/**
 * CSRF: Attack where user is tricked into making unwanted requests
 * 
 * Prevention:
 * - CSRF tokens
 * - SameSite cookies
 * - Origin/Referer checking
 */

class CSRFProtection {
  // CSRF token implementation
  static csrfToken() {
    const csrf = require('csurf');
    const cookieParser = require('cookie-parser');
    
    return {
      setup: `
const csrfProtection = csrf({ cookie: true });

app.use(cookieParser());
app.use(csrfProtection);

// Get CSRF token
app.get('/api/csrf-token', (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

// Protected route
app.post('/api/users', (req, res) => {
  // CSRF token automatically validated
  res.json({ success: true });
});`,
      clientSide: `
// Client sends CSRF token in header
fetch('/api/users', {
  method: 'POST',
  headers: {
    'X-CSRF-Token': csrfToken, // From /api/csrf-token
    'Content-Type': 'application/json'
  },
  credentials: 'include',
  body: JSON.stringify(data)
});`
    };
  }

  // SameSite cookies
  static sameSiteCookies() {
    return {
      setup: `
app.use(session({
  cookie: {
    sameSite: 'strict', // or 'lax'
    secure: true,       // HTTPS only
    httpOnly: true     // Not accessible via JavaScript
  }
}));`
    };
  }
}

// ============================================
// 3. XSS (CROSS-SITE SCRIPTING)
// ============================================

/**
 * XSS: Injecting malicious scripts into web pages
 * 
 * Types:
 * - Stored XSS (in database)
 * - Reflected XSS (in URL/response)
 * - DOM-based XSS (in client-side)
 * 
 * Prevention:
 * - Input sanitization
 * - Output encoding
 * - Content Security Policy
 */

class XSSProtection {
  // Input sanitization
  static sanitizeInput() {
    const validator = require('validator');
    const xss = require('xss');
    
    return {
      sanitize: `
function sanitizeInput(input) {
  // Remove HTML tags
  let sanitized = validator.escape(input);
  
  // Additional XSS protection
  sanitized = xss(sanitized, {
    whiteList: {}, // No HTML allowed
    stripIgnoreTag: true
  });
  
  return sanitized;
}

// Usage
const userInput = req.body.comment;
const safe = sanitizeInput(userInput);`
    };
  }

  // Output encoding
  static outputEncoding() {
    return {
      note: 'Always encode user input when rendering',
      example: `
// ❌ BAD
res.send(\`<div>\${userInput}</div>\`);

// ✅ GOOD
const encoded = escapeHtml(userInput);
res.send(\`<div>\${encoded}</div>\`);`
    };
  }

  // Content Security Policy
  static contentSecurityPolicy() {
    const helmet = require('helmet');
    
    return {
      setup: `
app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'", "'unsafe-inline'"],
    styleSrc: ["'self'", "'unsafe-inline'"],
    imgSrc: ["'self'", "data:", "https:"],
    connectSrc: ["'self'"],
    fontSrc: ["'self'"],
    objectSrc: ["'none'"],
    mediaSrc: ["'self'"],
    frameSrc: ["'none'"]
  }
}));`
    };
  }
}

// ============================================
// 4. SQL INJECTION PREVENTION
// ============================================

/**
 * SQL Injection: Injecting malicious SQL code
 * 
 * Prevention:
 * - Parameterized queries
 * - ORM/ODM (Mongoose, Prisma)
 * - Input validation
 * - Least privilege
 */

class SQLInjectionPrevention {
  // Parameterized queries
  static parameterizedQueries() {
    return {
      // ❌ BAD (vulnerable)
      bad: `
const query = \`SELECT * FROM users WHERE email = '\${email}'\`;
// If email = "admin@example.com' OR '1'='1"
// Becomes: SELECT * FROM users WHERE email = 'admin@example.com' OR '1'='1'
`,
      // ✅ GOOD (safe)
      good: `
// Using parameterized queries
const query = 'SELECT * FROM users WHERE email = ?';
db.query(query, [email]);

// Or with Prisma
const user = await prisma.user.findUnique({
  where: { email: email }
});

// Or with Mongoose
const user = await User.findOne({ email: email });`
    };
  }

  // Input validation
  static inputValidation() {
    return {
      example: `
function validateEmail(email) {
  // Check format
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Invalid email format');
  }
  
  // Check length
  if (email.length > 255) {
    throw new Error('Email too long');
  }
  
  // Check for SQL injection patterns
  const dangerousPatterns = [
    /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|EXECUTE)\b)/i,
    /('|(\\-\\-)|(;)|(\/\*)|(\*\/)|(\+)|(\|)|(\&)|(\%))/i
  ];
  
  for (const pattern of dangerousPatterns) {
    if (pattern.test(email)) {
      throw new Error('Invalid characters in email');
    }
  }
  
  return true;
}`
    };
  }
}

// ============================================
// 5. INPUT VALIDATION AND SANITIZATION
// ============================================

class InputValidation {
  // Using validator library
  static validatorLibrary() {
    const validator = require('validator');
    
    return {
      email: validator.isEmail(email),
      url: validator.isURL(url),
      phone: validator.isMobilePhone(phone, 'en-US'),
      length: validator.isLength(input, { min: 3, max: 50 }),
      alphanumeric: validator.isAlphanumeric(input),
      sanitize: validator.escape(input)
    };
  }

  // Custom validation middleware
  static validationMiddleware() {
    return {
      example: `
const { body, validationResult } = require('express-validator');

// Validation rules
const validateUser = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Invalid email'),
  body('password')
    .isLength({ min: 8 })
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)/)
    .withMessage('Password must be 8+ chars with uppercase, lowercase, and number'),
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .escape()
    .withMessage('Name must be 2-50 characters')
];

// Use in route
app.post('/api/users', validateUser, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  
  // Process valid input
});`
    };
  }
}

// ============================================
// 6. PASSWORD SECURITY
// ============================================

class PasswordSecurity {
  // Password hashing with bcrypt
  static passwordHashing() {
    const bcrypt = require('bcrypt');
    
    return {
      hash: `
async function hashPassword(password) {
  const saltRounds = 10;
  const hash = await bcrypt.hash(password, saltRounds);
  return hash;
}

// Usage
const hashedPassword = await hashPassword('userPassword123');`,
      verify: `
async function verifyPassword(password, hash) {
  const isValid = await bcrypt.compare(password, hash);
  return isValid;
}

// Usage
const isValid = await verifyPassword('userPassword123', storedHash);`
    };
  }

  // Password requirements
  static passwordRequirements() {
    return {
      pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
      requirements: [
        'At least 8 characters',
        'At least one uppercase letter',
        'At least one lowercase letter',
        'At least one number',
        'At least one special character'
      ]
    };
  }
}

// ============================================
// 7. SECURE HEADERS
// ============================================

class SecureHeaders {
  // Using Helmet.js
  static helmetSetup() {
    const helmet = require('helmet');
    
    return {
      basic: `
app.use(helmet());`,
      custom: `
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"]
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));`
    };
  }

  // Manual headers
  static manualHeaders() {
    return {
      setup: `
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});`
    };
  }
}

// ============================================
// 8. AUTHENTICATION SECURITY
// ============================================

class AuthenticationSecurity {
  // JWT security
  static jwtSecurity() {
    return {
      bestPractices: [
        'Use strong secret key',
        'Set appropriate expiration',
        'Use httpOnly cookies when possible',
        'Implement token refresh',
        'Validate token on every request',
        'Blacklist compromised tokens'
      ],
      implementation: `
const jwt = require('jsonwebtoken');

// Generate token
function generateToken(userId) {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: '15m' } // Short expiration
  );
}

// Verify token
function verifyToken(token) {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    throw new Error('Invalid token');
  }
}`
    };
  }

  // Session security
  static sessionSecurity() {
    return {
      setup: `
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: true,        // HTTPS only
    httpOnly: true,      // Not accessible via JavaScript
    sameSite: 'strict',  // CSRF protection
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));`
    };
  }
}

// ============================================
// 9. API SECURITY BEST PRACTICES
// ============================================

class APISecurityBestPractices {
  static practices() {
    return {
      authentication: [
        'Require authentication for all endpoints (except public)',
        'Use JWT or session-based auth',
        'Implement token refresh',
        'Validate tokens on every request'
      ],
      authorization: [
        'Check permissions for each request',
        'Use RBAC (Role-Based Access Control)',
        'Implement resource-level permissions',
        'Log all authorization failures'
      ],
      inputValidation: [
        'Validate all input',
        'Sanitize user input',
        'Use whitelist validation',
        'Limit input size'
      ],
      rateLimiting: [
        'Implement rate limiting',
        'Different limits for different endpoints',
        'Return 429 status code',
        'Log rate limit violations'
      ],
      errorHandling: [
        'Don\'t expose sensitive info in errors',
        'Use generic error messages',
        'Log detailed errors server-side',
        'Return consistent error format'
      ],
      dataProtection: [
        'Encrypt sensitive data',
        'Use HTTPS only',
        'Don\'t log passwords or tokens',
        'Implement data retention policies'
      ]
    };
  }
}

// ============================================
// 10. SECURITY CHECKLIST
// ============================================

class SecurityChecklist {
  static checklist() {
    return {
      authentication: [
        '✅ Strong password requirements',
        '✅ Password hashing (bcrypt)',
        '✅ JWT with expiration',
        '✅ Token refresh mechanism',
        '✅ Secure cookie settings'
      ],
      authorization: [
        '✅ Role-based access control',
        '✅ Permission checks',
        '✅ Resource-level authorization',
        '✅ Admin-only endpoints protected'
      ],
      inputValidation: [
        '✅ All inputs validated',
        '✅ Input sanitization',
        '✅ SQL injection prevention',
        '✅ XSS prevention',
        '✅ File upload validation'
      ],
      headers: [
        '✅ CORS configured properly',
        '✅ Security headers (Helmet)',
        '✅ Content Security Policy',
        '✅ HSTS enabled'
      ],
      general: [
        '✅ HTTPS only',
        '✅ Rate limiting',
        '✅ Error handling (no sensitive info)',
        '✅ Logging and monitoring',
        '✅ Environment variables for secrets',
        '✅ Regular security updates'
      ]
    };
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * SECURITY BEST PRACTICES:
 * 
 * 1. CORS: Configure properly, don't allow all origins
 * 2. CSRF: Use tokens, SameSite cookies
 * 3. XSS: Sanitize input, encode output, CSP
 * 4. SQL Injection: Parameterized queries, ORM
 * 5. Input Validation: Validate and sanitize all input
 * 6. Password Security: Hash with bcrypt, strong requirements
 * 7. Secure Headers: Use Helmet, set security headers
 * 8. Authentication: JWT with expiration, secure storage
 * 9. Rate Limiting: Prevent abuse
 * 10. Error Handling: Don't expose sensitive info
 */

module.exports = {
  CORSSecurity,
  CSRFProtection,
  XSSProtection,
  SQLInjectionPrevention,
  InputValidation,
  PasswordSecurity,
  SecureHeaders,
  AuthenticationSecurity,
  APISecurityBestPractices,
  SecurityChecklist
};
