/**
 * ============================================
 * POLYMORPHISM
 * ============================================
 * 
 * 1. What is Polymorphism
 * 2. Types of Polymorphism
 * 3. Compile-time Polymorphism
 * 4. Runtime Polymorphism
 * 5. Method Overloading
 * 6. Method Overriding
 * 7. Multiple Examples
 */

// ============================================
// 1. WHAT IS POLYMORPHISM
// ============================================

/**
 * POLYMORPHISM:
 * 
 * "Many forms"
 * Same interface, different behavior.
 * One name, multiple implementations.
 * 
 * Types:
 * - Compile-time (Method Overloading)
 * - Runtime (Method Overriding)
 * 
 * Benefits:
 * - Flexibility
 * - Code reusability
 * - Easier maintenance
 */

// ============================================
// 2. TYPES OF POLYMORPHISM
// ============================================

/**
 * TYPES:
 * 
 * 1. Compile-time Polymorphism
 *    - Method Overloading
 *    - Resolved at compile time
 * 
 * 2. Runtime Polymorphism
 *    - Method Overriding
 *    - Resolved at runtime
 */

// ============================================
// 3. RUNTIME POLYMORPHISM (Method Overriding)
// ============================================

/**
 * RUNTIME POLYMORPHISM:
 * 
 * Method overriding.
 * Same method, different behavior.
 * Resolved at runtime.
 */

// Runtime Polymorphism Example
class Animal {
  makeSound() {
    return "Animal makes a sound";
  }
  
  move() {
    return "Animal moves";
  }
}

class Dog extends Animal {
  makeSound() {
    return "Dog barks";
  }
  
  move() {
    return "Dog runs";
  }
}

class Cat extends Animal {
  makeSound() {
    return "Cat meows";
  }
  
  move() {
    return "Cat walks";
  }
}

class Bird extends Animal {
  makeSound() {
    return "Bird chirps";
  }
  
  move() {
    return "Bird flies";
  }
}

// Polymorphism in action
function animalSound(animal) {
  return animal.makeSound();  // Same method, different behavior
}

const dog = new Dog();
const cat = new Cat();
const bird = new Bird();

console.log(animalSound(dog));  // "Dog barks"
console.log(animalSound(cat));  // "Cat meows"
console.log(animalSound(bird));  // "Bird chirps"

// Array of different animals
const animals = [new Dog(), new Cat(), new Bird()];
animals.forEach(animal => {
  console.log(animal.makeSound());  // Different behavior for each
});

// ============================================
// 4. COMPLETE EXAMPLE: Shape System
// ============================================

/**
 * SHAPE SYSTEM EXAMPLE:
 */

class Shape {
  constructor(name) {
    this.name = name;
  }
  
  calculateArea() {
    throw new Error("calculateArea must be implemented");
  }
  
  calculatePerimeter() {
    throw new Error("calculatePerimeter must be implemented");
  }
  
  getInfo() {
    return `Shape: ${this.name}`;
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super("Rectangle");
    this.width = width;
    this.height = height;
  }
  
  calculateArea() {
    return this.width * this.height;
  }
  
  calculatePerimeter() {
    return 2 * (this.width + this.height);
  }
  
  getInfo() {
    return `${super.getInfo()}, Width: ${this.width}, Height: ${this.height}`;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super("Circle");
    this.radius = radius;
  }
  
  calculateArea() {
    return Math.PI * this.radius * this.radius;
  }
  
  calculatePerimeter() {
    return 2 * Math.PI * this.radius;
  }
  
  getInfo() {
    return `${super.getInfo()}, Radius: ${this.radius}`;
  }
}

class Triangle extends Shape {
  constructor(base, height, side1, side2) {
    super("Triangle");
    this.base = base;
    this.height = height;
    this.side1 = side1;
    this.side2 = side2;
  }
  
  calculateArea() {
    return 0.5 * this.base * this.height;
  }
  
  calculatePerimeter() {
    return this.base + this.side1 + this.side2;
  }
  
  getInfo() {
    return `${super.getInfo()}, Base: ${this.base}, Height: ${this.height}`;
  }
}

// Polymorphism: Same interface, different implementations
function printShapeInfo(shape) {
  console.log(shape.getInfo());
  console.log(`Area: ${shape.calculateArea().toFixed(2)}`);
  console.log(`Perimeter: ${shape.calculatePerimeter().toFixed(2)}`);
  console.log('---');
}

const shapes = [
  new Rectangle(5, 10),
  new Circle(7),
  new Triangle(10, 8, 6, 6)
];

shapes.forEach(shape => {
  printShapeInfo(shape);  // Same method call, different behavior
});

// ============================================
// 5. POLYMORPHISM IN PAYMENT SYSTEM
// ============================================

/**
 * PAYMENT SYSTEM EXAMPLE:
 */

class PaymentMethod {
  processPayment(amount) {
    throw new Error("processPayment must be implemented");
  }
  
  refund(amount) {
    throw new Error("refund must be implemented");
  }
}

class CreditCard extends PaymentMethod {
  constructor(cardNumber, expiryDate) {
    super();
    this.cardNumber = cardNumber;
    this.expiryDate = expiryDate;
  }
  
  processPayment(amount) {
    // Simulate credit card processing
    return {
      success: true,
      method: "Credit Card",
      amount: amount,
      transactionId: `CC-${Date.now()}`
    };
  }
  
  refund(amount) {
    return {
      success: true,
      method: "Credit Card",
      amount: amount,
      transactionId: `CC-REFUND-${Date.now()}`
    };
  }
}

class PayPal extends PaymentMethod {
  constructor(email) {
    super();
    this.email = email;
  }
  
  processPayment(amount) {
    // Simulate PayPal processing
    return {
      success: true,
      method: "PayPal",
      amount: amount,
      transactionId: `PP-${Date.now()}`,
      email: this.email
    };
  }
  
  refund(amount) {
    return {
      success: true,
      method: "PayPal",
      amount: amount,
      transactionId: `PP-REFUND-${Date.now()}`
    };
  }
}

class BankTransfer extends PaymentMethod {
  constructor(accountNumber) {
    super();
    this.accountNumber = accountNumber;
  }
  
  processPayment(amount) {
    // Simulate bank transfer
    return {
      success: true,
      method: "Bank Transfer",
      amount: amount,
      transactionId: `BT-${Date.now()}`,
      accountNumber: this.accountNumber
    };
  }
  
  refund(amount) {
    return {
      success: true,
      method: "Bank Transfer",
      amount: amount,
      transactionId: `BT-REFUND-${Date.now()}`
    };
  }
}

// Payment processor using polymorphism
class PaymentProcessor {
  processPayment(paymentMethod, amount) {
    return paymentMethod.processPayment(amount);
  }
  
  refund(paymentMethod, amount) {
    return paymentMethod.refund(amount);
  }
}

// Usage
const processor = new PaymentProcessor();

const creditCard = new CreditCard("1234-5678-9012-3456", "12/25");
const paypal = new PayPal("user@example.com");
const bankTransfer = new BankTransfer("ACC123456");

// Same interface, different implementations
console.log(processor.processPayment(creditCard, 100));
console.log(processor.processPayment(paypal, 200));
console.log(processor.processPayment(bankTransfer, 300));

// ============================================
// 6. POLYMORPHISM IN NOTIFICATION SYSTEM
// ============================================

/**
 * NOTIFICATION SYSTEM EXAMPLE:
 */

class Notification {
  send(message) {
    throw new Error("send must be implemented");
  }
}

class EmailNotification extends Notification {
  constructor(email) {
    super();
    this.email = email;
  }
  
  send(message) {
    return `Email sent to ${this.email}: ${message}`;
  }
}

class SMSNotification extends Notification {
  constructor(phoneNumber) {
    super();
    this.phoneNumber = phoneNumber;
  }
  
  send(message) {
    return `SMS sent to ${this.phoneNumber}: ${message}`;
  }
}

class PushNotification extends Notification {
  constructor(deviceId) {
    super();
    this.deviceId = deviceId;
  }
  
  send(message) {
    return `Push notification sent to device ${this.deviceId}: ${message}`;
  }
}

// Notification service using polymorphism
class NotificationService {
  sendNotification(notification, message) {
    return notification.send(message);
  }
  
  sendBulk(notifications, message) {
    return notifications.map(notification => 
      this.sendNotification(notification, message)
    );
  }
}

// Usage
const service = new NotificationService();
const notifications = [
  new EmailNotification("user@example.com"),
  new SMSNotification("+1234567890"),
  new PushNotification("device-123")
];

const results = service.sendBulk(notifications, "Hello, World!");
results.forEach(result => console.log(result));

// ============================================
// SUMMARY
// ============================================

/**
 * POLYMORPHISM SUMMARY:
 * 
 * 1. Definition: Same interface, different behavior
 * 2. Types: Compile-time (overloading), Runtime (overriding)
 * 3. Method Overriding: Child provides own implementation
 * 4. Benefits: Flexibility, code reusability, maintainability
 * 5. Use Cases: Payment systems, notifications, shapes
 */