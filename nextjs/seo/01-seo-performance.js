/**
 * ============================================
 * SEO & PERFORMANCE
 * ============================================
 * 
 * This file covers:
 * - Metadata API
 * - Dynamic metadata
 * - Open Graph tags
 * - Sitemap
 * - Robots.txt
 * - Core Web Vitals
 */

// ============================================
// 1. METADATA API (APP ROUTER)
// ============================================

class MetadataAPI {
  static staticMetadata() {
    return `// app/page.js
export const metadata = {
  title: 'Home Page',
  description: 'Welcome to our website',
  keywords: ['next.js', 'react'],
  authors: [{ name: 'John Doe' }],
  openGraph: {
    title: 'Home Page',
    description: 'Welcome',
    images: ['/og-image.jpg']
  }
};

export default function HomePage() {
  return <h1>Home</h1>;
}`;
  }

  static dynamicMetadata() {
    return `// app/blog/[id]/page.js
export async function generateMetadata({ params }) {
  const post = await getPost(params.id);
  
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image]
    }
  };
}`;
  }
}

// ============================================
// 2. SITEMAP & ROBOTS.TXT
// ============================================

class SitemapRobots {
  static sitemap() {
    return `// app/sitemap.js
export default function sitemap() {
  return [
    {
      url: 'https://example.com',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1
    },
    {
      url: 'https://example.com/about',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8
    }
  ];
}`;
  }

  static robots() {
    return `// app/robots.js
export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/admin/'
    },
    sitemap: 'https://example.com/sitemap.xml'
  };
}`;
  }
}

// ============================================
// SUMMARY
// ============================================

export { MetadataAPI, SitemapRobots };
