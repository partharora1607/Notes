/**
 * ============================================
 * CLASSES AND OBJECTS
 * ============================================
 * 
 * 1. What are Classes
 * 2. What are Objects
 * 3. Creating Classes
 * 4. Creating Objects
 * 5. Constructor
 * 6. Methods
 * 7. Properties
 * 8. Multiple Examples
 */

// ============================================
// 1. WHAT ARE CLASSES
// ============================================

/**
 * CLASS:
 * 
 * Blueprint for creating objects.
 * Defines properties and methods.
 * Template for objects.
 * 
 * Example:
 * Class: Car
 * - Properties: color, brand, model
 * - Methods: start(), stop(), accelerate()
 */

// ============================================
// 2. WHAT ARE OBJECTS
// ============================================

/**
 * OBJECT:
 * 
 * Instance of a class.
 * Has actual values.
 * Created from class blueprint.
 * 
 * Example:
 * Object: myCar
 * - color: "red"
 * - brand: "Toyota"
 * - model: "Camry"
 */

// ============================================
// 3. CREATING CLASSES
// ============================================

/**
 * CLASS SYNTAX:
 */

// Basic Class
class Car {
  // Properties
  color;
  brand;
  model;
  
  // Constructor
  constructor(color, brand, model) {
    this.color = color;
    this.brand = brand;
    this.model = model;
  }
  
  // Methods
  start() {
    return `${this.brand} ${this.model} started`;
  }
  
  stop() {
    return `${this.brand} ${this.model} stopped`;
  }
  
  getInfo() {
    return `${this.color} ${this.brand} ${this.model}`;
  }
}

// ============================================
// 4. CREATING OBJECTS
// ============================================

/**
 * CREATING OBJECTS:
 */

// Create object from class
const myCar = new Car("red", "Toyota", "Camry");
const yourCar = new Car("blue", "Honda", "Civic");

// Access properties
console.log(myCar.color);  // "red"
console.log(myCar.brand);  // "Toyota"

// Call methods
console.log(myCar.start());  // "Toyota Camry started"
console.log(myCar.getInfo());  // "red Toyota Camry"

// ============================================
// 5. CONSTRUCTOR
// ============================================

/**
 * CONSTRUCTOR:
 * 
 * Special method called when object is created.
 * Initialize object properties.
 * Only one constructor per class.
 */

// Constructor Example
class Person {
  constructor(name, age, email) {
    this.name = name;
    this.age = age;
    this.email = email;
    this.createdAt = new Date();
  }
  
  introduce() {
    return `Hi, I'm ${this.name}, ${this.age} years old`;
  }
}

const person1 = new Person("John", 30, "john@example.com");
console.log(person1.introduce());

// ============================================
// 6. METHODS
// ============================================

/**
 * METHODS:
 * 
 * Functions defined inside class.
 * Can access class properties.
 * Called on objects.
 */

// Methods Example
class Calculator {
  constructor() {
    this.history = [];
  }
  
  add(a, b) {
    const result = a + b;
    this.history.push(`Added ${a} + ${b} = ${result}`);
    return result;
  }
  
  subtract(a, b) {
    const result = a - b;
    this.history.push(`Subtracted ${a} - ${b} = ${result}`);
    return result;
  }
  
  getHistory() {
    return this.history;
  }
  
  clearHistory() {
    this.history = [];
  }
}

const calc = new Calculator();
calc.add(5, 3);
calc.subtract(10, 4);
console.log(calc.getHistory());

// ============================================
// 7. PROPERTIES
// ============================================

/**
 * PROPERTIES:
 * 
 * Variables defined in class.
 * Store object state.
 * Can be public or private.
 */

// Properties Example
class BankAccount {
  constructor(accountNumber, balance) {
    this.accountNumber = accountNumber;
    this.balance = balance;
    this.transactions = [];
  }
  
  deposit(amount) {
    this.balance += amount;
    this.transactions.push({
      type: 'deposit',
      amount: amount,
      balance: this.balance,
      date: new Date()
    });
    return this.balance;
  }
  
  withdraw(amount) {
    if (amount > this.balance) {
      throw new Error('Insufficient funds');
    }
    this.balance -= amount;
    this.transactions.push({
      type: 'withdraw',
      amount: amount,
      balance: this.balance,
      date: new Date()
    });
    return this.balance;
  }
  
  getBalance() {
    return this.balance;
  }
  
  getTransactions() {
    return this.transactions;
  }
}

const account = new BankAccount("12345", 1000);
account.deposit(500);
account.withdraw(200);
console.log(account.getBalance());  // 1300

// ============================================
// 8. COMPLETE EXAMPLE
// ============================================

/**
 * COMPLETE EXAMPLE: E-commerce Product
 */

class Product {
  constructor(id, name, price, stock) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.stock = stock;
  }
  
  updatePrice(newPrice) {
    if (newPrice < 0) {
      throw new Error('Price cannot be negative');
    }
    this.price = newPrice;
    return this.price;
  }
  
  updateStock(quantity) {
    this.stock += quantity;
    if (this.stock < 0) {
      this.stock = 0;
    }
    return this.stock;
  }
  
  isAvailable() {
    return this.stock > 0;
  }
  
  getTotalValue() {
    return this.price * this.stock;
  }
  
  getInfo() {
    return {
      id: this.id,
      name: this.name,
      price: this.price,
      stock: this.stock,
      available: this.isAvailable(),
      totalValue: this.getTotalValue()
    };
  }
}

// Create products
const product1 = new Product(1, "Laptop", 999.99, 10);
const product2 = new Product(2, "Mouse", 29.99, 50);

console.log(product1.getInfo());
console.log(product2.isAvailable());

// ============================================
// SUMMARY
// ============================================

/**
 * CLASSES AND OBJECTS SUMMARY:
 * 
 * 1. Class: Blueprint for objects
 * 2. Object: Instance of a class
 * 3. Constructor: Initialize object properties
 * 4. Methods: Functions in class
 * 5. Properties: Variables in class
 * 6. Create: new ClassName()
 */