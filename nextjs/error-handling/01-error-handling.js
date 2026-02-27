/**
 * ============================================
 * ERROR HANDLING
 * ============================================
 * 
 * This file covers:
 * - Error boundaries
 * - error.js
 * - not-found.js
 * - API error handling
 */

// ============================================
// 1. ERROR.JS (APP ROUTER)
// ============================================

class ErrorHandling {
  static errorFile() {
    return `// app/error.js
'use client'; // Error components must be Client Components

export default function Error({ error, reset }) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>
      <button onClick={reset}>Try again</button>
    </div>
  );
}`;
  }

  static notFound() {
    return `// app/not-found.js
import Link from 'next/link';

export default function NotFound() {
  return (
    <div>
      <h2>404 - Page Not Found</h2>
      <Link href="/">Go home</Link>
    </div>
  );
}

// Or trigger programmatically
import { notFound } from 'next/navigation';

export default async function Page({ params }) {
  const post = await getPost(params.id);
  if (!post) {
    notFound(); // Triggers not-found.js
  }
  return <div>{post.content}</div>;
}`;
  }
}

export { ErrorHandling };
