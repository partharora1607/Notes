/**
 * ============================================
 * CLASS DESIGN - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Identifying entities
 * - Fields vs methods
 * - Access modifiers
 * - Constructors
 * - Immutable objects
 * - Best practices
 */

// ============================================
// 1. IDENTIFYING ENTITIES
// ============================================

/**
 * ENTITIES: Real-world objects or concepts in your system
 * 
 * How to Identify:
 * 1. Look for nouns in requirements
 * 2. Identify things that have state and behavior
 * 3. Find objects that interact with each other
 * 4. Consider data that needs to be stored
 */

// Example: Library Management System
// Entities: Book, User, Library, Loan, Reservation

class Book {
  constructor(isbn, title, author, year) {
    this.isbn = isbn;
    this.title = title;
    this.author = author;
    this.year = year;
    this.available = true;
  }
}

class User {
  constructor(id, name, email) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.borrowedBooks = [];
  }
}

class Library {
  constructor(name, address) {
    this.name = name;
    this.address = address;
    this.books = [];
    this.users = [];
  }
}

// ============================================
// 2. FIELDS vs METHODS
// ============================================

/**
 * FIELDS (Properties/Attributes):
 * - Store state/data
 * - Represent object's characteristics
 * - Should be private (encapsulation)
 * 
 * METHODS (Functions):
 * - Define behavior
 * - Operate on fields
 * - Public interface
 */

class BankAccount {
  // Fields (private - use # in JS or _ convention)
  #accountNumber;
  #balance;
  #owner;

  constructor(accountNumber, owner, initialBalance = 0) {
    this.#accountNumber = accountNumber;
    this.#owner = owner;
    this.#balance = initialBalance;
  }

  // Methods (public interface)
  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      return true;
    }
    return false;
  }

  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
      return true;
    }
    return false;
  }

  getBalance() {
    return this.#balance;
  }

  getAccountNumber() {
    return this.#accountNumber;
  }

  getOwner() {
    return this.#owner;
  }
}

// ============================================
// 3. ACCESS MODIFIERS
// ============================================

/**
 * JavaScript Access Modifiers:
 * 
 * Public: Default (no modifier)
 * Private: # prefix (ES2022) or _ convention
 * Protected: _ convention (not enforced)
 * 
 * Best Practice: Make fields private, methods public
 */

class Employee {
  // Public (default)
  name;
  department;

  // Private (ES2022)
  #salary;
  #ssn;

  // Protected convention (not enforced, just convention)
  _bonus;

  constructor(name, department, salary, ssn) {
    this.name = name;
    this.department = department;
    this.#salary = salary;
    this.#ssn = ssn;
    this._bonus = 0;
  }

  // Public method
  getSalary() {
    return this.#salary;
  }

  // Public method
  setSalary(newSalary) {
    if (newSalary > 0) {
      this.#salary = newSalary;
    }
  }

  // Private method
  #calculateTax() {
    return this.#salary * 0.2;
  }

  // Public method using private method
  getNetSalary() {
    return this.#salary - this.#calculateTax();
  }
}

// Usage
const emp = new Employee('John', 'Engineering', 100000, '123-45-6789');
console.log(emp.name);           // Public - accessible
// console.log(emp.#salary);      // Error - private
console.log(emp.getSalary());    // Public method - accessible

// ============================================
// 4. CONSTRUCTORS
// ============================================

/**
 * CONSTRUCTOR: Special method called when object is created
 * 
 * Responsibilities:
 * - Initialize fields
 * - Validate input
 * - Set up object state
 * - Establish invariants
 */

class Product {
  constructor(id, name, price, category) {
    // Validation
    if (!id || id <= 0) {
      throw new Error('Invalid product ID');
    }
    if (!name || name.trim() === '') {
      throw new Error('Product name cannot be empty');
    }
    if (price < 0) {
      throw new Error('Price cannot be negative');
    }

    // Initialize fields
    this.id = id;
    this.name = name.trim();
    this.price = price;
    this.category = category;
    this.createdAt = new Date();
    this.inStock = true;
  }

  // Factory method (alternative constructor)
  static createFromJSON(json) {
    return new Product(
      json.id,
      json.name,
      json.price,
      json.category
    );
  }

  // Builder pattern
  static builder() {
    return new ProductBuilder();
  }
}

class ProductBuilder {
  constructor() {
    this.id = null;
    this.name = null;
    this.price = null;
    this.category = null;
  }

  withId(id) {
    this.id = id;
    return this;
  }

  withName(name) {
    this.name = name;
    return this;
  }

  withPrice(price) {
    this.price = price;
    return this;
  }

  withCategory(category) {
    this.category = category;
    return this;
  }

  build() {
    return new Product(this.id, this.name, this.price, this.category);
  }
}

// Usage
const product1 = new Product(1, 'Laptop', 999.99, 'Electronics');
const product2 = Product.createFromJSON({ id: 2, name: 'Phone', price: 599.99, category: 'Electronics' });
const product3 = Product.builder()
  .withId(3)
  .withName('Tablet')
  .withPrice(399.99)
  .withCategory('Electronics')
  .build();

// ============================================
// 5. IMMUTABLE OBJECTS
// ============================================

/**
 * IMMUTABLE OBJECTS: Cannot be changed after creation
 * 
 * Benefits:
 * - Thread safety
 * - Predictable behavior
 * - Easier to reason about
 * - Can be shared safely
 */

// ❌ MUTABLE (can be changed)
class MutablePoint {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  move(dx, dy) {
    this.x += dx;  // Mutates state
    this.y += dy;
  }
}

// ✅ IMMUTABLE (returns new object)
class ImmutablePoint {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    // Freeze object (prevents modification)
    Object.freeze(this);
  }

  move(dx, dy) {
    // Returns new object instead of mutating
    return new ImmutablePoint(this.x + dx, this.y + dy);
  }

  // All methods return new instances
  add(other) {
    return new ImmutablePoint(this.x + other.x, this.y + other.y);
  }
}

// Usage
const point1 = new ImmutablePoint(0, 0);
const point2 = point1.move(5, 3);  // point1 unchanged
const point3 = point2.move(2, 1);  // point2 unchanged

// point1.x = 10;  // Error: Cannot assign to read only property

// ============================================
// 6. CLASS DESIGN BEST PRACTICES
// ============================================

/**
 * BEST PRACTICES:
 * 
 * 1. Single Responsibility
 * 2. Encapsulation (private fields)
 * 3. Validation in constructor
 * 4. Immutable when possible
 * 5. Clear naming
 * 6. Proper access modifiers
 * 7. Avoid god objects
 */

// Good Class Design Example
class Order {
  #id;
  #customer;
  #items;
  #status;
  #createdAt;
  #totalAmount;

  constructor(id, customer) {
    if (!id) throw new Error('Order ID required');
    if (!customer) throw new Error('Customer required');

    this.#id = id;
    this.#customer = customer;
    this.#items = [];
    this.#status = 'PENDING';
    this.#createdAt = new Date();
    this.#totalAmount = 0;
  }

  // Public methods
  addItem(product, quantity) {
    if (!product || quantity <= 0) {
      throw new Error('Invalid item');
    }

    const item = { product, quantity, price: product.price };
    this.#items.push(item);
    this.#recalculateTotal();
  }

  removeItem(index) {
    if (index < 0 || index >= this.#items.length) {
      throw new Error('Invalid index');
    }

    this.#items.splice(index, 1);
    this.#recalculateTotal();
  }

  confirm() {
    if (this.#items.length === 0) {
      throw new Error('Cannot confirm empty order');
    }

    this.#status = 'CONFIRMED';
  }

  cancel() {
    if (this.#status === 'SHIPPED') {
      throw new Error('Cannot cancel shipped order');
    }

    this.#status = 'CANCELLED';
  }

  // Getters (read-only access)
  getId() {
    return this.#id;
  }

  getCustomer() {
    return this.#customer;
  }

  getItems() {
    return [...this.#items]; // Return copy
  }

  getStatus() {
    return this.#status;
  }

  getTotalAmount() {
    return this.#totalAmount;
  }

  // Private method
  #recalculateTotal() {
    this.#totalAmount = this.#items.reduce(
      (total, item) => total + (item.price * item.quantity),
      0
    );
  }
}

// ============================================
// 7. VALUE OBJECTS vs ENTITY OBJECTS
// ============================================

/**
 * VALUE OBJECT: Defined by its attributes (immutable)
 * ENTITY OBJECT: Defined by its identity (mutable)
 */

// Value Object: Money
class Money {
  constructor(amount, currency) {
    this.amount = amount;
    this.currency = currency;
    Object.freeze(this);
  }

  add(other) {
    if (this.currency !== other.currency) {
      throw new Error('Cannot add different currencies');
    }
    return new Money(this.amount + other.amount, this.currency);
  }

  equals(other) {
    return this.amount === other.amount && this.currency === other.currency;
  }
}

// Entity Object: BankAccount (has identity)
class BankAccountEntity {
  #accountNumber;
  #balance;

  constructor(accountNumber, initialBalance) {
    this.#accountNumber = accountNumber; // Identity
    this.#balance = initialBalance;
  }

  getId() {
    return this.#accountNumber;
  }

  deposit(amount) {
    this.#balance += amount; // Mutable
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Identify entities from requirements
 * 2. Fields store state, methods define behavior
 * 3. Use access modifiers (private for fields)
 * 4. Validate in constructors
 * 5. Prefer immutable objects when possible
 * 6. Follow single responsibility
 * 7. Encapsulate data
 * 
 * BEST PRACTICES:
 * - Private fields, public methods
 * - Validate input
 * - Clear naming
 * - Immutable when possible
 * - Avoid god objects
 */

export {
  Book,
  User,
  Library,
  BankAccount,
  Employee,
  Product,
  ProductBuilder,
  ImmutablePoint,
  Order,
  Money,
  BankAccountEntity
};
