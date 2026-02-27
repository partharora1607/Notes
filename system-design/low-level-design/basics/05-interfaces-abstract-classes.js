/**
 * ============================================
 * INTERFACES & ABSTRACT CLASSES - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - What are Interfaces
 * - What are Abstract Classes
 * - When to use Interface
 * - When to use Abstract Class
 * - Multiple inheritance via interfaces
 * - JavaScript/TypeScript implementation
 */

// ============================================
// 1. INTERFACES (TypeScript)
// ============================================

/**
 * INTERFACE: Contract that defines what a class must implement
 * 
 * Characteristics:
 * - No implementation (only signatures)
 * - Multiple interfaces can be implemented
 * - Defines "what" not "how"
 * - Enforces contract
 */

// TypeScript Interface Example
/*
interface Flyable {
  fly(): void;
}

interface Swimmable {
  swim(): void;
}

class Duck implements Flyable, Swimmable {
  fly() {
    console.log('Duck is flying');
  }

  swim() {
    console.log('Duck is swimming');
  }
}
*/

// JavaScript: Simulate interfaces with classes
class Flyable {
  fly() {
    throw new Error('Method fly() must be implemented');
  }
}

class Swimmable {
  swim() {
    throw new Error('Method swim() must be implemented');
  }
}

// Duck implements both (multiple inheritance via composition)
class Duck {
  constructor() {
    // Composition to achieve multiple "interfaces"
    this.flyable = new Flyable();
    this.swimmable = new Swimmable();
  }

  fly() {
    console.log('Duck is flying');
  }

  swim() {
    console.log('Duck is swimming');
  }
}

// ============================================
// 2. ABSTRACT CLASSES
// ============================================

/**
 * ABSTRACT CLASS: Class that cannot be instantiated directly
 * 
 * Characteristics:
 * - Can have implementation
 * - Can have abstract methods
 * - Single inheritance
 * - Provides common functionality
 */

// Abstract class in JavaScript (simulated)
class Animal {
  constructor(name) {
    if (this.constructor === Animal) {
      throw new Error('Cannot instantiate abstract class');
    }
    this.name = name;
  }

  // Concrete method (has implementation)
  eat() {
    console.log(`${this.name} is eating`);
  }

  // Abstract method (must be implemented)
  makeSound() {
    throw new Error('Method makeSound() must be implemented');
  }

  // Abstract method
  move() {
    throw new Error('Method move() must be implemented');
  }
}

// Concrete class extends abstract class
class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }

  makeSound() {
    console.log(`${this.name} barks: Woof!`);
  }

  move() {
    console.log(`${this.name} runs on four legs`);
  }
}

class Cat extends Animal {
  constructor(name) {
    super(name);
  }

  makeSound() {
    console.log(`${this.name} meows: Meow!`);
  }

  move() {
    console.log(`${this.name} walks gracefully`);
  }
}

// Usage
const dog = new Dog('Buddy', 'Golden Retriever');
dog.eat();        // Inherited from Animal
dog.makeSound();  // Implemented in Dog
dog.move();       // Implemented in Dog

// const animal = new Animal('Generic'); // Error: Cannot instantiate

// ============================================
// 3. WHEN TO USE INTERFACE
// ============================================

/**
 * Use Interface When:
 * 1. Multiple unrelated classes need same contract
 * 2. You want to enforce structure
 * 3. You need multiple inheritance
 * 4. Contract is all that matters
 * 5. Implementation varies significantly
 */

// Example: Payment Methods (unrelated classes, same contract)
class PaymentMethod {
  processPayment(amount) {
    throw new Error('Method must be implemented');
  }
}

class CreditCard extends PaymentMethod {
  constructor(cardNumber, cvv) {
    super();
    this.cardNumber = cardNumber;
    this.cvv = cvv;
  }

  processPayment(amount) {
    console.log(`Processing $${amount} via Credit Card`);
    return { success: true, method: 'CreditCard' };
  }
}

class PayPal extends PaymentMethod {
  constructor(email) {
    super();
    this.email = email;
  }

  processPayment(amount) {
    console.log(`Processing $${amount} via PayPal`);
    return { success: true, method: 'PayPal' };
  }
}

class Crypto extends PaymentMethod {
  constructor(walletAddress) {
    super();
    this.walletAddress = walletAddress;
  }

  processPayment(amount) {
    console.log(`Processing $${amount} via Crypto`);
    return { success: true, method: 'Crypto' };
  }
}

// All implement same interface, but completely different implementations

// ============================================
// 4. WHEN TO USE ABSTRACT CLASS
// ============================================

/**
 * Use Abstract Class When:
 * 1. Classes share common implementation
 * 2. You want to provide base functionality
 * 3. Related classes form a hierarchy
 * 4. You want to prevent instantiation
 * 5. Template method pattern needed
 */

// Example: Shape hierarchy (shared implementation)
class Shape {
  constructor(color) {
    if (this.constructor === Shape) {
      throw new Error('Cannot instantiate abstract class');
    }
    this.color = color;
  }

  // Common implementation
  setColor(color) {
    this.color = color;
  }

  getColor() {
    return this.color;
  }

  // Abstract method
  calculateArea() {
    throw new Error('Method calculateArea() must be implemented');
  }

  // Abstract method
  calculatePerimeter() {
    throw new Error('Method calculatePerimeter() must be implemented');
  }

  // Template method (uses abstract methods)
  getInfo() {
    return {
      color: this.color,
      area: this.calculateArea(),
      perimeter: this.calculatePerimeter()
    };
  }
}

class Circle extends Shape {
  constructor(radius, color = 'red') {
    super(color);
    this.radius = radius;
  }

  calculateArea() {
    return Math.PI * this.radius * this.radius;
  }

  calculatePerimeter() {
    return 2 * Math.PI * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(width, height, color = 'blue') {
    super(color);
    this.width = width;
    this.height = height;
  }

  calculateArea() {
    return this.width * this.height;
  }

  calculatePerimeter() {
    return 2 * (this.width + this.height);
  }
}

// ============================================
// 5. MULTIPLE INHERITANCE VIA INTERFACES
// ============================================

/**
 * JavaScript doesn't support multiple inheritance
 * But we can achieve it via:
 * 1. Mixins
 * 2. Composition
 * 3. Interfaces (TypeScript)
 */

// Mixin Pattern
const FlyableMixin = {
  fly() {
    console.log(`${this.name} is flying`);
  }
};

const SwimmableMixin = {
  swim() {
    console.log(`${this.name} is swimming`);
  }
};

const WalkableMixin = {
  walk() {
    console.log(`${this.name} is walking`);
  }
};

// Apply mixins
class Duck {
  constructor(name) {
    this.name = name;
  }
}

// Apply multiple mixins
Object.assign(Duck.prototype, FlyableMixin, SwimmableMixin, WalkableMixin);

const duck = new Duck('Donald');
duck.fly();
duck.swim();
duck.walk();

// Composition for Multiple Interfaces
class Readable {
  read() {
    throw new Error('Method must be implemented');
  }
}

class Writable {
  write(data) {
    throw new Error('Method must be implemented');
  }
}

class Deletable {
  delete() {
    throw new Error('Method must be implemented');
  }
}

class File implements Readable, Writable, Deletable {
  constructor(name) {
    this.name = name;
    this.content = '';
  }

  read() {
    return this.content;
  }

  write(data) {
    this.content = data;
  }

  delete() {
    this.content = '';
    console.log(`File ${this.name} deleted`);
  }
}

// ============================================
// 6. INTERFACE SEGREGATION EXAMPLE
// ============================================

/**
 * Create small, specific interfaces instead of one large interface
 */

// ❌ BAD: Fat interface
class Worker {
  work() { throw new Error('Must implement'); }
  eat() { throw new Error('Must implement'); }
  sleep() { throw new Error('Must implement'); }
}

// ✅ GOOD: Segregated interfaces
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

// Human implements all
class Human {
  work() {
    console.log('Human working');
  }

  eat() {
    console.log('Human eating');
  }

  sleep() {
    console.log('Human sleeping');
  }
}

// Robot only implements what it needs
class Robot {
  work() {
    console.log('Robot working');
  }
  // No eat() or sleep() needed!
}

// ============================================
// 7. TYPESCRIPT INTERFACES (Best Practice)
// ============================================

/**
 * TypeScript provides native interface support
 * This is the recommended approach for JavaScript projects
 */

// TypeScript Example (commented for JS file)
/*
interface PaymentProcessor {
  processPayment(amount: number): PaymentResult;
  refund(transactionId: string): RefundResult;
}

interface PaymentResult {
  success: boolean;
  transactionId: string;
  message?: string;
}

interface RefundResult {
  success: boolean;
  refundId: string;
}

class StripeProcessor implements PaymentProcessor {
  processPayment(amount: number): PaymentResult {
    // Implementation
    return { success: true, transactionId: 'stripe_123' };
  }

  refund(transactionId: string): RefundResult {
    // Implementation
    return { success: true, refundId: 'refund_123' };
  }
}
*/

// ============================================
// SUMMARY
// ============================================

/**
 * KEY DIFFERENCES:
 * 
 * Interface:
 * - No implementation
 * - Multiple inheritance
 * - Defines contract
 * - Use for unrelated classes
 * 
 * Abstract Class:
 * - Can have implementation
 * - Single inheritance
 * - Provides base functionality
 * - Use for related classes
 * 
 * WHEN TO USE:
 * - Interface: Contract, multiple inheritance, unrelated classes
 * - Abstract Class: Shared code, hierarchy, template methods
 * 
 * JAVASCRIPT:
 * - No native interfaces (use TypeScript or simulate)
 * - Abstract classes via throw errors
 * - Multiple inheritance via mixins/composition
 */

export {
  Flyable,
  Swimmable,
  Duck,
  Animal,
  Dog,
  Cat,
  PaymentMethod,
  CreditCard,
  PayPal,
  Crypto,
  Shape,
  Circle,
  Rectangle,
  FlyableMixin,
  SwimmableMixin,
  WalkableMixin,
  Readable,
  Writable,
  Deletable,
  File,
  Workable,
  Eatable,
  Sleepable,
  Human,
  Robot
};
