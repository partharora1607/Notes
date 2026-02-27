/**
 * ============================================
 * TAILWIND CSS - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Core concepts (Utility-first)
 * - Responsive design (sm, md, lg)
 * - Flexbox & Grid
 * - Spacing, sizing, typography
 * - Colors & theming
 * - Conditional classes
 * - Dark mode
 * - Custom config (tailwind.config.js)
 * - Reusable components with Tailwind
 * - Tailwind vs CSS Modules
 */

// ============================================
// 1. CORE CONCEPTS
// ============================================

/**
 * TAILWIND CSS
 * 
 * What is it?
 * - Utility-first CSS framework
 * - Build custom designs without leaving HTML
 * - Highly customizable
 * - Small production bundle
 * 
 * Philosophy:
 * - Utility classes instead of custom CSS
 * - Compose utilities to build components
 * - No need to write custom CSS
 * 
 * Installation:
 * npm install -D tailwindcss
 * npx tailwindcss init
 */

// Basic Example
function BasicTailwind() {
  return (
    <div className="bg-blue-500 text-white p-4 rounded-lg">
      <h1 className="text-2xl font-bold">Hello Tailwind</h1>
      <p className="mt-2">This is a Tailwind CSS example</p>
    </div>
  );
}

// ============================================
// 2. RESPONSIVE DESIGN
// ============================================

/**
 * RESPONSIVE DESIGN
 * 
 * Breakpoints:
 * - sm: 640px
 * - md: 768px
 * - lg: 1024px
 * - xl: 1280px
 * - 2xl: 1536px
 * 
 * Syntax:
 * - Default: Mobile-first
 * - sm: Small screens and up
 * - md: Medium screens and up
 * - lg: Large screens and up
 */

// Responsive Example
function ResponsiveExample() {
  return (
    <div className="
      text-sm 
      sm:text-base 
      md:text-lg 
      lg:text-xl
      p-4
      sm:p-6
      md:p-8
      lg:p-10
    ">
      Responsive text and padding
    </div>
  );
}

// Responsive Grid
function ResponsiveGrid() {
  return (
    <div className="
      grid
      grid-cols-1
      sm:grid-cols-2
      md:grid-cols-3
      lg:grid-cols-4
      gap-4
    ">
      <div className="bg-blue-500 p-4">Item 1</div>
      <div className="bg-green-500 p-4">Item 2</div>
      <div className="bg-red-500 p-4">Item 3</div>
      <div className="bg-yellow-500 p-4">Item 4</div>
    </div>
  );
}

// Responsive Visibility
function ResponsiveVisibility() {
  return (
    <div>
      <div className="block sm:hidden">Mobile only</div>
      <div className="hidden sm:block md:hidden">Tablet only</div>
      <div className="hidden md:block">Desktop and up</div>
    </div>
  );
}

// ============================================
// 3. FLEXBOX & GRID
// ============================================

// Flexbox Examples
function FlexboxExamples() {
  return (
    <div>
      {/* Flex Container */}
      <div className="flex">
        <div className="flex-1">Item 1</div>
        <div className="flex-1">Item 2</div>
        <div className="flex-1">Item 3</div>
      </div>
      
      {/* Flex with Justify */}
      <div className="flex justify-center">
        <div>Centered</div>
      </div>
      
      {/* Flex with Align */}
      <div className="flex items-center">
        <div>Vertically centered</div>
      </div>
      
      {/* Flex Direction */}
      <div className="flex flex-col">
        <div>Item 1</div>
        <div>Item 2</div>
      </div>
      
      {/* Flex Wrap */}
      <div className="flex flex-wrap">
        <div className="w-1/3">Item</div>
        <div className="w-1/3">Item</div>
        <div className="w-1/3">Item</div>
      </div>
    </div>
  );
}

// Grid Examples
function GridExamples() {
  return (
    <div>
      {/* Basic Grid */}
      <div className="grid grid-cols-3 gap-4">
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
      </div>
      
      {/* Grid with Rows */}
      <div className="grid grid-cols-2 grid-rows-3 gap-4">
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
        <div>Item 4</div>
      </div>
      
      {/* Grid Span */}
      <div className="grid grid-cols-4 gap-4">
        <div className="col-span-2">Spans 2 columns</div>
        <div>Item</div>
        <div>Item</div>
      </div>
    </div>
  );
}

// ============================================
// 4. SPACING, SIZING, TYPOGRAPHY
// ============================================

// Spacing
function SpacingExample() {
  return (
    <div>
      {/* Padding */}
      <div className="p-4">Padding all sides</div>
      <div className="px-4 py-2">Padding x and y</div>
      <div className="pt-4 pb-2 pl-6 pr-8">Individual padding</div>
      
      {/* Margin */}
      <div className="m-4">Margin all sides</div>
      <div className="mx-auto">Centered with auto margin</div>
      <div className="mt-4 mb-2">Margin top and bottom</div>
      
      {/* Gap (for flex/grid) */}
      <div className="flex gap-4">
        <div>Item 1</div>
        <div>Item 2</div>
      </div>
    </div>
  );
}

// Sizing
function SizingExample() {
  return (
    <div>
      {/* Width */}
      <div className="w-full">Full width</div>
      <div className="w-1/2">Half width</div>
      <div className="w-64">Fixed width (256px)</div>
      
      {/* Height */}
      <div className="h-screen">Full screen height</div>
      <div className="h-32">Fixed height (128px)</div>
      
      {/* Min/Max */}
      <div className="min-w-0 max-w-xl">Min and max width</div>
      <div className="min-h-screen">Min height</div>
    </div>
  );
}

// Typography
function TypographyExample() {
  return (
    <div>
      {/* Font Size */}
      <p className="text-xs">Extra small</p>
      <p className="text-sm">Small</p>
      <p className="text-base">Base</p>
      <p className="text-lg">Large</p>
      <p className="text-xl">Extra large</p>
      <p className="text-2xl">2XL</p>
      <p className="text-3xl">3XL</p>
      
      {/* Font Weight */}
      <p className="font-thin">Thin</p>
      <p className="font-normal">Normal</p>
      <p className="font-bold">Bold</p>
      <p className="font-extrabold">Extra bold</p>
      
      {/* Text Alignment */}
      <p className="text-left">Left aligned</p>
      <p className="text-center">Center aligned</p>
      <p className="text-right">Right aligned</p>
      
      {/* Text Decoration */}
      <p className="underline">Underlined</p>
      <p className="line-through">Strikethrough</p>
      <p className="no-underline">No underline</p>
      
      {/* Text Transform */}
      <p className="uppercase">Uppercase</p>
      <p className="lowercase">Lowercase</p>
      <p className="capitalize">Capitalize</p>
    </div>
  );
}

// ============================================
// 5. COLORS & THEMING
// ============================================

// Colors
function ColorsExample() {
  return (
    <div>
      {/* Background Colors */}
      <div className="bg-blue-500">Blue background</div>
      <div className="bg-red-500">Red background</div>
      <div className="bg-green-500">Green background</div>
      
      {/* Text Colors */}
      <p className="text-blue-500">Blue text</p>
      <p className="text-red-500">Red text</p>
      <p className="text-gray-500">Gray text</p>
      
      {/* Border Colors */}
      <div className="border-2 border-blue-500">Blue border</div>
      
      {/* Opacity */}
      <div className="bg-blue-500 opacity-50">50% opacity</div>
      <div className="bg-blue-500 bg-opacity-75">75% opacity</div>
    </div>
  );
}

// Custom Colors (in tailwind.config.js)
const tailwindConfigExample = `
module.exports = {
  theme: {
    extend: {
      colors: {
        'brand-blue': '#1e40af',
        'brand-red': '#dc2626',
      }
    }
  }
}
`;

// Using Custom Colors
function CustomColorsExample() {
  return (
    <div className="bg-brand-blue text-white p-4">
      Using custom brand color
    </div>
  );
}

// ============================================
// 6. CONDITIONAL CLASSES
// ============================================

// Conditional with Template Literals
function ConditionalClasses() {
  const isActive = true;
  const variant = 'primary';
  
  return (
    <button className={`
      px-4 py-2 rounded
      ${isActive ? 'bg-blue-500' : 'bg-gray-500'}
      ${variant === 'primary' ? 'text-white' : 'text-black'}
      hover:bg-blue-600
      active:bg-blue-700
    `}>
      Button
    </button>
  );
}

// Using clsx or classnames
import clsx from 'clsx';

function ConditionalWithClsx() {
  const isActive = true;
  const isDisabled = false;
  
  return (
    <button
      className={clsx(
        'px-4 py-2 rounded',
        {
          'bg-blue-500': isActive,
          'bg-gray-500': !isActive,
          'opacity-50 cursor-not-allowed': isDisabled
        }
      )}
    >
      Button
    </button>
  );
}

// ============================================
// 7. DARK MODE
// ============================================

/**
 * DARK MODE
 * 
 * Configuration (tailwind.config.js):
 * module.exports = {
 *   darkMode: 'class', // or 'media'
 *   // ...
 * }
 */

// Dark Mode Example
function DarkModeExample() {
  return (
    <div className="
      bg-white
      dark:bg-gray-800
      text-gray-900
      dark:text-white
      p-4
    ">
      <h1 className="text-2xl font-bold">Dark Mode Example</h1>
      <p>This adapts to dark mode</p>
    </div>
  );
}

// Toggle Dark Mode
function DarkModeToggle() {
  const [darkMode, setDarkMode] = useState(false);
  
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);
  
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded"
    >
      Toggle Dark Mode
    </button>
  );
}

// ============================================
// 8. CUSTOM CONFIG
// ============================================

/**
 * tailwind.config.js
 * 
 * Customization:
 * - Colors
 * - Spacing
 * - Fonts
 * - Breakpoints
 * - Plugins
 */

const fullTailwindConfig = `
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#1e40af',
          secondary: '#dc2626',
        }
      },
      spacing: {
        '128': '32rem',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      screens: {
        'xs': '475px',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
`;

// ============================================
// 9. REUSABLE COMPONENTS
// ============================================

// Button Component
function Button({ children, variant = 'primary', size = 'md', ...props }) {
  const baseClasses = 'font-semibold rounded-lg transition-colors';
  
  const variantClasses = {
    primary: 'bg-blue-500 text-white hover:bg-blue-600',
    secondary: 'bg-gray-500 text-white hover:bg-gray-600',
    danger: 'bg-red-500 text-white hover:bg-red-600'
  };
  
  const sizeClasses = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };
  
  return (
    <button
      className={clsx(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size]
      )}
      {...props}
    >
      {children}
    </button>
  );
}

// Card Component
function Card({ children, className = '' }) {
  return (
    <div className={clsx(
      'bg-white rounded-lg shadow-md p-6',
      className
    )}>
      {children}
    </div>
  );
}

// Input Component
function Input({ label, error, ...props }) {
  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <input
        className={clsx(
          'w-full px-3 py-2 border rounded-md',
          'focus:outline-none focus:ring-2 focus:ring-blue-500',
          error && 'border-red-500'
        )}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}

// ============================================
// 10. TAILWIND vs CSS MODULES
// ============================================

/**
 * TAILWIND vs CSS MODULES
 * 
 * Tailwind:
 * - Utility-first
 * - No custom CSS files
 * - Faster development
 * - Consistent design
 * - Smaller bundle (with purging)
 * 
 * CSS Modules:
 * - Scoped styles
 * - Traditional CSS
 * - More control
 * - Better for complex animations
 * - Larger bundle
 */

// Tailwind Example (already shown above)

// CSS Modules Example
const styles = {
  container: 'container',
  title: 'title',
  button: 'button'
};

function CSSModulesExample() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Title</h1>
      <button className={styles.button}>Button</button>
    </div>
  );
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Utility-first: Compose utilities to build designs
 * 2. Responsive: Mobile-first with breakpoints
 * 3. Flexbox & Grid: Powerful layout utilities
 * 4. Spacing: Consistent spacing scale
 * 5. Typography: Comprehensive text utilities
 * 6. Colors: Extensive color palette
 * 7. Dark mode: Built-in dark mode support
 * 8. Custom config: Highly customizable
 * 9. Components: Build reusable components
 * 10. vs CSS Modules: Different approaches
 * 
 * BEST PRACTICES:
 * - Use responsive utilities
 * - Leverage utility composition
 * - Use custom config for brand colors
 * - Build reusable components
 * - Use clsx for conditional classes
 * - Enable dark mode
 * 
 * NEXT STEPS:
 * - Practice building components
 * - Explore Tailwind plugins
 * - Learn advanced patterns
 */

export {
  BasicTailwind,
  ResponsiveExample,
  ResponsiveGrid,
  ResponsiveVisibility,
  FlexboxExamples,
  GridExamples,
  SpacingExample,
  SizingExample,
  TypographyExample,
  ColorsExample,
  CustomColorsExample,
  ConditionalClasses,
  ConditionalWithClsx,
  DarkModeExample,
  DarkModeToggle,
  Button,
  Card,
  Input,
  CSSModulesExample
};
