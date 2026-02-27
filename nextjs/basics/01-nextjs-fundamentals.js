/**
 * ============================================
 * NEXT.JS FUNDAMENTALS - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - What is Next.js & why use it over React
 * - Next.js architecture
 * - File-based routing
 * - Pages Router vs App Router
 * - Server-side rendering (SSR) vs Client-side rendering (CSR)
 * - Static Site Generation (SSG)
 * - Incremental Static Regeneration (ISR)
 * - Hydration
 */

// ============================================
// 1. WHAT IS NEXT.JS & WHY USE IT OVER REACT
// ============================================

/**
 * NEXT.JS: Full-stack React framework
 * 
 * Built by: Vercel
 * 
 * Key Features:
 * - Server-side rendering (SSR)
 * - Static site generation (SSG)
 * - File-based routing
 * - API routes
 * - Image optimization
 * - Built-in CSS support
 * - Automatic code splitting
 */

class NextJSConcept {
  static whatIsNextJS() {
    return {
      definition: 'Full-stack React framework for production',
      builtOn: 'React',
      createdBy: 'Vercel',
      purpose: 'Build fast, SEO-friendly, full-stack React applications'
    };
  }

  static whyNextJSOverReact() {
    return {
      react: {
        rendering: 'Client-side only (CSR)',
        routing: 'Need React Router (manual setup)',
        api: 'Need separate backend',
        seo: 'Poor SEO (content loaded client-side)',
        performance: 'Slower initial load',
        useCase: 'SPAs, dashboards, admin panels'
      },
      nextjs: {
        rendering: 'SSR, SSG, ISR, CSR (all options)',
        routing: 'File-based routing (automatic)',
        api: 'Built-in API routes',
        seo: 'Excellent SEO (server-rendered)',
        performance: 'Faster initial load, better Core Web Vitals',
        useCase: 'Websites, blogs, e-commerce, marketing sites'
      }
    };
  }

  static whenToUse() {
    return {
      useNextJS: [
        'Need SEO (marketing sites, blogs)',
        'Want SSR/SSG',
        'Need API routes',
        'Want file-based routing',
        'Building full-stack app',
        'Need better performance'
      ],
      useReact: [
        'Building SPA',
        'Admin panels',
        'Dashboards',
        'Don\'t need SEO',
        'Want full control over routing'
      ]
    };
  }
}

// ============================================
// 2. NEXT.JS ARCHITECTURE
// ============================================

class NextJSArchitecture {
  static architecture() {
    return {
      layers: {
        routing: 'File-based routing system',
        rendering: 'Multiple rendering strategies',
        api: 'API routes for backend',
        optimization: 'Built-in optimizations (images, fonts, scripts)',
        build: 'Production-ready builds'
      },
      components: {
        pages: 'Route components',
        layouts: 'Shared layouts',
        components: 'Reusable UI components',
        api: 'Backend API endpoints',
        middleware: 'Request/response middleware'
      }
    };
  }

  static requestFlow() {
    return {
      step1: 'Request comes to Next.js server',
      step2: 'Middleware processes request',
      step3: 'Route matched (file-based routing)',
      step4: 'Rendering strategy determined (SSR/SSG/CSR)',
      step5: 'Data fetched (if needed)',
      step6: 'Component rendered',
      step7: 'HTML sent to client',
      step8: 'Hydration on client (if needed)'
    };
  }
}

// ============================================
// 3. FILE-BASED ROUTING
// ============================================

/**
 * FILE-BASED ROUTING: Routes defined by file structure
 * 
 * No need to configure routes manually!
 */

class FileBasedRouting {
  // Pages Router example
  static pagesRouterStructure() {
    return {
      structure: `pages/
├── index.js          → / (home)
├── about.js          → /about
├── blog/
│   ├── index.js      → /blog
│   └── [id].js       → /blog/:id (dynamic)
├── api/
│   └── users.js      → /api/users
└── _app.js           → App wrapper`,
      explanation: 'File structure automatically creates routes'
    };
  }

  // App Router example
  static appRouterStructure() {
    return {
      structure: `app/
├── page.js           → / (home)
├── layout.js         → Root layout
├── about/
│   └── page.js       → /about
├── blog/
│   ├── page.js       → /blog
│   └── [id]/
│       └── page.js   → /blog/:id
└── api/
    └── users/
        └── route.js  → /api/users`,
      explanation: 'App Router uses folder structure with special files'
    };
  }

  static benefits = [
    'No route configuration needed',
    'Intuitive file structure',
    'Easy to understand',
    'Automatic code splitting',
    'Type-safe routing (with TypeScript)'
  ];
}

// ============================================
// 4. PAGES ROUTER vs APP ROUTER
// ============================================

class PagesVsAppRouter {
  static comparison = {
    pagesRouter: {
      version: 'Next.js 12 and earlier (still supported)',
      structure: 'pages/ directory',
      dataFetching: 'getStaticProps, getServerSideProps',
      routing: 'File-based in pages/',
      layouts: 'Custom _app.js',
      features: [
        'Mature, stable',
        'Large ecosystem',
        'Well-documented',
        'Many examples'
      ],
      useCase: 'Existing projects, simpler apps'
    },
    appRouter: {
      version: 'Next.js 13+ (recommended)',
      structure: 'app/ directory',
      dataFetching: 'async Server Components, fetch()',
      routing: 'File-based in app/',
      layouts: 'layout.js files',
      features: [
        'Server Components',
        'Streaming',
        'Suspense',
        'Better performance',
        'Modern React features'
      ],
      useCase: 'New projects, modern apps'
    }
  };

  static whenToUse() {
    return {
      pagesRouter: [
        'Existing Next.js projects',
        'Need getStaticProps/getServerSideProps',
        'Team familiar with Pages Router',
        'Using libraries not yet compatible with App Router'
      ],
      appRouter: {
        when: [
          'Starting new project',
          'Want Server Components',
          'Need streaming',
          'Want latest features',
          'Building modern app'
        ],
        recommendation: 'Use App Router for new projects (Next.js 13+)'
      }
    };
  }
}

// ============================================
// 5. RENDERING STRATEGIES
// ============================================

/**
 * CLIENT-SIDE RENDERING (CSR)
 * 
 * Rendering: Browser (client)
 * When: After page loads
 * SEO: Poor (content not in initial HTML)
 * Use: Interactive apps, dashboards
 */

class ClientSideRendering {
  static explain() {
    return {
      definition: 'Rendering happens in the browser',
      flow: [
        '1. Browser requests page',
        '2. Server sends empty HTML + JavaScript',
        '3. Browser downloads JavaScript',
        '4. React renders components in browser',
        '5. Content appears'
      ],
      pros: [
        'Fast navigation (after initial load)',
        'Rich interactivity',
        'No server load for rendering'
      ],
      cons: [
        'Slow initial load',
        'Poor SEO',
        'Blank page initially',
        'Not good for content sites'
      ],
      useCase: 'SPAs, dashboards, admin panels'
    };
  }

  static example() {
    return `// React (CSR)
function HomePage() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch('/api/data').then(res => res.json())
      .then(data => setData(data));
  }, []);
  
  return <div>{data ? data.content : 'Loading...'}</div>;
}`;
  }
}

/**
 * SERVER-SIDE RENDERING (SSR)
 * 
 * Rendering: Server
 * When: On each request
 * SEO: Excellent (content in HTML)
 * Use: Dynamic content, user-specific data
 */

class ServerSideRendering {
  static explain() {
    return {
      definition: 'Rendering happens on server for each request',
      flow: [
        '1. Browser requests page',
        '2. Server fetches data',
        '3. Server renders React components',
        '4. Server sends complete HTML',
        '5. Browser displays page',
        '6. JavaScript hydrates (makes interactive)'
      ],
      pros: [
        'Excellent SEO',
        'Fast initial load',
        'Always fresh data',
        'Good for dynamic content'
      ],
      cons: [
        'Slower server response',
        'Server load',
        'Not cached'
      ],
      useCase: 'User dashboards, personalized content, real-time data'
    };
  }

  // Pages Router
  static pagesRouterExample() {
    return `// pages/dashboard.js (Pages Router)
export async function getServerSideProps() {
  const data = await fetch('https://api.example.com/data');
  return {
    props: { data: await data.json() }
  };
}

export default function Dashboard({ data }) {
  return <div>{data.content}</div>;
}`;
  }

  // App Router
  static appRouterExample() {
    return `// app/dashboard/page.js (App Router)
export default async function Dashboard() {
  const data = await fetch('https://api.example.com/data');
  const json = await data.json();
  
  return <div>{json.content}</div>;
}`;
  }
}

/**
 * STATIC SITE GENERATION (SSG)
 * 
 * Rendering: Build time
 * When: Once at build time
 * SEO: Excellent
 * Use: Blogs, documentation, marketing sites
 */

class StaticSiteGeneration {
  static explain() {
    return {
      definition: 'Pages generated at build time',
      flow: [
        '1. Build time: Next.js generates HTML for all pages',
        '2. HTML files stored',
        '3. User requests page',
        '4. Server sends pre-generated HTML',
        '5. Instant load!'
      ],
      pros: [
        'Fastest loading',
        'Excellent SEO',
        'Can be hosted on CDN',
        'No server needed',
        'Great performance'
      ],
      cons: [
        'Content must be known at build time',
        'Rebuild needed for content changes',
        'Not good for dynamic content'
      ],
      useCase: 'Blogs, documentation, marketing sites, portfolios'
    };
  }

  // Pages Router
  static pagesRouterExample() {
    return `// pages/blog/[id].js
export async function getStaticPaths() {
  const posts = await getPosts();
  return {
    paths: posts.map(post => ({ params: { id: post.id } })),
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const post = await getPost(params.id);
  return { props: { post } };
}

export default function BlogPost({ post }) {
  return <article>{post.content}</article>;
}`;
  }

  // App Router
  static appRouterExample() {
    return `// app/blog/[id]/page.js
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map(post => ({ id: post.id }));
}

export default async function BlogPost({ params }) {
  const post = await getPost(params.id);
  return <article>{post.content}</article>;
}`;
  }
}

/**
 * INCREMENTAL STATIC REGENERATION (ISR)
 * 
 * Rendering: Build time + on-demand
 * When: Initially at build, then revalidated
 * SEO: Excellent
 * Use: Content that changes but doesn't need to be real-time
 */

class IncrementalStaticRegeneration {
  static explain() {
    return {
      definition: 'Static pages regenerated on-demand after time interval',
      flow: [
        '1. Build time: Generate static pages',
        '2. User requests page: Serve cached static page',
        '3. After revalidate time: Next request triggers regeneration',
        '4. Regenerate in background',
        '5. Serve new page to next user'
      ],
      pros: [
        'Fast (serves static pages)',
        'Fresh content (regenerates periodically)',
        'Excellent SEO',
        'Good for content sites'
      ],
      cons: [
        'First user after revalidate might see stale content',
        'Requires server (not pure static)'
      ],
      useCase: 'Blogs, product pages, content that updates occasionally'
    };
  }

  // Pages Router
  static pagesRouterExample() {
    return `// pages/products/[id].js
export async function getStaticProps({ params }) {
  const product = await getProduct(params.id);
  return {
    props: { product },
    revalidate: 3600 // Revalidate every hour
  };
}`;
  }

  // App Router
  static appRouterExample() {
    return `// app/products/[id]/page.js
export const revalidate = 3600; // Revalidate every hour

export default async function Product({ params }) {
  const product = await getProduct(params.id);
  return <div>{product.name}</div>;
}`;
  }
}

// ============================================
// 6. HYDRATION
// ============================================

/**
 * HYDRATION: Making server-rendered HTML interactive
 * 
 * Process: React attaches event listeners to server-rendered HTML
 */

class Hydration {
  static explain() {
    return {
      definition: 'Process of attaching React to server-rendered HTML',
      flow: [
        '1. Server sends HTML (with content)',
        '2. Browser displays HTML immediately',
        '3. JavaScript downloads',
        '4. React "hydrates" - attaches event listeners',
        '5. Page becomes interactive'
      ],
      benefits: [
        'Fast initial render (HTML already there)',
        'Better SEO (content in HTML)',
        'Progressive enhancement'
      ],
      hydrationMismatch: {
        problem: 'Server HTML doesn\'t match client render',
        causes: [
          'Using browser-only APIs in render',
          'Date/time differences',
          'Random values',
          'Conditional rendering based on client state'
        ],
        solution: [
          'Use useEffect for client-only code',
          'Use suppressHydrationWarning carefully',
          'Ensure server and client render same content'
        ]
      }
    };
  }

  static example() {
    return `// ❌ BAD: Hydration mismatch
function Component() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  // Server renders null, client renders div → mismatch!
  if (!mounted) return null;
  return <div>Client only</div>;
}

// ✅ GOOD: No mismatch
function Component() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  // Same on server and client
  return <div>{mounted ? 'Client only' : 'Loading...'}</div>;
}`;
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Next.js: Full-stack React framework
 * 2. Why: SSR, SSG, file-based routing, API routes, better SEO
 * 3. File-based routing: Routes from file structure
 * 4. Pages Router: Older, stable, getStaticProps/getServerSideProps
 * 5. App Router: Newer, Server Components, modern features
 * 6. Rendering: CSR (client), SSR (server per request), SSG (build time), ISR (build + revalidate)
 * 7. Hydration: Making server HTML interactive
 * 
 * FOR DEVELOPERS:
 * - Use Next.js for SEO, SSR, full-stack apps
 * - Use App Router for new projects
 * - Choose rendering strategy based on needs
 * - Understand hydration for SSR/SSG
 */

export {
  NextJSConcept,
  NextJSArchitecture,
  FileBasedRouting,
  PagesVsAppRouter,
  ClientSideRendering,
  ServerSideRendering,
  StaticSiteGeneration,
  IncrementalStaticRegeneration,
  Hydration
};
