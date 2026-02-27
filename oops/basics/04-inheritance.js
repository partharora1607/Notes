/**
 * ============================================
 * INHERITANCE
 * ============================================
 * 
 * 1. What is Inheritance
 * 2. Types of Inheritance
 * 3. Single Inheritance
 * 4. Multilevel Inheritance
 * 5. Method Overriding
 * 6. super Keyword
 * 7. Multiple Examples
 */

// ============================================
// 1. WHAT IS INHERITANCE
// ============================================

/**
 * INHERITANCE:
 * 
 * Mechanism to create new classes from existing ones.
 * Child class inherits properties and methods from parent.
 * Code reuse.
 * IS-A relationship.
 * 
 * Benefits:
 * - Code reuse
 * - Less code duplication
 * - Easier maintenance
 * - Polymorphism support
 */

// ============================================
// 2. TYPES OF INHERITANCE
// ============================================

/**
 * TYPES:
 * 
 * 1. Single Inheritance
 *    - One parent, one child
 * 
 * 2. Multilevel Inheritance
 *    - Chain of inheritance
 * 
 * 3. Multiple Inheritance
 *    - Multiple parents (not in JavaScript)
 * 
 * 4. Hierarchical Inheritance
 *    - One parent, multiple children
 */

// ============================================
// 3. SINGLE INHERITANCE
// ============================================

/**
 * SINGLE INHERITANCE:
 */

// Parent Class
class Animal {
  constructor(name, species) {
    this.name = name;
    this.species = species;
  }
  
  eat() {
    return `${this.name} is eating`;
  }
  
  sleep() {
    return `${this.name} is sleeping`;
  }
  
  makeSound() {
    return `${this.name} makes a sound`;
  }
}

// Child Class
class Dog extends Animal {
  constructor(name, breed) {
    super(name, "Dog");
    this.breed = breed;
  }
  
  // Override method
  makeSound() {
    return `${this.name} barks`;
  }
  
  // New method
  fetch() {
    return `${this.name} is fetching`;
  }
}

// Usage
const dog = new Dog("Buddy", "Golden Retriever");
console.log(dog.eat());  // "Buddy is eating" (inherited)
console.log(dog.makeSound());  // "Buddy barks" (overridden)
console.log(dog.fetch());  // "Buddy is fetching" (new method)

// ============================================
// 4. MULTILEVEL INHERITANCE
// ============================================

/**
 * MULTILEVEL INHERITANCE:
 */

// Grandparent Class
class Vehicle {
  constructor(brand, model) {
    this.brand = brand;
    this.model = model;
  }
  
  start() {
    return `${this.brand} ${this.model} started`;
  }
  
  stop() {
    return `${this.brand} ${this.model} stopped`;
  }
}

// Parent Class
class Car extends Vehicle {
  constructor(brand, model, doors) {
    super(brand, model);
    this.doors = doors;
  }
  
  honk() {
    return `${this.brand} ${this.model} honks`;
  }
}

// Child Class
class ElectricCar extends Car {
  constructor(brand, model, doors, batteryCapacity) {
    super(brand, model, doors);
    this.batteryCapacity = batteryCapacity;
  }
  
  charge() {
    return `${this.brand} ${this.model} is charging`;
  }
  
  // Override start method
  start() {
    return `${this.brand} ${this.model} started silently (electric)`;
  }
}

// Usage
const tesla = new ElectricCar("Tesla", "Model 3", 4, "75 kWh");
console.log(tesla.start());  // "Tesla Model 3 started silently (electric)"
console.log(tesla.honk());  // "Tesla Model 3 honks" (inherited from Car)
console.log(tesla.charge());  // "Tesla Model 3 is charging" (new method)

// ============================================
// 5. METHOD OVERRIDING
// ============================================

/**
 * METHOD OVERRIDING:
 * 
 * Child class provides its own implementation.
 * Same method name, different behavior.
 */

// Method Overriding Example
class Shape {
  constructor(name) {
    this.name = name;
  }
  
  calculateArea() {
    return "Area calculation not defined";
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
  
  // Override calculateArea
  calculateArea() {
    return this.width * this.height;
  }
  
  // Override getInfo
  getInfo() {
    return `${super.getInfo()}, Width: ${this.width}, Height: ${this.height}`;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super("Circle");
    this.radius = radius;
  }
  
  // Override calculateArea
  calculateArea() {
    return Math.PI * this.radius * this.radius;
  }
  
  // Override getInfo
  getInfo() {
    return `${super.getInfo()}, Radius: ${this.radius}`;
  }
}

// Usage
const rect = new Rectangle(5, 10);
const circle = new Circle(7);

console.log(rect.calculateArea());  // 50
console.log(circle.calculateArea());  // ~153.94
console.log(rect.getInfo());  // "Shape: Rectangle, Width: 5, Height: 10"

// ============================================
// 6. SUPER KEYWORD
// ============================================

/**
 * SUPER KEYWORD:
 * 
 * Access parent class methods and constructor.
 * Call parent constructor.
 * Call parent methods.
 */

// Super Keyword Example
class Employee {
  constructor(name, id, salary) {
    this.name = name;
    this.id = id;
    this.salary = salary;
  }
  
  getDetails() {
    return `Name: ${this.name}, ID: ${this.id}, Salary: $${this.salary}`;
  }
  
  calculateBonus() {
    return this.salary * 0.1;  // 10% bonus
  }
}

class Manager extends Employee {
  constructor(name, id, salary, teamSize) {
    super(name, id, salary);  // Call parent constructor
    this.teamSize = teamSize;
  }
  
  // Override getDetails
  getDetails() {
    return `${super.getDetails()}, Team Size: ${this.teamSize}`;
  }
  
  // Override calculateBonus
  calculateBonus() {
    return super.calculateBonus() + (this.teamSize * 100);  // Base bonus + team bonus
  }
  
  // New method
  manageTeam() {
    return `${this.name} is managing a team of ${this.teamSize}`;
  }
}

// Usage
const manager = new Manager("John", "M001", 100000, 5);
console.log(manager.getDetails());  // "Name: John, ID: M001, Salary: $100000, Team Size: 5"
console.log(manager.calculateBonus());  // 10000 + 500 = 10500
console.log(manager.manageTeam());  // "John is managing a team of 5"

// ============================================
// 7. COMPLETE EXAMPLE
// ============================================

/**
 * COMPLETE EXAMPLE: Banking System
 */

// Base Class
class BankAccount {
  constructor(accountNumber, balance) {
    this.accountNumber = accountNumber;
    this.balance = balance;
  }
  
  deposit(amount) {
    if (amount > 0) {
      this.balance += amount;
      return this.balance;
    }
    throw new Error('Deposit amount must be positive');
  }
  
  withdraw(amount) {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      return this.balance;
    }
    throw new Error('Invalid withdrawal amount');
  }
  
  getBalance() {
    return this.balance;
  }
}

// Savings Account
class SavingsAccount extends BankAccount {
  constructor(accountNumber, balance, interestRate) {
    super(accountNumber, balance);
    this.interestRate = interestRate;
  }
  
  // Override withdraw (minimum balance required)
  withdraw(amount) {
    const minBalance = 1000;
    if (this.balance - amount >= minBalance) {
      return super.withdraw(amount);
    }
    throw new Error('Minimum balance of $1000 required');
  }
  
  // New method
  calculateInterest() {
    return this.balance * (this.interestRate / 100);
  }
  
  // New method
  addInterest() {
    const interest = this.calculateInterest();
    this.deposit(interest);
    return interest;
  }
}

// Checking Account
class CheckingAccount extends BankAccount {
  constructor(accountNumber, balance, transactionLimit) {
    super(accountNumber, balance);
    this.transactionLimit = transactionLimit;
    this.transactionCount = 0;
  }
  
  // Override withdraw (transaction limit)
  withdraw(amount) {
    if (this.transactionCount >= this.transactionLimit) {
      throw new Error('Transaction limit reached');
    }
    this.transactionCount++;
    return super.withdraw(amount);
  }
  
  // Override deposit (reset transaction count)
  deposit(amount) {
    this.transactionCount = 0;  // Reset on deposit
    return super.deposit(amount);
  }
  
  getRemainingTransactions() {
    return this.transactionLimit - this.transactionCount;
  }
}

// Usage
const savings = new SavingsAccount("SA001", 5000, 2.5);
const checking = new CheckingAccount("CA001", 2000, 10);

console.log(savings.getBalance());  // 5000
savings.addInterest();
console.log(savings.getBalance());  // 5125 (5000 + 125 interest)

checking.withdraw(100);
console.log(checking.getRemainingTransactions());  // 9

// ============================================
// SUMMARY
// ============================================

/**
 * INHERITANCE SUMMARY:
 * 
 * 1. Definition: Create new classes from existing ones
 * 2. Types: Single, Multilevel, Hierarchical
 * 3. extends: Create child class
 * 4. super: Access parent class
 * 5. Overriding: Child provides own implementation
 * 6. Benefits: Code reuse, maintainability
 */