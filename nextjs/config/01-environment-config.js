/**
 * ============================================
 * ENVIRONMENT & CONFIG
 * ============================================
 * 
 * This file covers:
 * - Environment variables
 * - next.config.js
 * - Runtime configs
 * - Build vs runtime env
 */

// ============================================
// 1. ENVIRONMENT VARIABLES
// ============================================

class EnvironmentVariables {
  static appRouter() {
    return {
      server: `// Server Components, API routes
// .env.local
DATABASE_URL=postgresql://...
API_KEY=secret123

// Usage
const dbUrl = process.env.DATABASE_URL;`,
      client: `// Client Components (need NEXT_PUBLIC_ prefix)
// .env.local
NEXT_PUBLIC_API_URL=https://api.example.com

// Usage
const apiUrl = process.env.NEXT_PUBLIC_API_URL;`
    };
  }

  static types = {
    '.env.local': 'Local development (gitignored)',
    '.env.development': 'Development environment',
    '.env.production': 'Production environment',
    '.env': 'Default (all environments)'
  };
}

// ============================================
// 2. NEXT.CONFIG.JS
// ============================================

class NextConfig {
  static example() {
    return `// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['example.com'],
  },
  env: {
    CUSTOM_KEY: 'value'
  },
  async redirects() {
    return [
      {
        source: '/old',
        destination: '/new',
        permanent: true
      }
    ];
  },
  async rewrites() {
    return [
      {
        source: '/api/proxy/:path*',
        destination: 'https://api.example.com/:path*'
      }
    ];
  }
};

module.exports = nextConfig;`;
  }
}

export { EnvironmentVariables, NextConfig };
