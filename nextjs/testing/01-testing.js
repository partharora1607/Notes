/**
 * ============================================
 * TESTING IN NEXT.JS
 * ============================================
 * 
 * This file covers:
 * - Unit testing
 * - Integration testing
 * - Playwright / Cypress (awareness)
 * - Testing Server Components
 */

// ============================================
// 1. UNIT TESTING
// ============================================

class Testing {
  static jestSetup() {
    return {
      installation: `npm install -D jest @testing-library/react @testing-library/jest-dom`,
      example: `// __tests__/Button.test.jsx
import { render, screen } from '@testing-library/react';
import Button from '@/components/Button';

test('renders button', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});`
    };
  }

  static serverComponents() {
    return {
      note: 'Server Components are async, test differently',
      approach: 'Test the rendered output, not the component directly'
    };
  }
}

export { Testing };
