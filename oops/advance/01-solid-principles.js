/**
 * ============================================
 * SOLID PRINCIPLES
 * ============================================
 * 
 * 1. Single Responsibility Principle (SRP)
 * 2. Open/Closed Principle (OCP)
 * 3. Liskov Substitution Principle (LSP)
 * 4. Interface Segregation Principle (ISP)
 * 5. Dependency Inversion Principle (DIP)
 * 6. Multiple Examples
 */

// ============================================
// 1. SINGLE RESPONSIBILITY PRINCIPLE (SRP)
// ============================================

/**
 * SRP:
 * 
 * A class should have only one reason to change.
 * One responsibility per class.
 */

// ❌ Bad: Multiple responsibilities
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
  
  // User management
  save() {
    // Save to database
  }
  
  // Email sending
  sendEmail() {
    // Send email
  }
  
  // Validation
  validate() {
    // Validate user data
  }
}

// ✅ Good: Single responsibility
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

class UserRepository {
  save(user) {
    // Save to database
  }
  
  findById(id) {
    // Find user
  }
}

class EmailService {
  sendEmail(user, message) {
    // Send email
  }
}

class UserValidator {
  validate(user) {
    // Validate user data
  }
}

// ============================================
// 2. OPEN/CLOSED PRINCIPLE (OCP)
// ============================================

/**
 * OCP:
 * 
 * Open for extension, closed for modification.
 * Add new features without changing existing code.
 */

// ❌ Bad: Modifying existing code
class AreaCalculator {
  calculateArea(shape) {
    if (shape.type === 'rectangle') {
      return shape.width * shape.height;
    } else if (shape.type === 'circle') {
      return Math.PI * shape.radius * shape.radius;
    }
    // Need to modify this class for new shapes
  }
}

// ✅ Good: Open for extension
class Shape {
  calculateArea() {
    throw new Error("calculateArea must be implemented");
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

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }
  
  calculateArea() {
    return Math.PI * this.radius * this.radius;
  }
}

// Can add new shapes without modifying existing code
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

class AreaCalculator {
  calculateTotalArea(shapes) {
    return shapes.reduce((total, shape) => {
      return total + shape.calculateArea();
    }, 0);
  }
}

// ============================================
// 3. LISKOV SUBSTITUTION PRINCIPLE (LSP)
// ============================================

/**
 * LSP:
 * 
 * Subtypes must be substitutable for their base types.
 * Child classes should not break parent class behavior.
 */

// ❌ Bad: Violates LSP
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
    this.height = width;  // Breaks rectangle behavior
  }
  
  setHeight(height) {
    this.width = height;
    this.height = height;  // Breaks rectangle behavior
  }
}

// ✅ Good: Follows LSP
class Shape {
  getArea() {
    throw new Error("getArea must be implemented");
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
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
  
  getArea() {
    return this.side * this.side;
  }
}

// Both can be used interchangeably
function printArea(shape) {
  console.log(shape.getArea());
}

printArea(new Rectangle(5, 10));  // 50
printArea(new Square(5));  // 25

// ============================================
// 4. INTERFACE SEGREGATION PRINCIPLE (ISP)
// ============================================

/**
 * ISP:
 * 
 * Clients should not depend on interfaces they don't use.
 * Many specific interfaces better than one general interface.
 */

// ❌ Bad: Fat interface
class Worker {
  work() {
    throw new Error("work() must be implemented");
  }
  
  eat() {
    throw new Error("eat() must be implemented");
  }
  
  sleep() {
    throw new Error("sleep() must be implemented");
  }
}

class Robot extends Worker {
  work() {
    return "Robot working";
  }
  
  eat() {
    throw new Error("Robots don't eat");  // Forced to implement
  }
  
  sleep() {
    throw new Error("Robots don't sleep");  // Forced to implement
  }
}

// ✅ Good: Segregated interfaces
class Workable {
  work() {
    throw new Error("work() must be implemented");
  }
}

class Eatable {
  eat() {
    throw new Error("eat() must be implemented");
  }
}

class Sleepable {
  sleep() {
    throw new Error("sleep() must be implemented");
  }
}

class Human extends Workable, Eatable, Sleepable {
  work() {
    return "Human working";
  }
  
  eat() {
    return "Human eating";
  }
  
  sleep() {
    return "Human sleeping";
  }
}

class Robot extends Workable {
  work() {
    return "Robot working";
  }
  // No need to implement eat() or sleep()
}

// ============================================
// 5. DEPENDENCY INVERSION PRINCIPLE (DIP)
// ============================================

/**
 * DIP:
 * 
 * Depend on abstractions, not concretions.
 * High-level modules should not depend on low-level modules.
 */

// ❌ Bad: Depends on concrete class
class MySQLDatabase {
  save(data) {
    return `Saving to MySQL: ${data}`;
  }
}

class UserService {
  constructor() {
    this.database = new MySQLDatabase();  // Tight coupling
  }
  
  saveUser(user) {
    return this.database.save(user);
  }
}

// ✅ Good: Depends on abstraction
class Database {
  save(data) {
    throw new Error("save() must be implemented");
  }
}

class MySQLDatabase extends Database {
  save(data) {
    return `Saving to MySQL: ${data}`;
  }
}

class PostgreSQLDatabase extends Database {
  save(data) {
    return `Saving to PostgreSQL: ${data}`;
  }
}

class UserService {
  constructor(database) {  // Dependency injection
    this.database = database;
  }
  
  saveUser(user) {
    return this.database.save(user);
  }
}

// Usage
const mysql = new MySQLDatabase();
const postgres = new PostgreSQLDatabase();

const userService1 = new UserService(mysql);
const userService2 = new UserService(postgres);

// ============================================
// SUMMARY
// ============================================

/**
 * SOLID PRINCIPLES SUMMARY:
 * 
 * S - Single Responsibility: One reason to change
 * O - Open/Closed: Open for extension, closed for modification
 * L - Liskov Substitution: Subtypes substitutable for base types
 * I - Interface Segregation: Many specific interfaces
 * D - Dependency Inversion: Depend on abstractions
 */