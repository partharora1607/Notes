/**
 * ============================================
 * AUTHENTICATION & AUTHORIZATION
 * ============================================
 * 
 * This file covers:
 * - NextAuth.js (Auth.js)
 * - Session vs JWT
 * - OAuth providers
 * - Protected routes
 * - Middleware-based auth
 */

// ============================================
// 1. NEXTAUTH.JS SETUP
// ============================================

class NextAuthSetup {
  static installation() {
    return {
      command: 'npm install next-auth',
      version: 'NextAuth.js v4 (or Auth.js v5)'
    };
  }

  static basicSetup() {
    return `// app/api/auth/[...nextauth]/route.js
import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET
    })
  ],
  pages: {
    signIn: '/auth/signin',
    error: '/auth/error'
  }
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };`;
  }
}

// ============================================
// 2. SESSION vs JWT
// ============================================

class SessionVsJWT {
  static session() {
    return {
      type: 'Database session',
      storage: 'Stored in database',
      security: 'More secure',
      useCase: 'When you need to revoke sessions',
      config: `session: {
  strategy: 'database',
  maxAge: 30 * 24 * 60 * 60 // 30 days
}`
    };
  }

  static jwt() {
    return {
      type: 'JWT token',
      storage: 'Stored in cookie',
      security: 'Less secure (can\'t revoke easily)',
      useCase: 'Stateless auth, simpler setup',
      config: `session: {
  strategy: 'jwt',
  maxAge: 30 * 24 * 60 * 60
}`
    };
  }
}

// ============================================
// 3. PROTECTED ROUTES
// ============================================

class ProtectedRoutes {
  // Middleware approach
  static middleware() {
    return `// middleware.js
import { withAuth } from 'next-auth/middleware';

export default withAuth({
  pages: {
    signIn: '/auth/signin'
  }
});

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*']
};`;
  }

  // Server Component approach
  static serverComponent() {
    return `// app/dashboard/page.js
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';

export default async function Dashboard() {
  const session = await getServerSession();
  
  if (!session) {
    redirect('/auth/signin');
  }
  
  return <div>Dashboard</div>;
}`;
  }

  // Client Component approach
  static clientComponent() {
    return `// components/ProtectedContent.jsx
'use client';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function ProtectedContent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  if (status === 'loading') {
    return <div>Loading...</div>;
  }
  
  if (!session) {
    router.push('/auth/signin');
    return null;
  }
  
  return <div>Protected Content</div>;
}`;
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. NextAuth.js: Popular auth library for Next.js
 * 2. Session: Database-stored, more secure
 * 3. JWT: Token-based, stateless
 * 4. Protect routes: Middleware, Server Component, or Client Component
 * 5. OAuth: Google, GitHub, etc.
 */

export {
  NextAuthSetup,
  SessionVsJWT,
  ProtectedRoutes
};
