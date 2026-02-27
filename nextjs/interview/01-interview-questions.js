/**
 * ============================================
 * NEXT.JS INTERVIEW QUESTIONS
 * ============================================
 * 
 * Common SDE-1 interview questions with answers
 */

class NextJSInterviewQuestions {
  static questions = {
    'Why Next.js over React?': {
      answer: `Next.js provides:
- Server-side rendering (better SEO)
- File-based routing (no manual setup)
- API routes (full-stack capability)
- Built-in optimizations (images, fonts)
- Better performance (SSR, SSG, ISR)
- Production-ready features

Use React for SPAs, Next.js for websites/apps needing SEO.`
    },
    'Server Components vs Client Components?': {
      answer: `Server Components (default):
- Rendered on server
- Can fetch data directly
- No JavaScript sent to client
- Better performance
- Cannot use hooks, event handlers

Client Components ("use client"):
- Rendered on client
- Can use hooks, event handlers
- Interactive components
- JavaScript sent to client

Use Server by default, add Client only when needed.`
    },
    'SSR vs SSG vs ISR?': {
      answer: `SSR (Server-Side Rendering):
- Rendered on each request
- Fresh data always
- Good for dynamic, user-specific content
- Slower response time

SSG (Static Site Generation):
- Rendered at build time
- Fastest performance
- Good for blogs, docs, marketing sites
- Content must be known at build

ISR (Incremental Static Regeneration):
- Rendered at build + revalidated
- Best of both worlds
- Good for content sites
- Revalidates after time interval`
    },
    'How caching works in App Router?': {
      answer: `fetch() is cached by default:
- Cached indefinitely (force-cache)
- Use cache: 'no-store' for dynamic
- Use revalidate for ISR
- Can revalidate on-demand or by tag

Static rendering: fetch() cached
Dynamic rendering: cache: 'no-store' or dynamic functions`
    },
    'How authentication works in Next.js?': {
      answer: `Options:
1. NextAuth.js (Auth.js) - Popular library
2. Middleware-based auth
3. Server Component checks
4. API route authentication

Common pattern:
- Middleware checks auth
- Protected routes redirect if not authenticated
- Server Components check session
- API routes verify tokens`
    },
    'When to use API routes vs Server Actions?': {
      answer: `API Routes:
- External APIs (REST endpoints)
- Third-party integrations
- Need HTTP methods (GET, POST, etc.)
- Public endpoints

Server Actions:
- Form submissions
- Mutations
- Simpler (no API route needed)
- Better DX (type-safe)
- Automatic revalidation

Use Server Actions for forms/mutations, API routes for external APIs.`
    },
    'How Next.js improves SEO?': {
      answer: `1. Server-side rendering (content in HTML)
2. Static site generation (pre-rendered)
3. Metadata API (title, description, OG tags)
4. Automatic sitemap generation
5. Fast page loads (better Core Web Vitals)
6. Proper HTML structure

vs React SPA: Content loaded client-side (poor SEO)`
    }
  };
}

export { NextJSInterviewQuestions };
