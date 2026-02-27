/**
 * ============================================
 * PAGES ROUTER BASICS
 * ============================================
 * 
 * This file covers:
 * - Pages Router structure
 * - index.js, dynamic routes
 * - Custom _app.js, _document.js
 * - Data fetching methods
 */

// ============================================
// 1. PAGES ROUTER STRUCTURE
// ============================================

class PagesRouterBasics {
  static structure() {
    return {
      directory: 'pages/',
      routing: 'File-based routing in pages/',
      specialFiles: [
        '_app.js - Custom App component',
        '_document.js - Custom Document',
        '_error.js - Error page',
        'index.js - Home page (/)',
        '[id].js - Dynamic route',
        '[...slug].js - Catch-all route'
      ]
    };
  }

  static example() {
    return {
      structure: `pages/
├── index.js              → /
├── about.js              → /about
├── blog/
│   ├── index.js          → /blog
│   └── [id].js           → /blog/:id
├── _app.js               → App wrapper
└── _document.js           → HTML document`,
      explanation: 'Each file in pages/ becomes a route'
    };
  }
}

// ============================================
// 2. DATA FETCHING METHODS
// ============================================

/**
 * GETSTATICPROPS
 * 
 * Purpose: Fetch data at build time (SSG)
 */

class GetStaticProps {
  static example() {
    return `// pages/blog/[id].js
export async function getStaticProps({ params }) {
  const post = await fetch(\`https://api.example.com/posts/\${params.id}\`);
  const data = await post.json();
  
  return {
    props: {
      post: data
    }
  };
}

export default function BlogPost({ post }) {
  return <article>{post.content}</article>;
}`;
  }

  static withRevalidate() {
    return `// ISR: Revalidate after time
export async function getStaticProps() {
  const data = await fetchData();
  
  return {
    props: { data },
    revalidate: 3600 // Revalidate every hour
  };
}`;
  }
}

/**
 * GETSERVER sidePROPS
 * 
 * Purpose: Fetch data on each request (SSR)
 */

class GetServerSideProps {
  static example() {
    return `// pages/dashboard.js
export async function getServerSideProps(context) {
  const { req, res, params, query } = context;
  
  // Access cookies, headers
  const token = req.cookies.token;
  
  // Fetch data
  const data = await fetchUserData(token);
  
  return {
    props: {
      user: data
    }
  };
}

export default function Dashboard({ user }) {
  return <div>Welcome {user.name}</div>;
}`;
  }
}

/**
 * GETSTATICPATHS
 * 
 * Purpose: Define which paths to generate at build time
 */

class GetStaticPaths {
  static example() {
    return `// pages/blog/[id].js
export async function getStaticPaths() {
  const posts = await fetch('https://api.example.com/posts');
  const data = await posts.json();
  
  return {
    paths: data.map(post => ({
      params: { id: post.id.toString() }
    })),
    fallback: false // or 'blocking' or true
  };
}

export async function getStaticProps({ params }) {
  const post = await getPost(params.id);
  return { props: { post } };
}`;
  }

  static fallbackOptions() {
    return {
      false: '404 if path not in paths',
      'blocking': 'Generate on-demand, wait for HTML',
      true: 'Generate on-demand, show fallback first'
    };
  }
}

// ============================================
// 3. CUSTOM _APP.JS
// ============================================

class CustomApp {
  static example() {
    return `// pages/_app.js
import '@/styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </Provider>
  );
}`;
  }

  static useCases = [
    'Global styles',
    'State management providers',
    'Layout components',
    'Error boundaries',
    'Analytics'
  ];
}

// ============================================
// 4. CUSTOM _DOCUMENT.JS
// ============================================

class CustomDocument {
  static example() {
    return `// pages/_document.js
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}`;
  }

  static useCases = [
    'Custom HTML structure',
    'Add scripts to <head>',
    'Modify <html> or <body>',
    'Font optimization'
  ];
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Pages Router: pages/ directory
 * 2. getStaticProps: SSG (build time)
 * 3. getServerSideProps: SSR (per request)
 * 4. getStaticPaths: Define static paths
 * 5. _app.js: Custom App wrapper
 * 6. _document.js: Custom HTML document
 */

export {
  PagesRouterBasics,
  GetStaticProps,
  GetServerSideProps,
  GetStaticPaths,
  CustomApp,
  CustomDocument
};
