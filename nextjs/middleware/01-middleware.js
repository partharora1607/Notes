/**
 * ============================================
 * MIDDLEWARE
 * ============================================
 * 
 * This file covers:
 * - Middleware basics
 * - Auth checks
 * - Redirects & rewrites
 * - Request headers modification
 * - Rate limiting (basic)
 */

// ============================================
// 1. MIDDLEWARE BASICS
// ============================================

class MiddlewareBasics {
  static basicMiddleware() {
    return `// middleware.js (root)
import { NextResponse } from 'next/server';

export function middleware(request) {
  // Run before request completes
  console.log('Middleware running');
  
  return NextResponse.next();
}

export const config = {
  matcher: '/dashboard/:path*'
};`;
  }

  static authCheck() {
    return `// middleware.js
import { NextResponse } from 'next/server';

export function middleware(request) {
  const token = request.cookies.get('token');
  
  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  return NextResponse.next();
}`;
  }

  static redirects() {
    return `// middleware.js
export function middleware(request) {
  // Redirect
  if (request.nextUrl.pathname === '/old') {
    return NextResponse.redirect(new URL('/new', request.url));
  }
  
  // Rewrite (URL stays same, content changes)
  if (request.nextUrl.pathname === '/blog') {
    return NextResponse.rewrite(new URL('/posts', request.url));
  }
  
  return NextResponse.next();
}`;
  }

  static headers() {
    return `// middleware.js
export function middleware(request) {
  const response = NextResponse.next();
  
  // Add custom header
  response.headers.set('x-custom-header', 'value');
  
  // Modify request header
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-user-id', '123');
  
  return NextResponse.next({
    request: {
      headers: requestHeaders
    }
  });
}`;
  }
}

export { MiddlewareBasics };
