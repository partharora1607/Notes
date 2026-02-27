/**
 * ============================================
 * SECURITY
 * ============================================
 * 
 * This file covers:
 * - XSS prevention
 * - CSRF basics
 * - Secure headers
 * - Auth token storage
 * - API security
 */

// ============================================
// 1. XSS PREVENTION
// ============================================

class Security {
  static xssPrevention() {
    return {
      automatic: 'Next.js escapes content by default',
      dangerousHTML: `// ❌ BAD
<div dangerouslySetInnerHTML={{ __html: userInput }} />

// ✅ GOOD
<div>{userInput}</div> // Automatically escaped`,
      sanitization: 'Sanitize user input before rendering'
    };
  }

  static secureHeaders() {
    return `// next.config.js
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  }
];

module.exports = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders
      }
    ];
  }
};`;
  }

  static tokenStorage() {
    return {
      server: 'Store tokens in httpOnly cookies (secure)',
      client: 'Avoid localStorage for sensitive tokens',
      bestPractice: 'Use NextAuth.js or similar for token management'
    };
  }
}

export { Security };
