/**
 * ============================================
 * STYLING IN NEXT.JS
 * ============================================
 * 
 * This file covers:
 * - CSS Modules
 * - Global CSS
 * - Tailwind CSS integration
 * - Styled Components (awareness)
 * - PostCSS
 */

// ============================================
// 1. CSS MODULES
// ============================================

class CSSModules {
  static example() {
    return {
      css: `/* components/Button.module.css */
.button {
  background: blue;
  color: white;
  padding: 10px 20px;
}

.primary {
  background: blue;
}

.secondary {
  background: gray;
}`,
      component: `// components/Button.jsx
import styles from './Button.module.css';

export default function Button({ variant = 'primary' }) {
  return (
    <button className={\`\${styles.button} \${styles[variant]}\`}>
      Click me
    </button>
  );
}`
    };
  }

  static features = [
    'Scoped styles (no conflicts)',
    'Automatic class name hashing',
    'Type-safe with TypeScript',
    'Works with Server and Client Components'
  ];
}

// ============================================
// 2. GLOBAL CSS
// ============================================

class GlobalCSS {
  static setup() {
    return {
      appRouter: `// app/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  margin: 0;
  font-family: system-ui;
}

// Import in root layout
// app/layout.js
import './globals.css';`,
      pagesRouter: `// styles/globals.css
body {
  margin: 0;
}

// Import in _app.js
// pages/_app.js
import '../styles/globals.css';`
    };
  }
}

// ============================================
// 3. TAILWIND CSS
// ============================================

class TailwindCSS {
  static setup() {
    return {
      installation: `npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p`,
      config: `// tailwind.config.js
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`,
      usage: `// components/Button.jsx
export default function Button() {
  return (
    <button className="bg-blue-500 text-white px-4 py-2 rounded">
      Click me
    </button>
  );
}`
    };
  }
}

// ============================================
// SUMMARY
// ============================================

export { CSSModules, GlobalCSS, TailwindCSS };
