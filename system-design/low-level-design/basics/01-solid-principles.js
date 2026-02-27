/**
 * ============================================
 * SOLID PRINCIPLES - DEEP DIVE
 * ============================================
 * 
 * SOLID is an acronym for five object-oriented design principles:
 * S - Single Responsibility Principle
 * O - Open/Closed Principle
 * L - Liskov Substitution Principle
 * I - Interface Segregation Principle
 * D - Dependency Inversion Principle
 * 
 * For SDE-1: Focus on SRP, OCP, and DIP with examples
 */

// ============================================
// 1. SINGLE RESPONSIBILITY PRINCIPLE (SRP)
// ============================================

/**
 * SRP: A class should have only one reason to change
 * 
 * Meaning: Each class should have only one job or responsibility
 * 
 * Benefits:
 * - Easier to understand
 * - Easier to test
 * - Easier to maintain
 * - Less coupling
 */

// ❌ BAD: Violates SRP
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  // Responsibility 1: User data management
  getName() {
    return this.name;
  }

  getEmail() {
    return this.email;
  }

  // Responsibility 2: Database operations (WRONG!)
  saveToDatabase() {
    // Database logic here
    console.log(`Saving ${this.name} to database`);
  }

  // Responsibility 3: Email sending (WRONG!)
  sendEmail(subject, body) {
    // Email logic here
    console.log(`Sending email to ${this.email}`);
  }

  // Responsibility 4: Validation (WRONG!)
  validateEmail() {
    return this.email.includes('@');
  }
}

// ✅ GOOD: Follows SRP
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  getName() {
    return this.name;
  }

  getEmail() {
    return this.email;
  }
}

// Separate class for database operations
class UserRepository {
  save(user) {
    console.log(`Saving ${user.getName()} to database`);
    // Database logic
  }

  findById(id) {
    // Find user logic
  }

  delete(id) {
    // Delete user logic
  }
}

// Separate class for email operations
class EmailService {
  sendEmail(user, subject, body) {
    console.log(`Sending email to ${user.getEmail()}`);
    // Email logic
  }
}

// Separate class for validation
class UserValidator {
  validateEmail(email) {
    return email.includes('@');
  }

  validateName(name) {
    return name.length > 0;
  }
}

// Usage
const user = new User('John Doe', 'john@example.com');
const userRepo = new UserRepository();
const emailService = new EmailService();
const validator = new UserValidator();

if (validator.validateEmail(user.getEmail())) {
  userRepo.save(user);
  emailService.sendEmail(user, 'Welcome', 'Welcome to our platform!');
}

// ============================================
// 2. OPEN/CLOSED PRINCIPLE (OCP)
// ============================================

/**
 * OCP: Software entities should be open for extension but closed for modification
 * 
 * Meaning: You should be able to add new functionality without changing existing code
 * 
 * Benefits:
 * - Prevents breaking existing code
 * - Encourages code reuse
 * - Makes code more maintainable
 */

// ❌ BAD: Violates OCP (must modify existing code)
class AreaCalculator {
  calculateArea(shape) {
    if (shape.type === 'circle') {
      return Math.PI * shape.radius * shape.radius;
    } else if (shape.type === 'rectangle') {
      return shape.width * shape.height;
    } else if (shape.type === 'triangle') {
      // Must modify this class to add new shape!
      return 0.5 * shape.base * shape.height;
    }
  }
}

// ✅ GOOD: Follows OCP (extend without modifying)
// Base interface/abstract class
class Shape {
  calculateArea() {
    throw new Error('Method must be implemented');
  }
}

// Concrete implementations
class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  calculateArea() {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  calculateArea() {
    return this.width * this.height;
  }
}

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.base = base;
    this.height = height;
  }

  calculateArea() {
    return 0.5 * this.base * this.height;
  }
}

// AreaCalculator doesn't need to change when adding new shapes!
class AreaCalculator {
  calculateTotalArea(shapes) {
    return shapes.reduce((total, shape) => {
      return total + shape.calculateArea();
    }, 0);
  }
}

// Usage
const shapes = [
  new Circle(5),
  new Rectangle(4, 6),
  new Triangle(3, 4)
];

const calculator = new AreaCalculator();
console.log(calculator.calculateTotalArea(shapes));

// Adding new shape doesn't require changing AreaCalculator
class Square extends Shape {
  constructor(side) {
    super();
    this.side = side;
  }

  calculateArea() {
    return this.side * this.side;
  }
}

// ============================================
// 3. LISKOV SUBSTITUTION PRINCIPLE (LSP)
// ============================================

/**
 * LSP: Objects of a superclass should be replaceable with objects of its subclasses
 * 
 * Meaning: Subclasses should be able to replace their base classes without breaking functionality
 * 
 * Benefits:
 * - Ensures proper inheritance
 * - Prevents unexpected behavior
 * - Maintains contract
 */

// ❌ BAD: Violates LSP
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  setWidth(width) {
    this.width = width;
  }

  setHeight(height) {
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }
}

class Square extends Rectangle {
  constructor(side) {
    super(side, side);
  }

  setWidth(width) {
    this.width = width;
    this.height = width; // Problem: Square changes both!
  }

  setHeight(height) {
    this.height = height;
    this.width = height; // Problem: Square changes both!
  }
}

// This breaks LSP - Square cannot replace Rectangle
function testRectangle(rectangle) {
  rectangle.setWidth(5);
  rectangle.setHeight(4);
  // Expects 20, but Square would return 16!
  console.log(rectangle.getArea()); // Should be 20
}

// ✅ GOOD: Follows LSP
class Shape {
  getArea() {
    throw new Error('Method must be implemented');
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  setWidth(width) {
    this.width = width;
  }

  setHeight(height) {
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }
}

class Square extends Shape {
  constructor(side) {
    super();
    this.side = side;
  }

  setSide(side) {
    this.side = side;
  }

  getArea() {
    return this.side * this.side;
  }
}

// Now both can be used interchangeably as Shapes
function calculateTotalArea(shapes) {
  return shapes.reduce((total, shape) => {
    return total + shape.getArea(); // Works for both!
  }, 0);
}

// ============================================
// 4. INTERFACE SEGREGATION PRINCIPLE (ISP)
// ============================================

/**
 * ISP: Clients should not be forced to depend on interfaces they don't use
 * 
 * Meaning: Create specific interfaces instead of one general-purpose interface
 * 
 * Benefits:
 * - Reduces coupling
 * - Prevents fat interfaces
 * - More flexible design
 */

// ❌ BAD: Violates ISP (fat interface)
class Worker {
  work() {
    console.log('Working...');
  }

  eat() {
    console.log('Eating...');
  }

  sleep() {
    console.log('Sleeping...');
  }
}

// Robot doesn't need eat() or sleep(), but forced to implement
class Robot extends Worker {
  work() {
    console.log('Robot working...');
  }

  eat() {
    // Robot doesn't eat! Forced to implement
    throw new Error('Robots don\'t eat');
  }

  sleep() {
    // Robot doesn't sleep! Forced to implement
    throw new Error('Robots don\'t sleep');
  }
}

// ✅ GOOD: Follows ISP (segregated interfaces)
class Workable {
  work() {
    throw new Error('Method must be implemented');
  }
}

class Eatable {
  eat() {
    throw new Error('Method must be implemented');
  }
}

class Sleepable {
  sleep() {
    throw new Error('Method must be implemented');
  }
}

// Human implements all interfaces
class Human extends Workable {
  work() {
    console.log('Human working...');
  }
}

// Add eatable and sleepable behaviors
class HumanWorker extends Human {
  eat() {
    console.log('Human eating...');
  }

  sleep() {
    console.log('Human sleeping...');
  }
}

// Robot only implements what it needs
class Robot extends Workable {
  work() {
    console.log('Robot working...');
  }
  // No need to implement eat() or sleep()!
}

// Usage
const human = new HumanWorker();
human.work();
human.eat();
human.sleep();

const robot = new Robot();
robot.work();
// robot.eat(); // Doesn't exist - good!

// ============================================
// 5. DEPENDENCY INVERSION PRINCIPLE (DIP)
// ============================================

/**
 * DIP: High-level modules should not depend on low-level modules. Both should depend on abstractions.
 * 
 * Meaning: Depend on interfaces/abstractions, not concrete implementations
 * 
 * Benefits:
 * - Loose coupling
 * - Easier testing (mock dependencies)
 * - More flexible
 * - Easier to change implementations
 */

// ❌ BAD: Violates DIP (high-level depends on low-level)
class MySQLDatabase {
  connect() {
    console.log('Connecting to MySQL...');
  }

  query(sql) {
    console.log(`Executing: ${sql}`);
    return [];
  }
}

class UserService {
  constructor() {
    // Direct dependency on concrete class
    this.database = new MySQLDatabase();
  }

  getUser(id) {
    this.database.connect();
    return this.database.query(`SELECT * FROM users WHERE id = ${id}`);
  }
}

// Problem: What if we want to use PostgreSQL? Must change UserService!

// ✅ GOOD: Follows DIP (depends on abstraction)
// Abstraction (interface)
class Database {
  connect() {
    throw new Error('Method must be implemented');
  }

  query(sql) {
    throw new Error('Method must be implemented');
  }
}

// Low-level module (concrete implementation)
class MySQLDatabase extends Database {
  connect() {
    console.log('Connecting to MySQL...');
  }

  query(sql) {
    console.log(`MySQL: Executing ${sql}`);
    return [];
  }
}

// Another low-level module
class PostgreSQLDatabase extends Database {
  connect() {
    console.log('Connecting to PostgreSQL...');
  }

  query(sql) {
    console.log(`PostgreSQL: Executing ${sql}`);
    return [];
  }
}

// High-level module depends on abstraction
class UserService {
  constructor(database) {
    // Depends on abstraction, not concrete class
    this.database = database;
  }

  getUser(id) {
    this.database.connect();
    return this.database.query(`SELECT * FROM users WHERE id = ${id}`);
  }
}

// Usage - can easily swap implementations
const mysqlDb = new MySQLDatabase();
const userService1 = new UserService(mysqlDb);
userService1.getUser(1);

const postgresDb = new PostgreSQLDatabase();
const userService2 = new UserService(postgresDb);
userService2.getUser(1);

// Easy to test with mock
class MockDatabase extends Database {
  connect() {
    // Mock implementation
  }

  query(sql) {
    return [{ id: 1, name: 'Test User' }];
  }
}

const mockDb = new MockDatabase();
const testService = new UserService(mockDb);
// Easy to test!

// ============================================
// REAL-WORLD EXAMPLE: PAYMENT SYSTEM
// ============================================

// Applying all SOLID principles

// 1. SRP: Separate concerns
class Payment {
  constructor(amount, currency) {
    this.amount = amount;
    this.currency = currency;
  }

  getAmount() {
    return this.amount;
  }
}

class PaymentProcessor {
  // Single responsibility: Process payments
  process(payment, method) {
    return method.process(payment);
  }
}

// 2. OCP: Open for extension (new payment methods)
class PaymentMethod {
  process(payment) {
    throw new Error('Method must be implemented');
  }
}

class CreditCardPayment extends PaymentMethod {
  process(payment) {
    console.log(`Processing ${payment.getAmount()} via Credit Card`);
    return { success: true, transactionId: 'CC123' };
  }
}

class PayPalPayment extends PaymentMethod {
  process(payment) {
    console.log(`Processing ${payment.getAmount()} via PayPal`);
    return { success: true, transactionId: 'PP456' };
  }
}

// 3. LSP: All payment methods are substitutable
class CryptoPayment extends PaymentMethod {
  process(payment) {
    console.log(`Processing ${payment.getAmount()} via Crypto`);
    return { success: true, transactionId: 'CR789' };
  }
}

// 4. ISP: Segregated interfaces
class Refundable {
  refund(transactionId) {
    throw new Error('Method must be implemented');
  }
}

class CreditCardPaymentWithRefund extends CreditCardPayment {
  refund(transactionId) {
    console.log(`Refunding transaction ${transactionId}`);
    return { success: true };
  }
}

// 5. DIP: Depend on abstractions
class PaymentService {
  constructor(processor, method) {
    this.processor = processor;
    this.method = method;
  }

  makePayment(amount, currency) {
    const payment = new Payment(amount, currency);
    return this.processor.process(payment, this.method);
  }
}

// Usage
const processor = new PaymentProcessor();
const creditCard = new CreditCardPayment();
const service = new PaymentService(processor, creditCard);

service.makePayment(100, 'USD');

// Easy to extend with new payment methods without changing existing code!

// ============================================
// SUMMARY
// ============================================

/**
 * SOLID PRINCIPLES SUMMARY:
 * 
 * S - Single Responsibility: One class, one job
 * O - Open/Closed: Open for extension, closed for modification
 * L - Liskov Substitution: Subclasses must be substitutable
 * I - Interface Segregation: Small, specific interfaces
 * D - Dependency Inversion: Depend on abstractions
 * 
 * BENEFITS:
 * - Maintainable code
 * - Testable code
 * - Flexible design
 * - Reduced coupling
 * - Easier to extend
 * 
 * SDE-1 FOCUS:
 * - Master SRP, OCP, DIP
 * - Understand LSP and ISP
 * - Apply in real examples
 * - Explain with code
 */

export {
  User,
  UserRepository,
  EmailService,
  UserValidator,
  Shape,
  Circle,
  Rectangle,
  Triangle,
  Square,
  AreaCalculator,
  Payment,
  PaymentProcessor,
  PaymentMethod,
  CreditCardPayment,
  PayPalPayment,
  CryptoPayment,
  PaymentService
};
