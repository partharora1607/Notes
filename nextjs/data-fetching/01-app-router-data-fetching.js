/**
 * ============================================
 * DATA FETCHING IN APP ROUTER
 * ============================================
 * 
 * This file covers:
 * - fetch() in server components
 * - Caching & revalidation
 * - revalidate option
 * - cache: "no-store"
 * - next: { revalidate }
 */

// ============================================
// 1. FETCH() IN SERVER COMPONENTS
// ============================================

class AppRouterDataFetching {
  // Basic fetch
  static basicFetch() {
    return `// app/products/page.js
export default async function ProductsPage() {
  // fetch() works in Server Components
  const res = await fetch('https://api.example.com/products');
  const products = await res.json();
  
  return (
    <div>
      {products.map(product => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  );
}`;
  }

  // Multiple fetches (parallel)
  static parallelFetch() {
    return `// app/dashboard/page.js
export default async function Dashboard() {
  // These fetch in parallel
  const [users, posts, stats] = await Promise.all([
    fetch('https://api.example.com/users'),
    fetch('https://api.example.com/posts'),
    fetch('https://api.example.com/stats')
  ]);
  
  const [usersData, postsData, statsData] = await Promise.all([
    users.json(),
    posts.json(),
    stats.json()
  ]);
  
  return (
    <div>
      <UsersList users={usersData} />
      <PostsList posts={postsData} />
      <Stats stats={statsData} />
    </div>
  );
}`;
  }

  // Sequential fetch
  static sequentialFetch() {
    return `// app/user/[id]/page.js
export default async function UserPage({ params }) {
  // Fetch user first
  const userRes = await fetch(\`https://api.example.com/users/\${params.id}\`);
  const user = await userRes.json();
  
  // Then fetch user's posts (needs user.id)
  const postsRes = await fetch(\`https://api.example.com/users/\${user.id}/posts\`);
  const posts = await postsRes.json();
  
  return (
    <div>
      <h1>{user.name}</h1>
      <PostsList posts={posts} />
    </div>
  );
}`;
  }
}

// ============================================
// 2. CACHING & REVALIDATION
// ============================================

class CachingRevalidation {
  // Default (cached)
  static defaultCaching() {
    return `// Default: fetch() is cached
export default async function Page() {
  // This is cached indefinitely
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();
  
  return <div>{data.content}</div>;
}`;
  }

  // No cache
  static noCache() {
    return `// Force no cache
export default async function Page() {
  const res = await fetch('https://api.example.com/data', {
    cache: 'no-store' // Always fetch fresh
  });
  const data = await res.json();
  
  return <div>{data.content}</div>;
}`;
  }

  // Revalidate (ISR)
  static revalidate() {
    return `// Revalidate after time (ISR)
export default async function Page() {
  const res = await fetch('https://api.example.com/data', {
    next: { revalidate: 3600 } // Revalidate every hour
  });
  const data = await res.json();
  
  return <div>{data.content}</div>;
}

// Or at page/route level
export const revalidate = 3600; // Revalidate every hour`;
  }

  // Force cache
  static forceCache() {
    return `// Force cache (explicit)
const res = await fetch('https://api.example.com/data', {
  cache: 'force-cache' // Cache indefinitely (default)
});`;
  }

  static allOptions() {
    return {
      'default': 'Cached (same as force-cache)',
      'force-cache': 'Cache indefinitely',
      'no-store': 'Don\'t cache, always fetch',
      'only-if-cached': 'Only use cache',
      'revalidate': 'Cache with revalidation time'
    };
  }
}

// ============================================
// 3. REVALIDATION STRATEGIES
// ============================================

class RevalidationStrategies {
  // Time-based revalidation
  static timeBased() {
    return `// Revalidate every hour
export const revalidate = 3600;

// Or in fetch
const res = await fetch(url, {
  next: { revalidate: 3600 }
});`;
  }

  // On-demand revalidation
  static onDemand() {
    return `// app/api/revalidate/route.js
import { revalidatePath } from 'next/cache';

export async function POST(request) {
  const { path } = await request.json();
  
  // Revalidate specific path
  revalidatePath(path);
  
  return Response.json({ revalidated: true });
}

// Call from anywhere
await fetch('/api/revalidate', {
  method: 'POST',
  body: JSON.stringify({ path: '/products' })
});`;
  }

  // Tag-based revalidation
  static tagBased() {
    return `// Fetch with tag
const res = await fetch('https://api.example.com/products', {
  next: { tags: ['products'] }
});

// Revalidate by tag
import { revalidateTag } from 'next/cache';

revalidateTag('products'); // Revalidates all fetches with this tag`;
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. fetch() works in Server Components
 * 2. Default: fetch() is cached
 * 3. Use cache: 'no-store' for dynamic data
 * 4. Use revalidate for ISR
 * 5. Can revalidate on-demand or by tag
 */

export {
  AppRouterDataFetching,
  CachingRevalidation,
  RevalidationStrategies
};
