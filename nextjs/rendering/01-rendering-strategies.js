/**
 * ============================================
 * RENDERING STRATEGIES - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - CSR vs SSR vs SSG vs ISR
 * - When to use each
 * - fetch() caching behavior
 * - Static vs dynamic rendering
 * - Streaming & Suspense
 * - Partial rendering
 */

// ============================================
// 1. RENDERING COMPARISON
// ============================================

class RenderingComparison {
  static comparison = {
    CSR: {
      rendering: 'Client (browser)',
      when: 'After page loads',
      data: 'Fetched on client',
      seo: 'Poor',
      speed: 'Slow initial load',
      useCase: 'SPAs, dashboards',
      caching: 'No server caching'
    },
    SSR: {
      rendering: 'Server (per request)',
      when: 'On each request',
      data: 'Fetched on server',
      seo: 'Excellent',
      speed: 'Fast initial load',
      useCase: 'Dynamic content, user data',
      caching: 'No caching (fresh each time)'
    },
    SSG: {
      rendering: 'Server (build time)',
      when: 'At build time',
      data: 'Fetched at build',
      seo: 'Excellent',
      speed: 'Fastest',
      useCase: 'Blogs, docs, marketing',
      caching: 'Fully cached (static files)'
    },
    ISR: {
      rendering: 'Server (build + revalidate)',
      when: 'Build time + on-demand',
      data: 'Fetched at build, revalidated',
      seo: 'Excellent',
      speed: 'Fast (serves cached)',
      useCase: 'Content sites, products',
      caching: 'Cached with revalidation'
    }
  };

  static decisionTree() {
    return {
      question1: 'Does content change per user?',
      yes: 'Use SSR',
      no: {
        question2: 'Does content change frequently?',
        yes: {
          question3: 'How frequently?',
          'Real-time': 'Use SSR',
          'Every few minutes': 'Use ISR (short revalidate)',
          'Hourly/daily': 'Use ISR (longer revalidate)'
        },
        no: 'Use SSG'
      }
    };
  }
}

// ============================================
// 2. FETCH() CACHING BEHAVIOR (APP ROUTER)
// ============================================

class FetchCaching {
  // Default behavior (cached)
  static defaultCaching() {
    return `// App Router - fetch() is cached by default
export default async function Page() {
  // This is cached (default)
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();
  
  return <div>{data.content}</div>;
}`;
  }

  // No caching
  static noCaching() {
    return `// Force no cache
export default async function Page() {
  const res = await fetch('https://api.example.com/data', {
    cache: 'no-store' // Don't cache
  });
  const data = await res.json();
  
  return <div>{data.content}</div>;
}`;
  }

  // Revalidate
  static revalidate() {
    return `// Revalidate after time
export default async function Page() {
  const res = await fetch('https://api.example.com/data', {
    next: { revalidate: 3600 } // Revalidate every hour
  });
  const data = await res.json();
  
  return <div>{data.content}</div>;
}

// Or at page level
export const revalidate = 3600; // Revalidate every hour`;
  }

  // Force cache
  static forceCache() {
    return `// Force cache (default, but explicit)
const res = await fetch('https://api.example.com/data', {
  cache: 'force-cache' // Cache indefinitely
});`;
  }

  static cachingOptions = {
    'default': 'Cached (same as force-cache)',
    'force-cache': 'Cache indefinitely',
    'no-store': 'Don\'t cache, always fetch fresh',
    'only-if-cached': 'Only use cache, don\'t fetch',
    'revalidate': 'Cache with revalidation time'
  };
}

// ============================================
// 3. STATIC vs DYNAMIC RENDERING
// ============================================

class StaticVsDynamic {
  static staticRendering() {
    return {
      definition: 'Page rendered at build time',
      characteristics: [
        'No dynamic data',
        'Or data fetched at build time',
        'Same HTML for all users',
        'Fastest performance'
      ],
      howTo: `// Static by default in App Router
export default async function Page() {
  const data = await fetch('https://api.example.com/data');
  // This is static (cached fetch)
  
  return <div>{data.content}</div>;
}`
    };
  }

  static dynamicRendering() {
    return {
      definition: 'Page rendered on each request',
      characteristics: [
        'Dynamic data per request',
        'User-specific content',
        'Real-time data',
        'Slower but fresh'
      ],
      howTo: `// Force dynamic rendering
export const dynamic = 'force-dynamic';

export default async function Page() {
  const data = await fetch('https://api.example.com/data', {
    cache: 'no-store' // Don't cache
  });
  
  return <div>{data.content}</div>;
}

// Or use dynamic functions
export default async function Page({ searchParams }) {
  // Using searchParams makes it dynamic
  const data = await fetch(\`https://api.example.com/data?q=\${searchParams.q}\`);
  
  return <div>{data.content}</div>;
}`
    };
  }

  static dynamicFunctions = [
    'cookies() - Access cookies',
    'headers() - Access headers',
    'searchParams - URL search params',
    'Using any of these makes route dynamic'
  ];
}

// ============================================
// 4. STREAMING & SUSPENSE
// ============================================

class StreamingSuspense {
  static explain() {
    return {
      definition: 'Stream HTML as it\'s generated',
      benefit: 'Show content progressively (faster perceived load)',
      howItWorks: [
        '1. Server starts rendering',
        '2. HTML streams to client as ready',
        '3. Client displays content progressively',
        '4. Page becomes interactive faster'
      ]
    };
  }

  static suspenseExample() {
    return `// app/page.js
import { Suspense } from 'react';

export default function Page() {
  return (
    <div>
      <h1>Home</h1>
      <Suspense fallback={<div>Loading posts...</div>}>
        <Posts />
      </Suspense>
      <Suspense fallback={<div>Loading users...</div>}>
        <Users />
      </Suspense>
    </div>
  );
}

async function Posts() {
  const posts = await fetch('https://api.example.com/posts');
  const data = await posts.json();
  return <div>{data.map(p => <div key={p.id}>{p.title}</div>)}</div>;
}

async function Users() {
  const users = await fetch('https://api.example.com/users');
  const data = await users.json();
  return <div>{data.map(u => <div key={u.id}>{u.name}</div>)}</div>;
}`;
  }

  static loadingFile() {
    return `// app/dashboard/loading.js
// Automatically wraps page in Suspense
export default function Loading() {
  return <div>Loading dashboard...</div>;
}

// app/dashboard/page.js
export default async function Dashboard() {
  const data = await fetch('https://api.example.com/data');
  // Loading.js shown while fetching
  return <div>{data.content}</div>;
}`;
  }
}

// ============================================
// 5. PARTIAL PRERENDERING
// ============================================

class PartialPrerendering {
  static explain() {
    return {
      definition: 'Prerender static parts, stream dynamic parts',
      benefit: 'Best of both worlds (fast static + fresh dynamic)',
      howItWorks: [
        '1. Static parts rendered at build time',
        '2. Dynamic parts streamed on request',
        '3. Fast initial load + fresh content'
      ],
      example: `// Static shell + dynamic content
export default function Page() {
  return (
    <div>
      {/* Static - prerendered */}
      <Header />
      <Navigation />
      
      {/* Dynamic - streamed */}
      <Suspense fallback={<div>Loading...</div>}>
        <DynamicContent />
      </Suspense>
    </div>
  );
}`
    };
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. CSR: Client-side, poor SEO, slow initial load
 * 2. SSR: Server per request, excellent SEO, fresh data
 * 3. SSG: Build time, fastest, excellent SEO, static content
 * 4. ISR: Build + revalidate, best for content sites
 * 5. fetch() caching: Default cached, use cache: 'no-store' for dynamic
 * 6. Streaming: Progressive rendering with Suspense
 * 7. Choose strategy based on content type and update frequency
 */

export {
  RenderingComparison,
  FetchCaching,
  StaticVsDynamic,
  StreamingSuspense,
  PartialPrerendering
};
