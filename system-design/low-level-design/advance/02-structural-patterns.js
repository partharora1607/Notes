/**
 * ============================================
 * STRUCTURAL DESIGN PATTERNS - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Adapter Pattern
 * - Decorator Pattern
 * - Facade Pattern
 * - Proxy Pattern
 * 
 * SDE-1 Focus: Adapter and Decorator (most important)
 */

// ============================================
// 1. ADAPTER PATTERN
// ============================================

/**
 * ADAPTER: Makes incompatible interfaces work together
 * 
 * Use Cases:
 * - Integrating third-party libraries
 * - Legacy code integration
 * - API wrappers
 * - Format conversion
 * 
 * Also known as: Wrapper
 */

// Example: Old API → New API Adapter
// Old API (legacy)
class OldPaymentService {
  makePayment(amount, cardNumber, expiryDate) {
    console.log(`Old API: Processing $${amount} with card ${cardNumber}`);
    return { success: true, oldTransactionId: 'OLD123' };
  }
}

// New API (modern)
class NewPaymentService {
  processPayment(payment) {
    console.log(`New API: Processing payment`);
    return { success: true, transactionId: 'NEW456' };
  }
}

// Adapter: Makes old API compatible with new interface
class PaymentAdapter {
  constructor(oldService) {
    this.oldService = oldService;
  }

  processPayment(payment) {
    // Adapt old interface to new interface
    const result = this.oldService.makePayment(
      payment.amount,
      payment.cardNumber,
      payment.expiryDate
    );

    // Adapt response format
    return {
      success: result.success,
      transactionId: result.oldTransactionId
    };
  }
}

// Usage
const oldService = new OldPaymentService();
const adapter = new PaymentAdapter(oldService);

const payment = {
  amount: 100,
  cardNumber: '1234-5678-9012-3456',
  expiryDate: '12/25'
};

// Now old service can be used with new interface
adapter.processPayment(payment);

// Example: Media Player Adapter
class MediaPlayer {
  play(audioType, fileName) {
    throw new Error('Method must be implemented');
  }
}

class MP3Player extends MediaPlayer {
  play(audioType, fileName) {
    if (audioType === 'mp3') {
      console.log(`Playing MP3: ${fileName}`);
    } else {
      throw new Error(`Unsupported format: ${audioType}`);
    }
  }
}

// Advanced players (incompatible interface)
class VLCPlayer {
  playVLC(fileName) {
    console.log(`Playing VLC: ${fileName}`);
  }
}

class MP4Player {
  playMP4(fileName) {
    console.log(`Playing MP4: ${fileName}`);
  }
}

// Adapters
class VLCAdapter extends MediaPlayer {
  constructor(vlcPlayer) {
    super();
    this.vlcPlayer = vlcPlayer;
  }

  play(audioType, fileName) {
    if (audioType === 'vlc') {
      this.vlcPlayer.playVLC(fileName);
    } else {
      throw new Error(`Unsupported format: ${audioType}`);
    }
  }
}

class MP4Adapter extends MediaPlayer {
  constructor(mp4Player) {
    super();
    this.mp4Player = mp4Player;
  }

  play(audioType, fileName) {
    if (audioType === 'mp4') {
      this.mp4Player.playMP4(fileName);
    } else {
      throw new Error(`Unsupported format: ${audioType}`);
    }
  }
}

// Usage
const mp3Player = new MP3Player();
const vlcPlayer = new VLCPlayer();
const mp4Player = new MP4Player();

const vlcAdapter = new VLCAdapter(vlcPlayer);
const mp4Adapter = new MP4Adapter(mp4Player);

mp3Player.play('mp3', 'song.mp3');
vlcAdapter.play('vlc', 'movie.vlc');
mp4Adapter.play('mp4', 'video.mp4');

// ============================================
// 2. DECORATOR PATTERN
// ============================================

/**
 * DECORATOR: Add behavior to objects dynamically
 * 
 * Use Cases:
 * - Pizza toppings
 * - Middleware in Express
 * - Feature additions
 * - Wrapper functionality
 * 
 * Benefits:
 * - Add functionality without modifying class
 * - Compose behaviors
 * - Follows Open/Closed Principle
 */

// Example: Pizza Toppings
class Pizza {
  getDescription() {
    return 'Plain Pizza';
  }

  getCost() {
    return 10;
  }
}

// Base Decorator
class PizzaDecorator {
  constructor(pizza) {
    this.pizza = pizza;
  }

  getDescription() {
    return this.pizza.getDescription();
  }

  getCost() {
    return this.pizza.getCost();
  }
}

// Concrete Decorators
class Cheese extends PizzaDecorator {
  getDescription() {
    return this.pizza.getDescription() + ', Cheese';
  }

  getCost() {
    return this.pizza.getCost() + 2;
  }
}

class Pepperoni extends PizzaDecorator {
  getDescription() {
    return this.pizza.getDescription() + ', Pepperoni';
  }

  getCost() {
    return this.pizza.getCost() + 3;
  }
}

class Mushrooms extends PizzaDecorator {
  getDescription() {
    return this.pizza.getDescription() + ', Mushrooms';
  }

  getCost() {
    return this.pizza.getCost() + 1.5;
  }
}

// Usage
let pizza = new Pizza();
pizza = new Cheese(pizza);
pizza = new Pepperoni(pizza);
pizza = new Mushrooms(pizza);

console.log(pizza.getDescription()); // Plain Pizza, Cheese, Pepperoni, Mushrooms
console.log(pizza.getCost()); // 16.5

// Example: Express Middleware (Conceptual)
class Request {
  constructor() {
    this.body = {};
    this.headers = {};
  }
}

class Response {
  constructor() {
    this.statusCode = 200;
    this.data = null;
  }

  send(data) {
    this.data = data;
    console.log(`Response: ${JSON.stringify(data)}`);
  }
}

// Middleware Decorators
class Middleware {
  execute(req, res, next) {
    throw new Error('Method must be implemented');
  }
}

class LoggingMiddleware extends Middleware {
  execute(req, res, next) {
    console.log(`[LOG] ${new Date().toISOString()} - Request received`);
    next();
  }
}

class AuthMiddleware extends Middleware {
  execute(req, res, next) {
    if (req.headers.authorization) {
      console.log('[AUTH] User authenticated');
      next();
    } else {
      res.statusCode = 401;
      res.send({ error: 'Unauthorized' });
    }
  }
}

class ValidationMiddleware extends Middleware {
  execute(req, res, next) {
    if (req.body && Object.keys(req.body).length > 0) {
      console.log('[VALIDATION] Request validated');
      next();
    } else {
      res.statusCode = 400;
      res.send({ error: 'Invalid request' });
    }
  }
}

// Middleware Chain (Decorator pattern)
class MiddlewareChain {
  constructor() {
    this.middlewares = [];
  }

  add(middleware) {
    this.middlewares.push(middleware);
    return this;
  }

  execute(req, res) {
    let index = 0;

    const next = () => {
      if (index < this.middlewares.length) {
        const middleware = this.middlewares[index++];
        middleware.execute(req, res, next);
      }
    };

    next();
  }
}

// Usage
const chain = new MiddlewareChain()
  .add(new LoggingMiddleware())
  .add(new AuthMiddleware())
  .add(new ValidationMiddleware());

const req = new Request();
req.headers.authorization = 'Bearer token123';
req.body = { name: 'John' };
const res = new Response();

chain.execute(req, res);

// ============================================
// 3. FACADE PATTERN
// ============================================

/**
 * FACADE: Provides simplified interface to complex subsystem
 * 
 * Use Cases:
 * - Simplify complex APIs
 * - Hide implementation details
 * - Provide unified interface
 * - Reduce coupling
 */

// Complex Subsystem
class CPU {
  start() {
    console.log('CPU starting...');
  }

  execute() {
    console.log('CPU executing...');
  }

  shutdown() {
    console.log('CPU shutting down...');
  }
}

class Memory {
  load() {
    console.log('Memory loading...');
  }

  clear() {
    console.log('Memory clearing...');
  }
}

class HardDrive {
  read() {
    console.log('Hard drive reading...');
  }

  write() {
    console.log('Hard drive writing...');
  }
}

// Facade: Simplifies complex subsystem
class ComputerFacade {
  constructor() {
    this.cpu = new CPU();
    this.memory = new Memory();
    this.hardDrive = new HardDrive();
  }

  start() {
    console.log('Starting computer...');
    this.cpu.start();
    this.memory.load();
    this.hardDrive.read();
    this.cpu.execute();
    console.log('Computer started!');
  }

  shutdown() {
    console.log('Shutting down computer...');
    this.cpu.shutdown();
    this.memory.clear();
    this.hardDrive.write();
    console.log('Computer shut down!');
  }
}

// Usage - Simple interface to complex system
const computer = new ComputerFacade();
computer.start();
computer.shutdown();

// ============================================
// 4. PROXY PATTERN
// ============================================

/**
 * PROXY: Provides placeholder for another object
 * 
 * Use Cases:
 * - Lazy loading
 * - Access control
 * - Caching
 * - Remote proxies
 */

// Example: Image Proxy (Lazy Loading)
class Image {
  constructor(filename) {
    this.filename = filename;
    this.loadFromDisk();
  }

  loadFromDisk() {
    console.log(`Loading ${this.filename} from disk...`);
  }

  display() {
    console.log(`Displaying ${this.filename}`);
  }
}

class ImageProxy {
  constructor(filename) {
    this.filename = filename;
    this.image = null; // Lazy loading
  }

  display() {
    if (!this.image) {
      this.image = new Image(this.filename);
    }
    this.image.display();
  }
}

// Usage
const proxy = new ImageProxy('large-image.jpg');
// Image not loaded yet

proxy.display(); // Now image is loaded

// Example: Access Control Proxy
class Database {
  query(sql) {
    console.log(`Executing: ${sql}`);
    return [];
  }
}

class DatabaseProxy {
  constructor(database, user) {
    this.database = database;
    this.user = user;
  }

  query(sql) {
    if (!this.hasPermission()) {
      throw new Error('Access denied');
    }

    // Log access
    console.log(`User ${this.user} executing: ${sql}`);
    return this.database.query(sql);
  }

  hasPermission() {
    // Simple permission check
    return this.user === 'admin' || this.user === 'user';
  }
}

// Usage
const db = new Database();
const adminProxy = new DatabaseProxy(db, 'admin');
adminProxy.query('SELECT * FROM users'); // Allowed

const guestProxy = new DatabaseProxy(db, 'guest');
// guestProxy.query('SELECT * FROM users'); // Error: Access denied

// ============================================
// SUMMARY
// ============================================

/**
 * STRUCTURAL PATTERNS SUMMARY:
 * 
 * Adapter:
 * - Makes incompatible interfaces work
 * - Wraps old API for new interface
 * - Third-party integration
 * 
 * Decorator:
 * - Adds behavior dynamically
 * - Composes functionality
 * - Pizza toppings, middleware
 * 
 * Facade:
 * - Simplifies complex subsystem
 * - Unified interface
 * - Hides complexity
 * 
 * Proxy:
 * - Placeholder for object
 * - Lazy loading, access control
 * - Caching, remote access
 * 
 * SDE-1 FOCUS:
 * - Master Adapter and Decorator
 * - Understand when to use each
 * - Know real-world examples
 * - Practice implementation
 */

export {
  OldPaymentService,
  NewPaymentService,
  PaymentAdapter,
  MediaPlayer,
  MP3Player,
  VLCPlayer,
  MP4Player,
  VLCAdapter,
  MP4Adapter,
  Pizza,
  PizzaDecorator,
  Cheese,
  Pepperoni,
  Mushrooms,
  Middleware,
  LoggingMiddleware,
  AuthMiddleware,
  ValidationMiddleware,
  MiddlewareChain,
  ComputerFacade,
  Image,
  ImageProxy,
  Database,
  DatabaseProxy
};
