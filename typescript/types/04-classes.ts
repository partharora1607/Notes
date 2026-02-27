/**
 * ============================================
 * CLASSES IN TYPESCRIPT
 * ============================================
 * 
 * This file covers:
 * - Class syntax
 * - Access modifiers (public, private, protected)
 * - Readonly properties
 * - Getters and setters
 * - Static members
 * - Abstract classes
 * - Inheritance
 * - Interfaces implementation
 */

// ============================================
// 1. BASIC CLASS
// ============================================

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  greet(): string {
    return `Hello, I'm ${this.name}`;
  }
}

const person = new Person("John", 30);

// ============================================
// 2. ACCESS MODIFIERS
// ============================================

class BankAccount {
  // Public: Accessible everywhere (default)
  public accountNumber: string;
  
  // Private: Only accessible within class
  private balance: number;
  
  // Protected: Accessible in class and subclasses
  protected owner: string;

  constructor(accountNumber: string, owner: string, initialBalance: number = 0) {
    this.accountNumber = accountNumber;
    this.owner = owner;
    this.balance = initialBalance;
  }

  // Public method
  public getBalance(): number {
    return this.balance;
  }

  // Private method
  private validateAmount(amount: number): boolean {
    return amount > 0;
  }

  public deposit(amount: number): void {
    if (this.validateAmount(amount)) {
      this.balance += amount;
    }
  }

  public withdraw(amount: number): boolean {
    if (this.validateAmount(amount) && this.balance >= amount) {
      this.balance -= amount;
      return true;
    }
    return false;
  }
}

const account = new BankAccount("123", "John", 1000);
// account.balance;  // Error: Property 'balance' is private
account.getBalance();  // OK

// ============================================
// 3. READONLY PROPERTIES
// ============================================

class User {
  readonly id: number;
  name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }
}

const user = new User(1, "John");
// user.id = 2;  // Error: Cannot assign to 'id' because it is read-only

// ============================================
// 4. PARAMETER PROPERTIES
// ============================================

// Shorthand for declaring and initializing
class Product {
  constructor(
    public name: string,
    private price: number,
    readonly id: number
  ) {
    // Automatically creates and assigns:
    // this.name = name;
    // this.price = price;
    // this.id = id;
  }
}

// ============================================
// 5. GETTERS AND SETTERS
// ============================================

class Temperature {
  private _celsius: number = 0;

  get celsius(): number {
    return this._celsius;
  }

  set celsius(value: number) {
    if (value < -273.15) {
      throw new Error("Temperature below absolute zero");
    }
    this._celsius = value;
  }

  get fahrenheit(): number {
    return this._celsius * 9/5 + 32;
  }

  set fahrenheit(value: number) {
    this._celsius = (value - 32) * 5/9;
  }
}

const temp = new Temperature();
temp.celsius = 25;
console.log(temp.fahrenheit);  // 77

// ============================================
// 6. STATIC MEMBERS
// ============================================

class MathHelper {
  static PI: number = 3.14159;

  static add(a: number, b: number): number {
    return a + b;
  }

  static multiply(a: number, b: number): number {
    return a * b;
  }
}

// Access without instance
MathHelper.PI;
MathHelper.add(5, 3);

// ============================================
// 7. INHERITANCE
// ============================================

class Animal {
  protected name: string;

  constructor(name: string) {
    this.name = name;
  }

  public makeSound(): void {
    console.log("Some generic sound");
  }
}

class Dog extends Animal {
  private breed: string;

  constructor(name: string, breed: string) {
    super(name);  // Call parent constructor
    this.breed = breed;
  }

  public makeSound(): void {
    console.log("Woof! Woof!");
  }

  public getInfo(): string {
    return `${this.name} is a ${this.breed}`;
  }
}

const dog = new Dog("Buddy", "Golden Retriever");
dog.makeSound();  // "Woof! Woof!"

// ============================================
// 8. ABSTRACT CLASSES
// ============================================

abstract class Shape {
  protected color: string;

  constructor(color: string) {
    this.color = color;
  }

  // Abstract method (must be implemented by subclasses)
  abstract getArea(): number;

  // Concrete method
  public getColor(): string {
    return this.color;
  }
}

class Circle extends Shape {
  private radius: number;

  constructor(color: string, radius: number) {
    super(color);
    this.radius = radius;
  }

  getArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

// const shape = new Shape("red");  // Error: Cannot create instance of abstract class
const circle = new Circle("blue", 5);

// ============================================
// 9. IMPLEMENTING INTERFACES
// ============================================

interface Flyable {
  fly(): void;
}

interface Swimmable {
  swim(): void;
}

class Duck implements Flyable, Swimmable {
  fly(): void {
    console.log("Flying");
  }

  swim(): void {
    console.log("Swimming");
  }
}

// ============================================
// 10. METHOD OVERRIDING
// ============================================

class Base {
  greet(): void {
    console.log("Hello from Base");
  }
}

class Derived extends Base {
  greet(): void {
    super.greet();  // Call parent method
    console.log("Hello from Derived");
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY POINTS:
 * 
 * - Access modifiers: public, private, protected
 * - Readonly: Cannot be reassigned
 * - Parameter properties: Shorthand syntax
 * - Getters/Setters: Computed properties
 * - Static: Class-level members
 * - Inheritance: extends keyword
 * - Abstract: Cannot instantiate, must extend
 * - Interfaces: implements keyword
 */

export {};
