/**
 * ============================================
 * REACT MODERN SETUP & VERSION CHANGES
 * ============================================
 * 
 * This file covers:
 * - React version changes (18, 19)
 * - Why create-react-app was decommissioned
 * - Modern alternatives (Vite, Next.js, etc.)
 * - How to start React projects now
 * - Migration guide
 */

// ============================================
// 1. REACT VERSION CHANGES
// ============================================

/**
 * REACT 18 (March 2022)
 * 
 * Major Changes:
 */

class React18Changes {
  static newFeatures = {
    concurrentRendering: {
      description: 'Concurrent features for better performance',
      features: [
        'Automatic batching',
        'Transitions',
        'Suspense improvements',
        'New hooks'
      ]
    },

    automaticBatching: {
      description: 'Batches state updates automatically',
      before: `// React 17: Multiple re-renders
setCount(c => c + 1);
setFlag(f => !f);
// Two re-renders`,
      after: `// React 18: Single re-render
setCount(c => c + 1);
setFlag(f => !f);
// One re-render (automatic batching)`
    },

    transitions: {
      description: 'Mark updates as non-urgent',
      example: `import { startTransition } from 'react';

// Urgent update
setInputValue(input);

// Non-urgent update (can be interrupted)
startTransition(() => {
  setSearchResults(results);
});`
    },

    suspense: {
      description: 'Better Suspense support',
      features: [
        'Suspense for data fetching',
        'Concurrent rendering',
        'Better loading states'
      ]
    },

    newHooks: {
      useId: `// Generate unique IDs
const id = useId();
// Returns: ":r1:", ":r2:", etc.`,
      useTransition: `// Mark updates as transitions
const [isPending, startTransition] = useTransition();

startTransition(() => {
  setState(newState);
});`,
      useDeferredValue: `// Defer value updates
const deferredValue = useDeferredValue(value);
// Value updates are deferred`,
      useSyncExternalStore: `// Subscribe to external stores
const state = useSyncExternalStore(
  subscribe,
  getSnapshot
);`,
      useInsertionEffect: `// For CSS-in-JS libraries
useInsertionEffect(() => {
  // Inject styles
});`
    }
  };

  static breakingChanges = {
    createRoot: {
      description: 'New root API replaces ReactDOM.render',
      old: `// React 17
import ReactDOM from 'react-dom';
ReactDOM.render(<App />, document.getElementById('root'));`,
      new: `// React 18
import { createRoot } from 'react-dom/client';
const root = createRoot(document.getElementById('root'));
root.render(<App />);`
    },

    hydrateRoot: {
      description: 'New hydration API',
      old: `// React 17
ReactDOM.hydrate(<App />, container);`,
      new: `// React 18
import { hydrateRoot } from 'react-dom/client';
hydrateRoot(container, <App />);`
    }
  };
}

/**
 * REACT 19 (2024)
 * 
 * Major Changes:
 */

class React19Changes {
  static newFeatures = {
    serverComponents: {
      description: 'React Server Components support',
      note: 'Primarily for frameworks like Next.js'
    },

    actions: {
      description: 'Built-in support for form actions',
      example: `// React 19
async function updateName(formData) {
  'use server';
  await updateNameAction(formData.get('name'));
}

<form action={updateName}>
  <input name="name" />
  <button type="submit">Update</button>
</form>`
    },

    useFormStatus: {
      description: 'Hook for form status',
      example: `function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>Submit</button>;
}`
    },

    useFormState: {
      description: 'Hook for form state',
      example: `function MyForm() {
  const [state, formAction] = useFormState(updateName, null);
  return <form action={formAction}>...</form>;
}`
    },

    useOptimistic: {
      description: 'Optimistic updates',
      example: `function TodoList({ todos }) {
  const [optimisticTodos, addOptimisticTodo] = useOptimistic(
    todos,
    (state, newTodo) => [...state, newTodo]
  );
  // ...
}`
    },

    use: {
      description: 'New use() hook for promises and context',
      example: `// Use with promises
const data = use(fetch('/api/data'));

// Use with context
const theme = use(ThemeContext);`
    },

    refAsProp: {
      description: 'ref is now a regular prop',
      before: `// React 18: ref forwarded separately
const MyComponent = forwardRef((props, ref) => {
  return <div ref={ref}>...</div>;
});`,
      after: `// React 19: ref is a prop
function MyComponent({ ref, ...props }) {
  return <div ref={ref}>...</div>;
}`
    },

    documentMetadata: {
      description: 'Built-in support for <title>, <meta>',
      example: `// React 19
function MyPage() {
  return (
    <>
      <title>My Page</title>
      <meta name="description" content="..." />
      <h1>Content</h1>
    </>
  );
}`
    }
  };
}

// ============================================
// 2. WHY CREATE-REACT-APP WAS DECOMMISSIONED
// ============================================

class CreateReactAppDeprecation {
  static reasons = {
    outdated: {
      issue: 'Outdated tooling',
      details: [
        'Webpack 4 (slow, outdated)',
        'Slow development server',
        'Large bundle sizes',
        'Slow build times'
      ]
    },

    maintenance: {
      issue: 'Hard to maintain',
      details: [
        'Complex Webpack configuration',
        'Difficult to update dependencies',
        'Many breaking changes',
        'Community moved to better tools'
      ]
    },

    alternatives: {
      issue: 'Better alternatives available',
      details: [
        'Vite: Much faster',
        'Next.js: Full-stack framework',
        'Parcel: Zero-config bundler',
        'Turborepo: Monorepo support'
      ]
    },

    officialStatement: {
      date: '2023',
      message: 'React team recommended moving away from CRA',
      recommendation: 'Use modern build tools like Vite'
    }
  };

  static problems = {
    performance: {
      devServer: 'Slow startup (10-30 seconds)',
      hotReload: 'Slow HMR (Hot Module Replacement)',
      build: 'Slow production builds'
    },

    configuration: {
      issue: 'Hard to customize',
      eject: 'Need to eject for customization (loses updates)',
      craco: 'Workarounds needed (CRACO)'
    },

    bundleSize: {
      issue: 'Large bundle sizes',
      webpack: 'Webpack overhead',
      polyfills: 'Unnecessary polyfills'
    }
  };
}

// ============================================
// 3. MODERN ALTERNATIVES
// ============================================

/**
 * VITE (RECOMMENDED)
 * 
 * Fast, modern build tool
 */

class ViteSetup {
  static createProject() {
    return {
      command: `npm create vite@latest my-app -- --template react`,
      steps: [
        '1. Run: npm create vite@latest my-app -- --template react',
        '2. cd my-app',
        '3. npm install',
        '4. npm run dev'
      ]
    };
  }

  static advantages = {
    speed: {
      devServer: 'Instant startup (< 1 second)',
      hmr: 'Lightning-fast HMR',
      build: 'Fast production builds (uses Rollup)'
    },
    features: [
      'ES modules in development',
      'Native ESM support',
      'Optimized production builds',
      'Easy to configure',
      'Great TypeScript support',
      'Plugin ecosystem'
    ]
  };

  static projectStructure = {
    'vite.config.js': 'Vite configuration',
    'index.html': 'Entry HTML file',
    'src/': 'Source code',
    'public/': 'Static assets',
    'package.json': 'Dependencies'
  };

  static exampleConfig() {
    return `// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
});`;
  }
}

/**
 * NEXT.JS
 * 
 * Full-stack React framework
 */

class NextJSSetup {
  static createProject() {
    return {
      command: `npx create-next-app@latest my-app`,
      steps: [
        '1. Run: npx create-next-app@latest my-app',
        '2. Follow prompts (TypeScript, ESLint, etc.)',
        '3. cd my-app',
        '4. npm run dev'
      ]
    };
  }

  static features = {
    serverSideRendering: 'SSR support',
    staticSiteGeneration: 'SSG support',
    apiRoutes: 'Backend API routes',
    fileBasedRouting: 'Automatic routing',
    imageOptimization: 'Built-in image optimization',
    fontOptimization: 'Font optimization'
  };

  static whenToUse = [
    'Need SSR/SSG',
    'Full-stack application',
    'SEO important',
    'Want file-based routing',
    'Need API routes'
  ];
}

/**
 * PARCEL
 * 
 * Zero-config bundler
 */

class ParcelSetup {
  static createProject() {
    return {
      command: `npm create parcel-app my-app`,
      steps: [
        '1. Run: npm create parcel-app my-app',
        '2. cd my-app',
        '3. npm install',
        '4. npm start'
      ]
    };
  }

  static features = [
    'Zero configuration',
    'Fast builds',
    'Automatic code splitting',
    'Built-in hot reload',
    'Works out of the box'
  ];
}

/**
 * TURBOREPO
 * 
 * For monorepos
 */

class TurborepoSetup {
  static createProject() {
    return {
      command: `npx create-turbo@latest`,
      steps: [
        '1. Run: npx create-turbo@latest',
        '2. Follow prompts',
        '3. Select React template',
        '4. npm run dev'
      ]
    };
  }

  static features = [
    'Monorepo support',
    'Fast builds (caching)',
    'Parallel execution',
    'Incremental builds'
  ];

  static whenToUse = [
    'Multiple packages/apps',
    'Shared codebase',
    'Need build optimization',
    'Large projects'
  ];
}

// ============================================
// 4. COMPARISON TABLE
// ============================================

class ToolComparison {
  static comparison = {
    'Vite': {
      speed: '⭐⭐⭐⭐⭐',
      config: 'Easy',
      bestFor: 'SPA, general React apps',
      setup: 'npm create vite@latest',
      features: ['Fast HMR', 'ESM', 'Plugin system']
    },
    'Next.js': {
      speed: '⭐⭐⭐⭐',
      config: 'Moderate',
      bestFor: 'SSR, full-stack, SEO',
      setup: 'npx create-next-app@latest',
      features: ['SSR/SSG', 'API routes', 'File routing']
    },
    'Parcel': {
      speed: '⭐⭐⭐⭐',
      config: 'Zero config',
      bestFor: 'Quick prototypes',
      setup: 'npm create parcel-app',
      features: ['Zero config', 'Auto code split']
    },
    'Turborepo': {
      speed: '⭐⭐⭐⭐⭐',
      config: 'Moderate',
      bestFor: 'Monorepos',
      setup: 'npx create-turbo@latest',
      features: ['Caching', 'Parallel builds']
    }
  };

  static choose() {
    return {
      'General React app': 'Vite',
      'Need SSR/SEO': 'Next.js',
      'Quick prototype': 'Parcel',
      'Monorepo': 'Turborepo',
      'Learning React': 'Vite',
      'Production app': 'Vite or Next.js'
    };
  }
}

// ============================================
// 5. MIGRATION FROM CREATE-REACT-APP
// ============================================

class MigrationGuide {
  static fromCRAtoVite() {
    return {
      step1: {
        title: 'Create new Vite project',
        command: 'npm create vite@latest my-app -- --template react'
      },
      step2: {
        title: 'Copy source files',
        action: 'Copy src/ folder from CRA project'
      },
      step3: {
        title: 'Update imports',
        changes: [
          'Remove React imports (not needed in React 17+)',
          'Update public asset paths (use / instead of %PUBLIC_URL%)',
          'Update environment variables (use import.meta.env instead of process.env)'
        ]
      },
      step4: {
        title: 'Move index.html',
        action: 'Move public/index.html to root, update script tag'
      },
      step5: {
        title: 'Update package.json scripts',
        changes: {
          'start': 'vite',
          'build': 'vite build',
          'preview': 'vite preview'
        }
      },
      step6: {
        title: 'Install dependencies',
        command: 'npm install'
      }
    };
  }

  static environmentVariables() {
    return {
      cra: `// Create React App
process.env.REACT_APP_API_URL`,
      vite: `// Vite
import.meta.env.VITE_API_URL

// Note: Must prefix with VITE_`
    };
  }

  static publicAssets() {
    return {
      cra: `// Create React App
<img src="%PUBLIC_URL%/logo.png" />`,
      vite: `// Vite
<img src="/logo.png" />
// Or
import logo from './assets/logo.png';
<img src={logo} />`
    };
  }
}

// ============================================
// 6. COMPLETE SETUP EXAMPLES
// ============================================

class SetupExamples {
  // Vite setup
  static viteSetup() {
    return {
      commands: [
        '# Create project',
        'npm create vite@latest my-react-app -- --template react',
        '',
        '# Navigate',
        'cd my-react-app',
        '',
        '# Install dependencies',
        'npm install',
        '',
        '# Start dev server',
        'npm run dev',
        '',
        '# Build for production',
        'npm run build',
        '',
        '# Preview production build',
        'npm run preview'
      ],
      projectStructure: `my-react-app/
├── index.html          # Entry HTML
├── vite.config.js      # Vite config
├── package.json
├── public/             # Static assets
└── src/
    ├── main.jsx        # Entry point
    ├── App.jsx
    └── ...
`
    };
  }

  // Next.js setup
  static nextjsSetup() {
    return {
      commands: [
        '# Create project',
        'npx create-next-app@latest my-next-app',
        '',
        '# Navigate',
        'cd my-next-app',
        '',
        '# Start dev server',
        'npm run dev',
        '',
        '# Build for production',
        'npm run build',
        '',
        '# Start production server',
        'npm start'
      ],
      projectStructure: `my-next-app/
├── app/                # App router (Next.js 13+)
│   ├── layout.jsx
│   ├── page.jsx
│   └── ...
├── pages/              # Pages router (optional)
├── public/             # Static assets
├── next.config.js      # Next.js config
└── package.json
`
    };
  }

  // With TypeScript
  static withTypeScript() {
    return {
      vite: 'npm create vite@latest my-app -- --template react-ts',
      nextjs: 'npx create-next-app@latest my-app --typescript',
      parcel: 'npm create parcel-app my-app --template react-ts'
    };
  }
}

// ============================================
// 7. BEST PRACTICES FOR MODERN REACT
// ============================================

class ModernReactBestPractices {
  static practices = {
    useVite: {
      reason: 'Fastest development experience',
      command: 'npm create vite@latest'
    },
    useTypeScript: {
      reason: 'Type safety, better DX',
      command: 'Add --template react-ts'
    },
    useESLint: {
      reason: 'Code quality',
      setup: 'Usually included in templates'
    },
    usePrettier: {
      reason: 'Code formatting',
      setup: 'npm install -D prettier'
    },
    environmentVariables: {
      vite: 'Use VITE_ prefix',
      nextjs: 'Use NEXT_PUBLIC_ prefix'
    },
    folderStructure: {
      recommended: `src/
├── components/     # Reusable components
├── pages/         # Page components
├── hooks/         # Custom hooks
├── utils/         # Utility functions
├── services/      # API services
├── store/         # State management
└── assets/        # Images, fonts, etc.`
    }
  };
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. React 18: Concurrent features, automatic batching, new hooks
 * 2. React 19: Actions, use() hook, ref as prop, server components
 * 3. Create React App: Deprecated due to outdated tooling
 * 4. Vite: Recommended replacement (fast, modern)
 * 5. Next.js: For SSR/SSG and full-stack apps
 * 6. Migration: Copy src/, update env vars, update imports
 * 
 * FOR DEVELOPERS:
 * - Use Vite for new projects
 * - Use Next.js if you need SSR
 * - Migrate from CRA to Vite
 * - Stay updated with React versions
 */

export {
  React18Changes,
  React19Changes,
  CreateReactAppDeprecation,
  ViteSetup,
  NextJSSetup,
  ParcelSetup,
  TurborepoSetup,
  ToolComparison,
  MigrationGuide,
  SetupExamples,
  ModernReactBestPractices
};
