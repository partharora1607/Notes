/**
 * ============================================
 * SERVER & CLIENT COMPONENTS (APP ROUTER)
 * ============================================
 * 
 * This file covers:
 * - Server Components
 * - Client Components ("use client")
 * - Differences & limitations
 * - When to use which
 * - Data fetching in Server Components
 */

// ============================================
// 1. SERVER COMPONENTS
// ============================================

/**
 * SERVER COMPONENTS: Rendered on server
 * 
 * Default in App Router
 * 
 * Features:
 * - Can fetch data directly
 * - Can access backend resources
 * - No JavaScript sent to client
 * - Better performance
 * - Smaller bundle size
 */

class ServerComponents {
  static explain() {
    return {
      definition: 'Components rendered on server',
      default: 'All components in App Router are Server Components by default',
      features: [
        'Can use async/await',
        'Can fetch data directly',
        'Can access databases, APIs',
        'No JavaScript sent to client',
        'Smaller bundle size',
        'Better performance'
      ],
      limitations: [
        'Cannot use browser APIs',
        'Cannot use hooks (useState, useEffect, etc.)',
        'Cannot use event handlers',
        'Cannot use Context (directly)'
      ]
    };
  }

  static example() {
    return `// app/products/page.js (Server Component - default)
export default async function ProductsPage() {
  // Can fetch data directly (no useEffect needed!)
  const res = await fetch('https://api.example.com/products');
  const products = await res.json();
  
  return (
    <div>
      <h1>Products</h1>
      {products.map(product => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  );
}`;
  }

  static dataFetching() {
    return `// Server Component - direct data fetching
export default async function BlogPost({ params }) {
  // Fetch data directly (runs on server)
  const post = await fetch(\`https://api.example.com/posts/\${params.id}\`);
  const data = await post.json();
  
  // Can access database
  // const post = await db.posts.findUnique({ where: { id: params.id } });
  
  return <article>{data.content}</article>;
}`;
  }
}

// ============================================
// 2. CLIENT COMPONENTS
// ============================================

/**
 * CLIENT COMPONENTS: Rendered on client
 * 
 * Need "use client" directive
 * 
 * Features:
 * - Can use hooks
 * - Can use browser APIs
 * - Can use event handlers
 * - Interactive components
 */

class ClientComponents {
  static explain() {
    return {
      definition: 'Components rendered on client (browser)',
      directive: 'Must have "use client" at top',
      features: [
        'Can use hooks (useState, useEffect, etc.)',
        'Can use browser APIs',
        'Can use event handlers',
        'Can use Context',
        'Interactive components'
      ],
      limitations: [
        'Cannot fetch data directly (use useEffect)',
        'Cannot use async/await in component',
        'JavaScript sent to client (larger bundle)',
        'Rendered on client (slower initial render)'
      ]
    };
  }

  static example() {
    return `// components/Counter.jsx
'use client'; // Must be at top

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}`;
  }

  static whenToUse() {
    return [
      'Interactive components (buttons, forms)',
      'Components using hooks',
      'Components using browser APIs',
      'Components with event handlers',
      'Components using Context',
      'Components that need client-side state'
    ];
  }
}

// ============================================
// 3. DIFFERENCES & LIMITATIONS
// ============================================

class ServerVsClient {
  static comparison = {
    server: {
      rendering: 'Server',
      javascript: 'No JS sent to client',
      dataFetching: 'Direct (async/await)',
      hooks: 'Cannot use',
      browserAPIs: 'Cannot use',
      eventHandlers: 'Cannot use',
      bundleSize: 'Smaller',
      performance: 'Better',
      useCase: 'Data fetching, static content'
    },
    client: {
      rendering: 'Client (browser)',
      javascript: 'JS sent to client',
      dataFetching: 'Via useEffect',
      hooks: 'Can use all hooks',
      browserAPIs: 'Can use',
      eventHandlers: 'Can use',
      bundleSize: 'Larger',
      performance: 'Slower initial render',
      useCase: 'Interactive UI, forms, animations'
    }
  };

  static limitations = {
    server: [
      'Cannot use useState, useEffect, etc.',
      'Cannot use onClick, onChange, etc.',
      'Cannot use window, document, etc.',
      'Cannot use browser-only libraries',
      'Cannot use Context directly'
    ],
    client: [
      'Cannot fetch data directly',
      'Cannot use async/await in component',
      'Cannot access server resources directly',
      'Larger bundle size',
      'Slower initial render'
    ]
  };
}

// ============================================
// 4. WHEN TO USE WHICH
// ============================================

class WhenToUse {
  static useServerComponent() {
    return [
      'Fetching data',
      'Accessing backend resources',
      'Static content',
      'Large dependencies (reduce bundle)',
      'Sensitive data (API keys, etc.)',
      'When you don\'t need interactivity'
    ];
  }

  static useClientComponent() {
    return [
      'Interactive elements (buttons, forms)',
      'Using hooks (useState, useEffect)',
      'Event handlers (onClick, onChange)',
      'Browser APIs (localStorage, window)',
      'Third-party libraries requiring client',
      'Animations and transitions',
      'Real-time updates (WebSockets)'
    ];
  }

  static pattern() {
    return {
      recommended: 'Use Server Components by default, add "use client" only when needed',
      example: `// Server Component (default)
export default async function Page() {
  const data = await fetchData(); // Server Component
  
  return (
    <div>
      <StaticContent data={data} /> {/* Server Component */}
      <InteractiveButton /> {/* Client Component */}
    </div>
  );
}

// components/InteractiveButton.jsx
'use client';
export default function InteractiveButton() {
  const [clicked, setClicked] = useState(false);
  return <button onClick={() => setClicked(true)}>Click me</button>;
}`
    };
  }
}

// ============================================
// 5. COMPOSITION PATTERN
// ============================================

class CompositionPattern {
  static serverWithClient() {
    return `// app/page.js (Server Component)
import ClientCounter from '@/components/ClientCounter';

export default async function HomePage() {
  const data = await fetch('https://api.example.com/data');
  const json = await data.json();
  
  return (
    <div>
      {/* Server Component can render Client Component */}
      <h1>{json.title}</h1>
      <ClientCounter />
    </div>
  );
}

// components/ClientCounter.jsx
'use client';
import { useState } from 'react';

export default function ClientCounter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`;
  }

  static cannotDo() {
    return {
      serverInClient: `// ❌ Cannot import Server Component in Client Component
'use client';
import ServerComponent from './ServerComponent'; // Error!

export default function ClientComponent() {
  return <ServerComponent />; // Won't work
}`,
      solution: `// ✅ Pass data as props instead
'use client';
export default function ClientComponent({ data }) {
  // Use data prop
  return <div>{data.content}</div>;
}

// Server Component passes data
export default async function Page() {
  const data = await fetchData();
  return <ClientComponent data={data} />;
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
 * 1. Server Components: Default, rendered on server, can fetch data
 * 2. Client Components: Need "use client", rendered on client, interactive
 * 3. Use Server by default, add Client only when needed
 * 4. Server Components can render Client Components
 * 5. Client Components cannot import Server Components
 * 6. Pass data from Server to Client via props
 */

export {
  ServerComponents,
  ClientComponents,
  ServerVsClient,
  WhenToUse,
  CompositionPattern
};
