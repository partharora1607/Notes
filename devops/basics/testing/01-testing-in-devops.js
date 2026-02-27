/**
 * ============================================
 * TESTING IN DEVOPS
 * ============================================
 * 
 * 1. Unit Testing
 * 2. Integration Testing
 * 3. Smoke Testing
 * 4. Load Testing
 * 5. Chaos Testing
 * 6. Test Automation
 * 7. Multiple Examples
 */

// ============================================
// 1. UNIT TESTING
// ============================================

/**
 * UNIT TESTING:
 * 
 * Test individual components.
 * Fast execution.
 * Isolated tests.
 */

// Unit Test Example (Jest)
const unitTestExample = `
// math.js
function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

module.exports = { add, multiply };

// math.test.js
const { add, multiply } = require('./math');

describe('Math functions', () => {
  test('adds 1 + 2 to equal 3', () => {
    expect(add(1, 2)).toBe(3);
  });
  
  test('multiplies 2 * 3 to equal 6', () => {
    expect(multiply(2, 3)).toBe(6);
  });
});
`;

// ============================================
// 2. INTEGRATION TESTING
// ============================================

/**
 * INTEGRATION TESTING:
 * 
 * Test component interactions.
 * Test with real dependencies.
 */

// Integration Test Example
const integrationTestExample = `
// api.test.js
const request = require('supertest');
const app = require('./app');

describe('API Integration Tests', () => {
  test('GET /users returns user list', async () => {
    const response = await request(app)
      .get('/users')
      .expect(200);
    
    expect(response.body).toHaveProperty('users');
    expect(Array.isArray(response.body.users)).toBe(true);
  });
  
  test('POST /users creates new user', async () => {
    const newUser = {
      name: 'John',
      email: 'john@example.com'
    };
    
    const response = await request(app)
      .post('/users')
      .send(newUser)
      .expect(201);
    
    expect(response.body).toHaveProperty('id');
    expect(response.body.name).toBe(newUser.name);
  });
});
`;

// ============================================
// 3. SMOKE TESTING
// ============================================

/**
 * SMOKE TESTING:
 * 
 * Basic functionality tests.
 * Quick validation.
 * After deployment.
 */

// Smoke Test Example
const smokeTestExample = `
// smoke-test.sh
#!/bin/bash

BASE_URL="http://localhost:3000"

echo "Running smoke tests..."

# Test health endpoint
if curl -f "$BASE_URL/health" > /dev/null 2>&1; then
  echo "✓ Health check passed"
else
  echo "✗ Health check failed"
  exit 1
fi

# Test API endpoint
if curl -f "$BASE_URL/api/status" > /dev/null 2>&1; then
  echo "✓ API status check passed"
else
  echo "✗ API status check failed"
  exit 1
fi

# Test database connection
if curl -f "$BASE_URL/api/db/check" > /dev/null 2>&1; then
  echo "✓ Database check passed"
else
  echo "✗ Database check failed"
  exit 1
fi

echo "All smoke tests passed!"
`;

// ============================================
// 4. LOAD TESTING
// ============================================

/**
 * LOAD TESTING:
 * 
 * Test under expected load.
 * Identify bottlenecks.
 * Performance validation.
 */

// Load Test Example (Artillery)
const loadTestExample = `
# artillery-config.yml
config:
  target: 'http://localhost:3000'
  phases:
    - duration: 60
      arrivalRate: 10
      name: "Warm up"
    - duration: 120
      arrivalRate: 20
      name: "Ramp up load"
    - duration: 300
      arrivalRate: 50
      name: "Sustained load"
  processor: "./processor.js"

scenarios:
  - name: "API Load Test"
    flow:
      - get:
          url: "/api/users"
      - think: 1
      - post:
          url: "/api/users"
          json:
            name: "{{ $randomString() }}"
            email: "{{ $randomEmail() }}"
`;

// Load Test with k6
const k6LoadTest = `
// load-test.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 20 },
    { duration: '1m', target: 50 },
    { duration: '2m', target: 100 },
    { duration: '1m', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const res = http.get('http://localhost:3000/api/users');
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
  sleep(1);
}
`;

// ============================================
// 5. CHAOS TESTING
// ============================================

/**
 * CHAOS TESTING:
 * 
 * Test system resilience.
 * Simulate failures.
 * Validate recovery.
 */

// Chaos Test Example
const chaosTestExample = `
// chaos-test.sh
#!/bin/bash

echo "Starting chaos tests..."

# Kill random container
echo "Killing random container..."
CONTAINER=$(docker ps -q | shuf -n 1)
docker kill $CONTAINER
sleep 10

# Check if service recovered
if curl -f http://localhost:3000/health > /dev/null 2>&1; then
  echo "✓ Service recovered from container failure"
else
  echo "✗ Service failed to recover"
  exit 1
fi

# Simulate network partition
echo "Simulating network partition..."
docker network disconnect bridge $CONTAINER
sleep 10
docker network connect bridge $CONTAINER

# Check recovery
if curl -f http://localhost:3000/health > /dev/null 2>&1; then
  echo "✓ Service recovered from network partition"
else
  echo "✗ Service failed to recover"
  exit 1
fi

echo "Chaos tests completed!"
`;

// ============================================
// 6. TEST AUTOMATION IN CI/CD
// ============================================

/**
 * TEST AUTOMATION:
 * 
 * Run tests in CI/CD pipeline.
 * Automated on every commit.
 */

// CI/CD Test Pipeline
const cicdTestPipeline = `
# .github/workflows/test.yml
name: Test Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run test:unit
  
  integration-tests:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:14
        env:
          POSTGRES_PASSWORD: postgres
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run test:integration
  
  smoke-tests:
    runs-on: ubuntu-latest
    needs: [unit-tests, integration-tests]
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npm start &
      - run: sleep 10
      - run: npm run test:smoke
  
  load-tests:
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run test:load
`;

// ============================================
// SUMMARY
// ============================================

/**
 * TESTING IN DEVOPS SUMMARY:
 * 
 * 1. Unit Testing: Test individual components
 * 2. Integration Testing: Test component interactions
 * 3. Smoke Testing: Basic functionality after deployment
 * 4. Load Testing: Test under expected load
 * 5. Chaos Testing: Test system resilience
 * 6. Automation: Run tests in CI/CD pipeline
 */