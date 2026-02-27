/**
 * ============================================
 * CREATIONAL DESIGN PATTERNS - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Singleton Pattern
 * - Factory Pattern
 * - Abstract Factory Pattern
 * - Builder Pattern
 * - Prototype Pattern
 * 
 * SDE-1 Focus: Singleton and Factory (most important)
 */

// ============================================
// 1. SINGLETON PATTERN
// ============================================

/**
 * SINGLETON: Ensures only one instance of a class exists
 * 
 * Use Cases:
 * - Logger
 * - Database connection
 * - Configuration manager
 * - Cache manager
 * 
 * Characteristics:
 * - Private constructor
 * - Static instance method
 * - Thread safety (in multi-threaded languages)
 */

// Basic Singleton (JavaScript)
class Logger {
  static instance = null;

  constructor() {
    if (Logger.instance) {
      return Logger.instance;
    }
    this.logs = [];
    Logger.instance = this;
    return this;
  }

  log(message) {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${message}`;
    this.logs.push(logEntry);
    console.log(logEntry);
  }

  getLogs() {
    return this.logs;
  }

  clearLogs() {
    this.logs = [];
  }
}

// Usage
const logger1 = new Logger();
const logger2 = new Logger();
console.log(logger1 === logger2); // true - same instance

logger1.log('First log');
logger2.log('Second log'); // Uses same instance

// Improved Singleton (Lazy Initialization)
class DatabaseConnection {
  static instance = null;

  constructor() {
    if (DatabaseConnection.instance) {
      return DatabaseConnection.instance;
    }

    // Simulate connection setup
    this.connected = false;
    this.connectionString = '';
    DatabaseConnection.instance = this;
  }

  connect(connectionString) {
    if (this.connected) {
      console.log('Already connected');
      return;
    }

    this.connectionString = connectionString;
    this.connected = true;
    console.log(`Connected to: ${connectionString}`);
  }

  disconnect() {
    this.connected = false;
    console.log('Disconnected');
  }

  query(sql) {
    if (!this.connected) {
      throw new Error('Not connected to database');
    }
    console.log(`Executing: ${sql}`);
    return [];
  }

  static getInstance() {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }
}

// Usage
const db1 = DatabaseConnection.getInstance();
const db2 = DatabaseConnection.getInstance();
console.log(db1 === db2); // true

db1.connect('mysql://localhost:3306/mydb');
db2.query('SELECT * FROM users'); // Works - same instance

// Configuration Manager Singleton
class ConfigManager {
  static instance = null;

  constructor() {
    if (ConfigManager.instance) {
      return ConfigManager.instance;
    }

    this.config = {};
    ConfigManager.instance = this;
  }

  set(key, value) {
    this.config[key] = value;
  }

  get(key) {
    return this.config[key];
  }

  getAll() {
    return { ...this.config };
  }
}

// ============================================
// 2. FACTORY PATTERN
// ============================================

/**
 * FACTORY: Creates objects without exposing creation logic
 * 
 * Use Cases:
 * - Payment methods
 * - Notification services
 * - Document types
 * - Vehicle types
 * 
 * Benefits:
 * - Centralized object creation
 * - Easy to extend
 * - Loose coupling
 */

// Simple Factory
class PaymentMethod {
  processPayment(amount) {
    throw new Error('Method must be implemented');
  }
}

class CreditCardPayment extends PaymentMethod {
  processPayment(amount) {
    console.log(`Processing $${amount} via Credit Card`);
    return { success: true, method: 'CreditCard' };
  }
}

class PayPalPayment extends PaymentMethod {
  processPayment(amount) {
    console.log(`Processing $${amount} via PayPal`);
    return { success: true, method: 'PayPal' };
  }
}

class CryptoPayment extends PaymentMethod {
  processPayment(amount) {
    console.log(`Processing $${amount} via Crypto`);
    return { success: true, method: 'Crypto' };
  }
}

class PaymentFactory {
  static createPaymentMethod(type, ...args) {
    switch (type.toLowerCase()) {
      case 'creditcard':
        return new CreditCardPayment(...args);
      case 'paypal':
        return new PayPalPayment(...args);
      case 'crypto':
        return new CryptoPayment(...args);
      default:
        throw new Error(`Unknown payment method: ${type}`);
    }
  }
}

// Usage
const creditCard = PaymentFactory.createPaymentMethod('creditcard');
const paypal = PaymentFactory.createPaymentMethod('paypal');
const crypto = PaymentFactory.createPaymentMethod('crypto');

creditCard.processPayment(100);
paypal.processPayment(200);
crypto.processPayment(300);

// Notification Factory
class Notification {
  send(message) {
    throw new Error('Method must be implemented');
  }
}

class EmailNotification extends Notification {
  constructor(email) {
    super();
    this.email = email;
  }

  send(message) {
    console.log(`Sending email to ${this.email}: ${message}`);
  }
}

class SMSNotification extends Notification {
  constructor(phone) {
    super();
    this.phone = phone;
  }

  send(message) {
    console.log(`Sending SMS to ${this.phone}: ${message}`);
  }
}

class PushNotification extends Notification {
  constructor(deviceId) {
    super();
    this.deviceId = deviceId;
  }

  send(message) {
    console.log(`Sending push to device ${this.deviceId}: ${message}`);
  }
}

class NotificationFactory {
  static create(type, recipient) {
    switch (type.toLowerCase()) {
      case 'email':
        return new EmailNotification(recipient);
      case 'sms':
        return new SMSNotification(recipient);
      case 'push':
        return new PushNotification(recipient);
      default:
        throw new Error(`Unknown notification type: ${type}`);
    }
  }
}

// Usage
const email = NotificationFactory.create('email', 'user@example.com');
const sms = NotificationFactory.create('sms', '+1234567890');
const push = NotificationFactory.create('push', 'device123');

email.send('Welcome!');
sms.send('Your code is 1234');
push.send('New message');

// ============================================
// 3. ABSTRACT FACTORY PATTERN
// ============================================

/**
 * ABSTRACT FACTORY: Creates families of related objects
 * 
 * Difference from Factory:
 * - Factory: Creates one type of object
 * - Abstract Factory: Creates families of related objects
 * 
 * Use Cases:
 * - UI components (Windows/Mac themes)
 * - Database drivers
 * - Cross-platform implementations
 */

// Abstract Factory Example: UI Components
class Button {
  render() {
    throw new Error('Method must be implemented');
  }
}

class TextBox {
  render() {
    throw new Error('Method must be implemented');
  }
}

// Windows family
class WindowsButton extends Button {
  render() {
    console.log('Rendering Windows-style button');
  }
}

class WindowsTextBox extends TextBox {
  render() {
    console.log('Rendering Windows-style textbox');
  }
}

// Mac family
class MacButton extends Button {
  render() {
    console.log('Rendering Mac-style button');
  }
}

class MacTextBox extends TextBox {
  render() {
    console.log('Rendering Mac-style textbox');
  }
}

// Abstract Factory
class UIFactory {
  createButton() {
    throw new Error('Method must be implemented');
  }

  createTextBox() {
    throw new Error('Method must be implemented');
  }
}

// Concrete Factories
class WindowsUIFactory extends UIFactory {
  createButton() {
    return new WindowsButton();
  }

  createTextBox() {
    return new WindowsTextBox();
  }
}

class MacUIFactory extends UIFactory {
  createButton() {
    return new MacButton();
  }

  createTextBox() {
    return new MacTextBox();
  }
}

// Factory Provider
class UIFactoryProvider {
  static getFactory(os) {
    switch (os.toLowerCase()) {
      case 'windows':
        return new WindowsUIFactory();
      case 'mac':
        return new MacUIFactory();
      default:
        throw new Error(`Unsupported OS: ${os}`);
    }
  }
}

// Usage
const windowsFactory = UIFactoryProvider.getFactory('windows');
const macFactory = UIFactoryProvider.getFactory('mac');

const winButton = windowsFactory.createButton();
const winTextBox = windowsFactory.createTextBox();

const macButton = macFactory.createButton();
const macTextBox = macFactory.createTextBox();

// ============================================
// 4. BUILDER PATTERN
// ============================================

/**
 * BUILDER: Constructs complex objects step by step
 * 
 * Use Cases:
 * - Complex object construction
 * - Optional parameters
 * - Fluent interface
 * - Immutable objects
 */

class Pizza {
  constructor() {
    this.size = null;
    this.crust = null;
    this.toppings = [];
    this.sauce = null;
    this.cheese = null;
  }

  toString() {
    return `Pizza: ${this.size} ${this.crust} with ${this.toppings.join(', ')}`;
  }
}

class PizzaBuilder {
  constructor() {
    this.pizza = new Pizza();
  }

  setSize(size) {
    this.pizza.size = size;
    return this;
  }

  setCrust(crust) {
    this.pizza.crust = crust;
    return this;
  }

  addTopping(topping) {
    this.pizza.toppings.push(topping);
    return this;
  }

  setSauce(sauce) {
    this.pizza.sauce = sauce;
    return this;
  }

  setCheese(cheese) {
    this.pizza.cheese = cheese;
    return this;
  }

  build() {
    return this.pizza;
  }
}

// Usage
const pizza = new PizzaBuilder()
  .setSize('Large')
  .setCrust('Thin')
  .addTopping('Pepperoni')
  .addTopping('Mushrooms')
  .addTopping('Olives')
  .setSauce('Tomato')
  .setCheese('Mozzarella')
  .build();

console.log(pizza.toString());

// ============================================
// 5. PROTOTYPE PATTERN
// ============================================

/**
 * PROTOTYPE: Create objects by cloning existing instances
 * 
 * Use Cases:
 * - Expensive object creation
 * - Default configurations
 * - Cloning complex objects
 */

class Document {
  constructor(title, content, author) {
    this.title = title;
    this.content = content;
    this.author = author;
    this.createdAt = new Date();
  }

  clone() {
    const cloned = Object.create(Object.getPrototypeOf(this));
    Object.assign(cloned, this);
    cloned.createdAt = new Date(); // New timestamp
    return cloned;
  }

  toString() {
    return `${this.title} by ${this.author} - ${this.content}`;
  }
}

// Usage
const original = new Document('Report', 'Content here', 'John');
const copy = original.clone();

console.log(original.toString());
console.log(copy.toString());
console.log(original !== copy); // Different objects

// ============================================
// SUMMARY
// ============================================

/**
 * CREATIONAL PATTERNS SUMMARY:
 * 
 * Singleton:
 * - One instance only
 * - Logger, DB connection, Config
 * - Lazy/eager initialization
 * 
 * Factory:
 * - Object creation without exposing logic
 * - Payment methods, Notifications
 * - Easy to extend
 * 
 * Abstract Factory:
 * - Families of related objects
 * - UI components, Database drivers
 * - Platform-specific implementations
 * 
 * Builder:
 * - Complex object construction
 * - Fluent interface
 * - Optional parameters
 * 
 * Prototype:
 * - Clone existing objects
 * - Expensive creation
 * - Default configurations
 * 
 * SDE-1 FOCUS:
 * - Master Singleton and Factory
 * - Understand when to use each
 * - Know thread safety basics
 * - Practice with examples
 */

export {
  Logger,
  DatabaseConnection,
  ConfigManager,
  PaymentMethod,
  CreditCardPayment,
  PayPalPayment,
  CryptoPayment,
  PaymentFactory,
  Notification,
  EmailNotification,
  SMSNotification,
  PushNotification,
  NotificationFactory,
  UIFactory,
  WindowsUIFactory,
  MacUIFactory,
  UIFactoryProvider,
  Pizza,
  PizzaBuilder,
  Document
};
