/**
 * ============================================
 * TESTING EXPRESS.JS APPLICATIONS
 * ============================================
 * 
 * 1. Unit testing
 * 2. Integration testing
 * 3. API testing with Supertest
 * 4. Mocking
 * 5. Test coverage
 */

const express = require('express');
const app = express();

// ============================================
// 1. UNIT TESTING
// ============================================

/**
 * Test individual functions
 * npm install --save-dev jest
 */

// Example function to test
const calculateTotal = (items) => {
  return items.reduce((sum, item) => sum + item.price, 0);
};

// Unit test example (Jest)
// test('calculateTotal should sum item prices', () => {
//   const items = [
//     { price: 10 },
//     { price: 20 },
//     { price: 30 }
//   ];
//   expect(calculateTotal(items)).toBe(60);
// });

// ============================================
// 2. INTEGRATION TESTING
// ============================================

/**
 * Test multiple components together
 * npm install --save-dev supertest
 */

const request = require('supertest');

// Test setup
describe('User API', () => {
  let app;
  
  beforeEach(() => {
    app = express();
    app.use(express.json());
    // Setup routes
  });
  
  afterEach(() => {
    // Cleanup
  });
  
  // Test GET /api/users
  test('GET /api/users should return users', async () => {
    const response = await request(app)
      .get('/api/users')
      .expect(200)
      .expect('Content-Type', /json/);
    
    expect(response.body).toHaveProperty('users');
    expect(Array.isArray(response.body.users)).toBe(true);
  });
  
  // Test POST /api/users
  test('POST /api/users should create user', async () => {
    const newUser = {
      name: 'John',
      email: 'john@example.com'
    };
    
    const response = await request(app)
      .post('/api/users')
      .send(newUser)
      .expect(201);
    
    expect(response.body).toHaveProperty('user');
    expect(response.body.user.name).toBe(newUser.name);
  });
  
  // Test with authentication
  test('GET /api/profile requires authentication', async () => {
    await request(app)
      .get('/api/profile')
      .expect(401);
  });
  
  test('GET /api/profile with token', async () => {
    const token = 'valid-token';
    
    await request(app)
      .get('/api/profile')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
  });
});

// ============================================
// 3. API TESTING WITH SUPERTEST
// ============================================

/**
 * Complete API testing examples
 */

// Test CRUD operations
describe('CRUD Operations', () => {
  test('Create user', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({ name: 'John', email: 'john@example.com' })
      .expect(201);
    
    expect(response.body.user).toHaveProperty('id');
  });
  
  test('Get user by ID', async () => {
    const userId = '123';
    
    const response = await request(app)
      .get(`/api/users/${userId}`)
      .expect(200);
    
    expect(response.body.user.id).toBe(userId);
  });
  
  test('Update user', async () => {
    const userId = '123';
    
    const response = await request(app)
      .put(`/api/users/${userId}`)
      .send({ name: 'Jane' })
      .expect(200);
    
    expect(response.body.user.name).toBe('Jane');
  });
  
  test('Delete user', async () => {
    const userId = '123';
    
    await request(app)
      .delete(`/api/users/${userId}`)
      .expect(204);
  });
});

// Test error handling
describe('Error Handling', () => {
  test('404 for non-existent route', async () => {
    await request(app)
      .get('/api/nonexistent')
      .expect(404);
  });
  
  test('400 for invalid data', async () => {
    await request(app)
      .post('/api/users')
      .send({}) // Missing required fields
      .expect(400);
  });
  
  test('500 for server error', async () => {
    // Mock database error
    await request(app)
      .get('/api/users')
      .expect(500);
  });
});

// ============================================
// 4. MOCKING
// ============================================

/**
 * Mock dependencies for testing
 */

// Mock database
jest.mock('./models/User', () => ({
  find: jest.fn(),
  findById: jest.fn(),
  create: jest.fn()
}));

// Mock external services
jest.mock('./services/emailService', () => ({
  sendEmail: jest.fn().mockResolvedValue(true)
}));

// Usage in tests
test('should send email on user creation', async () => {
  const { sendEmail } = require('./services/emailService');
  
  await request(app)
    .post('/api/users')
    .send({ name: 'John', email: 'john@example.com' })
    .expect(201);
  
  expect(sendEmail).toHaveBeenCalledWith('john@example.com', 'Welcome!');
});

// Mock middleware
const mockAuth = (req, res, next) => {
  req.user = { id: 1, name: 'Test User' };
  next();
};

app.use('/api', mockAuth);

// ============================================
// 5. TEST DATABASE
// ============================================

/**
 * Use separate test database
 */

const setupTestDB = async () => {
  // Connect to test database
  await mongoose.connect(process.env.MONGODB_TEST_URI);
};

const teardownTestDB = async () => {
  // Drop test database
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
};

beforeAll(setupTestDB);
afterAll(teardownTestDB);

// Clean database between tests
beforeEach(async () => {
  await User.deleteMany({});
});

// ============================================
// 6. TEST COVERAGE
// ============================================

/**
 * Measure test coverage
 * npm install --save-dev jest-coverage
 */

// jest.config.js
// module.exports = {
//   collectCoverage: true,
//   coverageDirectory: 'coverage',
//   coverageThreshold: {
//     global: {
//       branches: 80,
//       functions: 80,
//       lines: 80,
//       statements: 80
//     }
//   }
// };

// ============================================
// 7. E2E TESTING
// ============================================

/**
 * End-to-end testing
 */

describe('E2E User Flow', () => {
  test('Complete user registration flow', async () => {
    // 1. Register user
    const registerResponse = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'John',
        email: 'john@example.com',
        password: 'password123'
      })
      .expect(201);
    
    const { token } = registerResponse.body;
    
    // 2. Get profile
    await request(app)
      .get('/api/profile')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    
    // 3. Update profile
    await request(app)
      .put('/api/profile')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Jane' })
      .expect(200);
  });
});

// ============================================
// 8. PERFORMANCE TESTING
// ============================================

/**
 * Test API performance
 */

test('API should respond within 100ms', async () => {
  const start = Date.now();
  
  await request(app)
    .get('/api/users')
    .expect(200);
  
  const duration = Date.now() - start;
  expect(duration).toBeLessThan(100);
});

// Load testing with multiple requests
test('API should handle concurrent requests', async () => {
  const requests = Array(10).fill().map(() =>
    request(app).get('/api/users')
  );
  
  const responses = await Promise.all(requests);
  
  responses.forEach(response => {
    expect(response.status).toBe(200);
  });
});

// ============================================
// SUMMARY
// ============================================

/**
 * TESTING SUMMARY:
 * 
 * 1. Unit Tests: Test individual functions
 * 2. Integration: Test components together
 * 3. Supertest: Test HTTP endpoints
 * 4. Mocking: Mock dependencies
 * 5. Test DB: Separate test database
 * 6. Coverage: Measure test coverage
 * 7. E2E: Test complete flows
 * 8. Performance: Test response times
 */