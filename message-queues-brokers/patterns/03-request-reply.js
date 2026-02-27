/**
 * ============================================
 * REQUEST-REPLY PATTERN
 * ============================================
 * 
 * This file covers:
 * - What is Request-Reply
 * - How it works
 * - Use cases
 * - Examples
 */

// ============================================
// 1. WHAT IS REQUEST-REPLY?
// ============================================

/**
 * REQUEST-REPLY: Synchronous-like communication over async messaging
 * 
 * Characteristics:
 * - Client sends request
 * - Server processes and replies
 * - Correlation ID matches request/reply
 * - Timeout handling
 * - Similar to RPC but async
 * 
 * Use Cases:
 * - RPC over messaging
 * - Service calls
 * - Query operations
 */

// ============================================
// 2. BASIC IMPLEMENTATION
// ============================================

class RequestReplyBroker {
  constructor() {
    this.requestQueue = new Map(); // correlationId -> { resolve, reject, timeout }
    this.replyQueue = new Map(); // correlationId -> reply
  }

  // Client sends request
  async sendRequest(queue, request, timeout = 5000) {
    const correlationId = Date.now().toString();
    
    return new Promise((resolve, reject) => {
      // Store request handler
      this.requestQueue.set(correlationId, {
        resolve,
        reject,
        timeout: setTimeout(() => {
          this.requestQueue.delete(correlationId);
          reject(new Error('Request timeout'));
        }, timeout)
      });

      // Send request with correlation ID
      this.publish(queue, {
        correlationId,
        request
      });
    });
  }

  // Server processes request and sends reply
  processRequest(queue, handler) {
    this.subscribe(queue, async (message) => {
      const { correlationId, request } = message;
      
      try {
        const reply = await handler(request);
        this.sendReply(correlationId, reply);
      } catch (error) {
        this.sendReply(correlationId, { error: error.message });
      }
    });
  }

  // Send reply
  sendReply(correlationId, reply) {
    const requestHandler = this.requestQueue.get(correlationId);
    if (requestHandler) {
      clearTimeout(requestHandler.timeout);
      requestHandler.resolve(reply);
      this.requestQueue.delete(correlationId);
    }
  }

  publish(queue, message) {
    // Simulate publishing
    console.log(`Publishing to ${queue}:`, message);
  }

  subscribe(queue, callback) {
    // Simulate subscription
    console.log(`Subscribed to ${queue}`);
  }
}

// ============================================
// 3. EXAMPLE: USER SERVICE
// ============================================

class UserService {
  constructor(broker) {
    this.broker = broker;
    this.users = new Map();
    this.setupHandlers();
  }

  setupHandlers() {
    // Handle get user request
    this.broker.processRequest('user.get', async (request) => {
      const user = this.users.get(request.userId);
      if (!user) {
        throw new Error('User not found');
      }
      return user;
    });

    // Handle create user request
    this.broker.processRequest('user.create', async (request) => {
      const user = {
        id: Date.now(),
        name: request.name,
        email: request.email
      };
      this.users.set(user.id, user);
      return user;
    });
  }
}

// Client
class UserClient {
  constructor(broker) {
    this.broker = broker;
  }

  async getUser(userId) {
    return await this.broker.sendRequest('user.get', { userId });
  }

  async createUser(name, email) {
    return await this.broker.sendRequest('user.create', { name, email });
  }
}

// Usage
const broker = new RequestReplyBroker();
const userService = new UserService(broker);
const client = new UserClient(broker);

// Client makes request
client.createUser('John Doe', 'john@example.com')
  .then(user => console.log('Created:', user))
  .catch(err => console.error('Error:', err));

// ============================================
// 4. EXAMPLE: CALCULATION SERVICE
// ============================================

class CalculationService {
  constructor(broker) {
    this.broker = broker;
    this.setupHandlers();
  }

  setupHandlers() {
    this.broker.processRequest('calculate.add', async (request) => {
      return { result: request.a + request.b };
    });

    this.broker.processRequest('calculate.multiply', async (request) => {
      return { result: request.a * request.b };
    });

    this.broker.processRequest('calculate.fibonacci', async (request) => {
      const n = request.n;
      if (n <= 1) return { result: n };
      
      let a = 0, b = 1;
      for (let i = 2; i <= n; i++) {
        [a, b] = [b, a + b];
      }
      return { result: b };
    });
  }
}

// Client
class CalculatorClient {
  constructor(broker) {
    this.broker = broker;
  }

  async add(a, b) {
    const reply = await this.broker.sendRequest('calculate.add', { a, b });
    return reply.result;
  }

  async multiply(a, b) {
    const reply = await this.broker.sendRequest('calculate.multiply', { a, b });
    return reply.result;
  }

  async fibonacci(n) {
    const reply = await this.broker.sendRequest('calculate.fibonacci', { n });
    return reply.result;
  }
}

// ============================================
// 5. EXAMPLE: DATABASE QUERY SERVICE
// ============================================

class DatabaseQueryService {
  constructor(broker) {
    this.broker = broker;
    this.data = new Map();
    this.setupHandlers();
  }

  setupHandlers() {
    this.broker.processRequest('db.query', async (request) => {
      const { table, condition } = request;
      
      // Simulate database query
      const results = Array.from(this.data.values())
        .filter(item => {
          if (!condition) return true;
          return Object.entries(condition).every(([key, value]) => 
            item[key] === value
          );
        });
      
      return { results, count: results.length };
    });

    this.broker.processRequest('db.insert', async (request) => {
      const { table, data } = request;
      const id = Date.now();
      const record = { id, ...data };
      this.data.set(id, record);
      return { id, record };
    });
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY POINTS:
 * 
 * 1. Request-Reply: Async RPC pattern
 * 2. Correlation ID: Matches request/reply
 * 3. Timeout: Handle unresponsive services
 * 4. Use cases: Service calls, queries, RPC
 * 5. Benefits: Decoupling, scalability, reliability
 */

export {
  RequestReplyBroker,
  UserService,
  UserClient,
  CalculationService,
  CalculatorClient,
  DatabaseQueryService
};
