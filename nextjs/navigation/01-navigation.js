/**
 * ============================================
 * NAVIGATION & UX
 * ============================================
 * 
 * This file covers:
 * - Link component
 * - useRouter / useNavigation
 * - Programmatic navigation
 * - Prefetching
 * - Loading states
 */

// ============================================
// 1. LINK COMPONENT
// ============================================

class Navigation {
  static linkComponent() {
    return `// Using Link
import Link from 'next/link';

export default function Navigation() {
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/blog/[id]" as="/blog/123">Blog Post</Link>
    </nav>
  );
}`;
  }

  static linkFeatures = [
    'Client-side navigation (faster)',
    'Automatic prefetching',
    'Active link styling',
    'Scroll restoration'
  ];

  static useRouter() {
    return `// Programmatic navigation
'use client';
import { useRouter } from 'next/navigation';

export default function MyComponent() {
  const router = useRouter();
  
  const handleClick = () => {
    router.push('/dashboard');
    // or
    router.replace('/login');
    // or
    router.back();
  };
  
  return <button onClick={handleClick}>Navigate</button>;
}`;
  }
}

export { Navigation };
