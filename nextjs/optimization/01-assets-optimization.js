/**
 * ============================================
 * ASSETS & OPTIMIZATION
 * ============================================
 * 
 * This file covers:
 * - Image Optimization (next/image)
 * - Font optimization (next/font)
 * - Script optimization (next/script)
 * - Static assets (/public)
 */

// ============================================
// 1. IMAGE OPTIMIZATION
// ============================================

class ImageOptimization {
  static nextImage() {
    return `// Using next/image
import Image from 'next/image';

export default function MyImage() {
  return (
    <Image
      src="/hero.jpg"
      alt="Hero image"
      width={800}
      height={600}
      priority // Load immediately
    />
  );
}`;
  }

  static features = [
    'Automatic image optimization',
    'Lazy loading by default',
    'Responsive images',
    'WebP/AVIF format support',
    'Blur placeholder',
    'Prevents layout shift'
  ];

  static optimization() {
    return {
      priority: `// Load immediately (above fold)
<Image src="/hero.jpg" priority />`,
      placeholder: `// Blur placeholder
<Image
  src="/image.jpg"
  placeholder="blur"
  blurDataURL="data:image/..."
/>`,
      sizes: `// Responsive images
<Image
  src="/image.jpg"
  sizes="(max-width: 768px) 100vw, 50vw"
  width={800}
  height={600}
/>`
    };
  }
}

// ============================================
// 2. FONT OPTIMIZATION
// ============================================

class FontOptimization {
  static nextFont() {
    return `// app/layout.js
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}`;
  }

  static features = [
    'Automatic font optimization',
    'Self-hosted fonts',
    'Zero layout shift',
    'Better performance'
  ];

  static customFont() {
    return `// app/layout.js
import localFont from 'next/font/local';

const myFont = localFont({
  src: './fonts/MyFont.woff2',
  display: 'swap'
});`;
  }
}

// ============================================
// 3. SCRIPT OPTIMIZATION
// ============================================

class ScriptOptimization {
  static nextScript() {
    return `// components/Analytics.jsx
import Script from 'next/script';

export default function Analytics() {
  return (
    <>
      <Script
        src="https://analytics.example.com/script.js"
        strategy="afterInteractive"
      />
      <Script
        id="inline-script"
        strategy="lazyOnload"
      >
        {\`console.log('Inline script');\`}
      </Script>
    </>
  );
}`;
  }

  static strategies = {
    'afterInteractive': 'Load after page becomes interactive',
    'beforeInteractive': 'Load before page becomes interactive',
    'lazyOnload': 'Load during idle time'
  };
}

// ============================================
// SUMMARY
// ============================================

export { ImageOptimization, FontOptimization, ScriptOptimization };
