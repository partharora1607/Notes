/**
 * ============================================
 * BACKEND TESTING - COMPLETE GUIDE
 * ============================================
 * 
 * This file covers:
 * - Testing fundamentals
 * - Jest setup and configuration
 * - Unit testing
 * - Integration testing
 * - API testing with Supertest
 * - Test coverage
 * - Mocking and stubs
 * - Testing best practices
 */

// ============================================
// 1. TESTING FUNDAMENTALS
// ============================================

/**
 * TYPES OF TESTING:
 * 
 * 1. Unit Tests: Test individual functions/modules
 * 2. Integration Tests: Test multiple components together
 * 3. API Tests: Test HTTP endpoints
 * 4. E2E Tests: Test complete user flows
 * 
 * TESTING PYRAMID:
 * - Many Unit Tests (fast, cheap)
 * - Some Integration Tests (medium speed)
 * - Few E2E Tests (slow, expensive)
 */

// ============================================
// 2. JEST SETUP
// ============================================

/**
 * INSTALLATION:
 * npm install --save-dev jest
 * npm install --save-dev @types/jest
 * 
 * PACKAGE.JSON:
 * {
 *   "scripts": {
 *     "test": "jest",
 *     "test:watch": "jest --watch",
 *     "test:coverage": "jest --coverage"
 *   }
 * }
 */

// Jest configuration (jest.config.js)
class JestConfig {
  static config() {
    return {
      testEnvironment: 'node',
      coveragePathIgnorePatterns: [
        '/node_modules/',
        '/tests/'
      ],
      testMatch: [
        '**/__tests__/**/*.js',
        '**/?(*.)+(spec|test).js'
      ],
      collectCoverageFrom: [
        '**/*.js',
        '!**/node_modules/**',
        '!**/tests/**'
      ]
    };
  }
}

// ============================================
// 3. UNIT TESTING
// ============================================

// Example function to test
function calculateTotal(items) {
  if (!Array.isArray(items)) {
    throw new Error('Items must be an array');
  }
  return items.reduce((total, item) => total + (item.price || 0), 0);
}

// Unit test example
class UnitTesting {
  static example() {
    return {
      testFile: `
// calculateTotal.test.js
const { calculateTotal } = require('./calculateTotal');

describe('calculateTotal', () => {
  test('should return 0 for empty array', () => {
    expect(calculateTotal([])).toBe(0);
  });

  test('should calculate total correctly', () => {
    const items = [
      { price: 10 },
      { price: 20 },
      { price: 30 }
    ];
    expect(calculateTotal(items)).toBe(60);
  });

  test('should handle items without price', () => {
    const items = [
      { price: 10 },
      {},
      { price: 20 }
    ];
    expect(calculateTotal(items)).toBe(30);
  });

  test('should throw error for non-array input', () => {
    expect(() => calculateTotal('not an array')).toThrow('Items must be an array');
  });
});`
    };
  }
}

// ============================================
// 4. INTEGRATION TESTING
// ============================================

class IntegrationTesting {
  // Database integration test
  static databaseTest() {
    return {
      example: `
// user.integration.test.js
const { User } = require('./models/User');
const { connectDB, disconnectDB } = require('./db');

describe('User Integration Tests', () => {
  beforeAll(async () => {
    await connectDB();
  });

  afterAll(async () => {
    await disconnectDB();
  });

  beforeEach(async () => {
    await User.deleteMany({});
  });

  test('should create and find user', async () => {
    const userData = {
      name: 'John Doe',
      email: 'john@example.com'
    };

    const user = await User.create(userData);
    expect(user._id).toBeDefined();
    expect(user.name).toBe(userData.name);

    const foundUser = await User.findById(user._id);
    expect(foundUser.email).toBe(userData.email);
  });

  test('should update user', async () => {
    const user = await User.create({ name: 'John', email: 'john@example.com' });
    
    user.name = 'Jane';
    await user.save();

    const updatedUser = await User.findById(user._id);
    expect(updatedUser.name).toBe('Jane');
  });

  test('should delete user', async () => {
    const user = await User.create({ name: 'John', email: 'john@example.com' });
    
    await User.findByIdAndDelete(user._id);

    const deletedUser = await User.findById(user._id);
    expect(deletedUser).toBeNull();
  });
});`
    };
  }
}

// ============================================
// 5. API TESTING WITH SUPERTEST
// ============================================

/**
 * INSTALLATION:
 * npm install --save-dev supertest
 */

class APITesting {
  static setup() {
    return {
      example: `
// user.api.test.js
const request = require('supertest');
const app = require('./app');
const { User } = require('./models/User');

describe('User API', () => {
  beforeEach(async () => {
    await User.deleteMany({});
  });

  describe('GET /api/users', () => {
    test('should return empty array when no users', async () => {
      const response = await request(app)
        .get('/api/users')
        .expect(200);

      expect(response.body.data).toEqual([]);
    });

    test('should return all users', async () => {
      await User.create([
        { name: 'John', email: 'john@example.com' },
        { name: 'Jane', email: 'jane@example.com' }
      ]);

      const response = await request(app)
        .get('/api/users')
        .expect(200);

      expect(response.body.data).toHaveLength(2);
    });

    test('should support pagination', async () => {
      // Create 15 users
      for (let i = 0; i < 15; i++) {
        await User.create({ name: \`User \${i}\`, email: \`user\${i}@example.com\` });
      }

      const response = await request(app)
        .get('/api/users?page=1&limit=10')
        .expect(200);

      expect(response.body.data).toHaveLength(10);
      expect(response.body.meta.pagination.total).toBe(15);
    });
  });

  describe('POST /api/users', () => {
    test('should create new user', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/users')
        .send(userData)
        .expect(201);

      expect(response.body.data.name).toBe(userData.name);
      expect(response.body.data.email).toBe(userData.email);
      expect(response.body.data.password).toBeUndefined(); // Should not return password
    });

    test('should return 400 for invalid data', async () => {
      const response = await request(app)
        .post('/api/users')
        .send({ name: 'John' }) // Missing email
        .expect(400);

      expect(response.body.error).toBeDefined();
    });
  });

  describe('GET /api/users/:id', () => {
    test('should return user by id', async () => {
      const user = await User.create({
        name: 'John',
        email: 'john@example.com'
      });

      const response = await request(app)
        .get(\`/api/users/\${user._id}\`)
        .expect(200);

      expect(response.body.data.name).toBe('John');
    });

    test('should return 404 for non-existent user', async () => {
      const fakeId = '507f1f77bcf86cd799439011';
      
      await request(app)
        .get(\`/api/users/\${fakeId}\`)
        .expect(404);
    });
  });

  describe('PATCH /api/users/:id', () => {
    test('should update user', async () => {
      const user = await User.create({
        name: 'John',
        email: 'john@example.com'
      });

      const response = await request(app)
        .patch(\`/api/users/\${user._id}\`)
        .send({ name: 'Jane' })
        .expect(200);

      expect(response.body.data.name).toBe('Jane');
    });
  });

  describe('DELETE /api/users/:id', () => {
    test('should delete user', async () => {
      const user = await User.create({
        name: 'John',
        email: 'john@example.com'
      });

      await request(app)
        .delete(\`/api/users/\${user._id}\`)
        .expect(204);

      const deletedUser = await User.findById(user._id);
      expect(deletedUser).toBeNull();
    });
  });
});`
    };
  }

  // Authentication testing
  static authTesting() {
    return {
      example: `
describe('Authentication', () => {
  test('should login with valid credentials', async () => {
    await User.create({
      email: 'john@example.com',
      password: await bcrypt.hash('password123', 10)
    });

    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'john@example.com',
        password: 'password123'
      })
      .expect(200);

    expect(response.body.data.token).toBeDefined();
  });

  test('should return 401 for invalid credentials', async () => {
    await request(app)
      .post('/api/auth/login')
      .send({
        email: 'john@example.com',
        password: 'wrongpassword'
      })
      .expect(401);
  });

  test('should require authentication for protected routes', async () => {
    await request(app)
      .get('/api/users/me')
      .expect(401);
  });

  test('should access protected route with valid token', async () => {
    const user = await User.create({
      email: 'john@example.com',
      password: await bcrypt.hash('password123', 10)
    });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);

    const response = await request(app)
      .get('/api/users/me')
      .set('Authorization', \`Bearer \${token}\`)
      .expect(200);

    expect(response.body.data.email).toBe('john@example.com');
  });
});`
    };
  }
}

// ============================================
// 6. MOCKING AND STUBS
// ============================================

class Mocking {
  // Mock external API calls
  static mockExternalAPI() {
    return {
      example: `
// Mock axios/fetch calls
jest.mock('axios');

const axios = require('axios');

test('should handle external API call', async () => {
  axios.get.mockResolvedValue({
    data: { name: 'John', email: 'john@example.com' }
  });

  const result = await fetchUserData(123);
  
  expect(result.name).toBe('John');
  expect(axios.get).toHaveBeenCalledWith('https://api.example.com/users/123');
});`
    };
  }

  // Mock database
  static mockDatabase() {
    return {
      example: `
// Mock Mongoose model
jest.mock('./models/User');

const User = require('./models/User');

test('should find user', async () => {
  User.findById.mockResolvedValue({
    _id: '123',
    name: 'John',
    email: 'john@example.com'
  });

  const user = await getUserById('123');
  
  expect(user.name).toBe('John');
  expect(User.findById).toHaveBeenCalledWith('123');
});`
    };
  }

  // Mock functions
  static mockFunctions() {
    return {
      example: `
// Mock a function
const calculateTax = jest.fn((amount) => amount * 0.1);

test('should calculate tax', () => {
  const result = calculateTax(100);
  expect(result).toBe(10);
  expect(calculateTax).toHaveBeenCalledWith(100);
});

// Mock with implementation
const sendEmail = jest.fn().mockResolvedValue({ success: true });

test('should send email', async () => {
  await sendEmail('user@example.com', 'Hello');
  expect(sendEmail).toHaveBeenCalledWith('user@example.com', 'Hello');
});`
    };
  }
}

// ============================================
// 7. TEST COVERAGE
// ============================================

class TestCoverage {
  static setup() {
    return {
      command: 'npm test -- --coverage',
      output: `
File      | % Stmts | % Branch | % Funcs | % Lines
----------|---------|----------|---------|--------
All files |   85.5  |   80.2   |   90.1  |   85.5
`,
      goal: 'Aim for 80%+ coverage',
      important: [
        'Focus on critical paths',
        'Don\'t aim for 100% (not practical)',
        'Cover edge cases',
        'Test error handling'
      ]
    };
  }
}

// ============================================
// 8. TESTING BEST PRACTICES
// ============================================

class TestingBestPractices {
  static practices() {
    return {
      naming: [
        'Use descriptive test names',
        'Follow pattern: "should [expected behavior] when [condition]"',
        'Example: "should return 404 when user not found"'
      ],
      structure: [
        'Arrange: Set up test data',
        'Act: Execute the code',
        'Assert: Check the results'
      ],
      isolation: [
        'Each test should be independent',
        'Clean up after tests',
        'Use beforeEach/afterEach',
        'Don\'t rely on test execution order'
      ],
      assertions: [
        'One assertion per test (when possible)',
        'Use specific matchers',
        'Test both success and failure cases'
      ],
      performance: [
        'Keep tests fast',
        'Use mocks for slow operations',
        'Run tests in parallel',
        'Use test database'
      ]
    };
  }

  // Test structure example
  static testStructure() {
    return {
      example: `
describe('User Service', () => {
  // Setup
  beforeEach(() => {
    // Arrange: Set up test data
  });

  afterEach(() => {
    // Cleanup
  });

  describe('createUser', () => {
    test('should create user with valid data', () => {
      // Arrange
      const userData = { name: 'John', email: 'john@example.com' };
      
      // Act
      const user = createUser(userData);
      
      // Assert
      expect(user.name).toBe('John');
      expect(user.email).toBe('john@example.com');
    });

    test('should throw error with invalid email', () => {
      // Arrange
      const userData = { name: 'John', email: 'invalid-email' };
      
      // Act & Assert
      expect(() => createUser(userData)).toThrow('Invalid email');
    });
  });
});`
    };
  }
}

// ============================================
// 9. TESTING ASYNC CODE
// ============================================

class AsyncTesting {
  static examples() {
    return {
      promises: `
test('should handle async operations', async () => {
  const result = await asyncFunction();
  expect(result).toBeDefined();
});`,
      callbacks: `
test('should handle callbacks', (done) => {
  callbackFunction((error, result) => {
    expect(error).toBeNull();
    expect(result).toBeDefined();
    done();
  });
});`,
      timers: `
jest.useFakeTimers();

test('should handle timeouts', () => {
  const callback = jest.fn();
  setTimeout(callback, 1000);
  
  jest.advanceTimersByTime(1000);
  
  expect(callback).toHaveBeenCalled();
});`
    };
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * TESTING BEST PRACTICES:
 * 
 * 1. Write tests before or alongside code
 * 2. Test behavior, not implementation
 * 3. Keep tests independent
 * 4. Use descriptive test names
 * 5. Mock external dependencies
 * 6. Aim for good coverage (80%+)
 * 7. Test edge cases and errors
 * 8. Keep tests fast
 */

module.exports = {
  JestConfig,
  UnitTesting,
  IntegrationTesting,
  APITesting,
  Mocking,
  TestCoverage,
  TestingBestPractices,
  AsyncTesting
};
