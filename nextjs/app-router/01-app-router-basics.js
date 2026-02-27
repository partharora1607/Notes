/**
 * ============================================
 * APP ROUTER BASICS - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - App Router fundamentals
 * - Special files (page.js, layout.js, template.js, etc.)
 * - Route segments
 * - Nested routes
 * - Dynamic routes
 * - Catch-all routes
 */

// ============================================
// 1. APP ROUTER FUNDAMENTALS
// ============================================

/**
 * APP ROUTER: Next.js 13+ routing system
 * 
 * Key Features:
 * - Server Components by default
 * - Layouts and templates
 * - Loading and error states
 * - Streaming
 * - Suspense support
 */

class AppRouterBasics {
  static structure() {
    return {
      directory: 'app/',
      specialFiles: [
        'page.js - Route UI',
        'layout.js - Shared layout',
        'template.js - Re-rendering layout',
        'loading.js - Loading UI',
        'error.js - Error UI',
        'not-found.js - 404 page',
        'route.js - API route',
        'default.js - Parallel route default'
      ]
    };
  }
}

// ============================================
// 2. SPECIAL FILES
// ============================================

/**
 * PAGE.JS
 * 
 * Purpose: Defines the UI for a route
 * Required: Yes (for routes)
 * Can be async: Yes (Server Component)
 */

class PageJS {
  static example() {
    return `// app/page.js (home page)
export default function HomePage() {
  return <h1>Home Page</h1>;
}

// app/about/page.js (/about route)
export default function AboutPage() {
  return <h1>About Us</h1>;
}

// Async Server Component
export default async function BlogPage() {
  const posts = await fetch('https://api.example.com/posts');
  const data = await posts.json();
  
  return (
    <div>
      {data.map(post => (
        <article key={post.id}>{post.title}</article>
      ))}
    </div>
  );
}`;
  }

  static metadata() {
    return `// app/page.js
export const metadata = {
  title: 'Home Page',
  description: 'Welcome to our website'
};

export default function HomePage() {
  return <h1>Home</h1>;
}`;
  }
}

/**
 * LAYOUT.JS
 * 
 * Purpose: Shared UI that wraps pages
 * Required: Optional (root layout required)
 * Persists: Yes (doesn't re-render on navigation)
 */

class LayoutJS {
  static example() {
    return `// app/layout.js (root layout)
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>Navigation</nav>
        {children}
        <footer>Footer</footer>
      </body>
    </html>
  );
}

// app/dashboard/layout.js (nested layout)
export default function DashboardLayout({ children }) {
  return (
    <div>
      <aside>Sidebar</aside>
      <main>{children}</main>
    </div>
  );
}`;
  }

  static features = [
    'Shared UI across routes',
    'Persists on navigation',
    'Nested layouts',
    'Can fetch data',
    'Can be async'
  ];
}

/**
 * TEMPLATE.JS
 * 
 * Purpose: Similar to layout but re-renders on navigation
 * Use case: Animations, state resets
 */

class TemplateJS {
  static example() {
    return `// app/template.js
export default function Template({ children }) {
  return (
    <div className="fade-in">
      {children}
    </div>
  );
}`;
  }

  static vsLayout() {
    return {
      layout: {
        persists: true,
        useCase: 'Navigation, sidebars, headers'
      },
      template: {
        persists: false,
        useCase: 'Animations, enter/exit effects, state resets'
      }
    };
  }
}

/**
 * LOADING.JS
 * 
 * Purpose: Loading UI shown while page loads
 * Automatic: Yes (wraps page in Suspense)
 */

class LoadingJS {
  static example() {
    return `// app/loading.js
export default function Loading() {
  return <div>Loading...</div>;
}

// app/dashboard/loading.js (route-specific)
export default function DashboardLoading() {
  return <div>Loading dashboard...</div>;
}`;
  }

  static features = [
    'Automatic Suspense boundary',
    'Shown during data fetching',
    'Route-specific loading states',
    'Can be nested'
  ];
}

/**
 * ERROR.JS
 * 
 * Purpose: Error UI for error boundaries
 * Automatic: Yes (wraps page in error boundary)
 */

class ErrorJS {
  static example() {
    return `// app/error.js
'use client'; // Error components must be Client Components

export default function Error({ error, reset }) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <button onClick={reset}>Try again</button>
    </div>
  );
}`;
  }

  static props = {
    error: 'Error object',
    reset: 'Function to retry'
  };
}

/**
 * NOT-FOUND.JS
 * 
 * Purpose: 404 page
 * Triggered: When route not found
 */

class NotFoundJS {
  static example() {
    return `// app/not-found.js
export default function NotFound() {
  return (
    <div>
      <h2>404 - Page Not Found</h2>
      <Link href="/">Go home</Link>
    </div>
  );
}`;
  }

  static trigger() {
    return `// Manually trigger 404
import { notFound } from 'next/navigation';

export default function Page({ params }) {
  const post = await getPost(params.id);
  
  if (!post) {
    notFound(); // Triggers not-found.js
  }
  
  return <article>{post.content}</article>;
}`;
  }
}

// ============================================
// 3. ROUTE SEGMENTS
// ============================================

class RouteSegments {
  static explain() {
    return {
      definition: 'Each folder in app/ is a route segment',
      example: `app/
├── page.js              → / (segment: root)
├── about/
│   └── page.js          → /about (segment: about)
└── blog/
    ├── page.js          → /blog (segment: blog)
    └── [id]/
        └── page.js      → /blog/:id (segment: [id])`
    };
  }

  static nestedRoutes() {
    return {
      structure: `app/
├── dashboard/
│   ├── page.js          → /dashboard
│   ├── settings/
│   │   └── page.js      → /dashboard/settings
│   └── profile/
│       └── page.js      → /dashboard/profile`,
      explanation: 'Nested folders create nested routes'
    };
  }
}

// ============================================
// 4. DYNAMIC ROUTES
// ============================================

class DynamicRoutes {
  static singleSegment() {
    return {
      structure: `app/
└── blog/
    └── [id]/
        └── page.js      → /blog/:id`,
      example: `// app/blog/[id]/page.js
export default async function BlogPost({ params }) {
  const { id } = params;
  const post = await getPost(id);
  
  return <article>{post.title}</article>;
}`,
      access: 'Access via params prop'
    };
  }

  static multipleSegments() {
    return {
      structure: `app/
└── shop/
    └── [category]/
        └── [product]/
            └── page.js  → /shop/:category/:product`,
      example: `// app/shop/[category]/[product]/page.js
export default function Product({ params }) {
  const { category, product } = params;
  // category = 'electronics'
  // product = 'laptop'
  
  return <div>{category} - {product}</div>;
}`
    };
  }
}

// ============================================
// 5. CATCH-ALL ROUTES
// ============================================

class CatchAllRoutes {
  static catchAll() {
    return {
      structure: `app/
└── docs/
    └── [...slug]/
        └── page.js      → /docs/* (catches all)`,
      example: `// app/docs/[...slug]/page.js
export default function Docs({ params }) {
  const { slug } = params;
  // slug is an array
  // /docs/getting-started → slug = ['getting-started']
  // /docs/api/rest → slug = ['api', 'rest']
  
  return <div>{slug.join('/')}</div>;
}`,
      useCase: 'Documentation, file paths, flexible routing'
    };
  }

  static optionalCatchAll() {
    return {
      structure: `app/
└── shop/
    └── [[...slug]]/
        └── page.js      → /shop and /shop/*`,
      example: `// app/shop/[[...slug]]/page.js
export default function Shop({ params }) {
  const { slug } = params;
  // /shop → slug = undefined
  // /shop/electronics → slug = ['electronics']
  
  if (!slug) {
    return <div>All products</div>;
  }
  
  return <div>Category: {slug[0]}</div>;
}`
    };
  }
}

// ============================================
// 6. PARALLEL ROUTES
// ============================================

class ParallelRoutes {
  static explain() {
    return {
      definition: 'Render multiple pages simultaneously in same layout',
      structure: `app/
└── dashboard/
    ├── @analytics/
    │   └── page.js      → Analytics slot
    ├── @team/
    │   └── page.js      → Team slot
    └── page.js          → Main content`,
      useCase: 'Dashboards with multiple views, modals, conditional layouts'
    };
  }

  static example() {
    return `// app/dashboard/layout.js
export default function DashboardLayout({
  children,
  analytics,
  team
}) {
  return (
    <div>
      {children}
      <div className="grid">
        <div>{analytics}</div>
        <div>{team}</div>
      </div>
    </div>
  );
}`;
  }
}

// ============================================
// 7. INTERCEPTING ROUTES
// ============================================

class InterceptingRoutes {
  static explain() {
    return {
      definition: 'Intercept route navigation (e.g., show modal)',
      structure: `app/
├── @modal/
│   └── (.)photo/
│       └── [id]/
│           └── page.js  → Intercept /photo/:id
└── photo/
    └── [id]/
        └── page.js      → /photo/:id`,
      conventions: [
        '(.) - Same level',
        '(..) - One level up',
        '(..)(..) - Two levels up',
        '(...) - Root level'
      ]
    };
  }

  static example() {
    return {
      useCase: 'Show photo in modal when clicking from feed, full page when navigating directly',
      structure: `app/
├── @modal/
│   └── (.)photo/
│       └── [id]/
│           └── page.js  → Modal version
└── photo/
    └── [id]/
        └── page.js      → Full page version`
    };
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. App Router: Next.js 13+ routing system
 * 2. Special files: page, layout, template, loading, error, not-found
 * 3. Dynamic routes: [id] for single, [category]/[product] for multiple
 * 4. Catch-all: [...slug] for all paths, [[...slug]] for optional
 * 5. Parallel routes: @folder for simultaneous rendering
 * 6. Intercepting routes: (.) for modal-like behavior
 * 
 * FOR DEVELOPERS:
 * - Use App Router for new projects
 * - Understand special files and their purposes
 * - Master dynamic and catch-all routes
 * - Use layouts for shared UI
 */

export {
  AppRouterBasics,
  PageJS,
  LayoutJS,
  TemplateJS,
  LoadingJS,
  ErrorJS,
  NotFoundJS,
  RouteSegments,
  DynamicRoutes,
  CatchAllRoutes,
  ParallelRoutes,
  InterceptingRoutes
};
