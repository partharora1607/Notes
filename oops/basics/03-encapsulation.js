/**
 * ============================================
 * ENCAPSULATION
 * ============================================
 * 
 * 1. What is Encapsulation
 * 2. Access Modifiers
 * 3. Getters and Setters
 * 4. Data Hiding
 * 5. Benefits
 * 6. Multiple Examples
 */

// ============================================
// 1. WHAT IS ENCAPSULATION
// ============================================

/**
 * ENCAPSULATION:
 * 
 * Bundling data and methods together.
 * Hiding internal implementation.
 * Controlling access to data.
 * 
 * Benefits:
 * - Data protection
 * - Controlled access
 * - Easier maintenance
 * - Better security
 */

// ============================================
// 2. ACCESS MODIFIERS
// ============================================

/**
 * ACCESS MODIFIERS:
 * 
 * Public: Accessible everywhere
 * Private: Accessible only in class
 * Protected: Accessible in class and subclasses
 */

// JavaScript (using # for private)
class BankAccount {
  // Public property
  accountNumber;
  
  // Private property (using #)
  #balance;
  #pin;
  
  constructor(accountNumber, balance, pin) {
    this.accountNumber = accountNumber;
    this.#balance = balance;
    this.#pin = pin;
  }
  
  // Public method
  getBalance() {
    return this.#balance;
  }
  
  // Private method
  #validatePin(pin) {
    return this.#pin === pin;
  }
  
  // Public method with validation
  withdraw(amount, pin) {
    if (!this.#validatePin(pin)) {
      throw new Error('Invalid PIN');
    }
    if (amount > this.#balance) {
      throw new Error('Insufficient funds');
    }
    this.#balance -= amount;
    return this.#balance;
  }
  
  deposit(amount) {
    this.#balance += amount;
    return this.#balance;
  }
}

const account = new BankAccount("12345", 1000, "1234");
console.log(account.getBalance());  // 1000
// console.log(account.#balance);  // Error: Private field
account.withdraw(100, "1234");  // Valid
// account.withdraw(100, "wrong");  // Error: Invalid PIN

// ============================================
// 3. GETTERS AND SETTERS
// ============================================

/**
 * GETTERS AND SETTERS:
 * 
 * Control access to properties.
 * Add validation.
 * Computed properties.
 */

// Getters and Setters Example
class Temperature {
  #celsius;
  
  constructor(celsius) {
    this.#celsius = celsius;
  }
  
  // Getter
  get celsius() {
    return this.#celsius;
  }
  
  // Setter with validation
  set celsius(value) {
    if (value < -273.15) {
      throw new Error('Temperature cannot be below absolute zero');
    }
    this.#celsius = value;
  }
  
  // Computed property (getter)
  get fahrenheit() {
    return (this.#celsius * 9/5) + 32;
  }
  
  set fahrenheit(value) {
    this.#celsius = (value - 32) * 5/9;
  }
}

const temp = new Temperature(25);
console.log(temp.celsius);  // 25
console.log(temp.fahrenheit);  // 77

temp.celsius = 30;
console.log(temp.fahrenheit);  // 86

// ============================================
// 4. DATA HIDING
// ============================================

/**
 * DATA HIDING:
 * 
 * Hide internal implementation.
 * Expose only necessary interface.
 */

// Data Hiding Example
class User {
  #password;
  #email;
  
  constructor(username, email, password) {
    this.username = username;
    this.#email = email;
    this.#password = this.#hashPassword(password);
  }
  
  // Private method
  #hashPassword(password) {
    // Simulated hashing
    return `hashed_${password}`;
  }
  
  // Public method
  changePassword(oldPassword, newPassword) {
    if (this.#verifyPassword(oldPassword)) {
      this.#password = this.#hashPassword(newPassword);
      return true;
    }
    return false;
  }
  
  // Private method
  #verifyPassword(password) {
    return this.#password === this.#hashPassword(password);
  }
  
  // Public getter (read-only email)
  get email() {
    return this.#email;
  }
  
  // No setter for email (immutable)
}

const user = new User("john", "john@example.com", "password123");
console.log(user.email);  // "john@example.com"
// user.email = "new@example.com";  // No setter, cannot change
user.changePassword("password123", "newpassword");

// ============================================
// 5. COMPLETE EXAMPLE
// ============================================

/**
 * COMPLETE EXAMPLE: Shopping Cart
 */

class ShoppingCart {
  #items;
  #discount;
  
  constructor() {
    this.#items = [];
    this.#discount = 0;
  }
  
  // Add item
  addItem(product, quantity) {
    if (quantity <= 0) {
      throw new Error('Quantity must be positive');
    }
    
    const existingItem = this.#items.find(item => item.product.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.#items.push({ product, quantity });
    }
  }
  
  // Remove item
  removeItem(productId) {
    this.#items = this.#items.filter(item => item.product.id !== productId);
  }
  
  // Update quantity
  updateQuantity(productId, quantity) {
    const item = this.#items.find(item => item.product.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeItem(productId);
      } else {
        item.quantity = quantity;
      }
    }
  }
  
  // Apply discount
  applyDiscount(percentage) {
    if (percentage < 0 || percentage > 100) {
      throw new Error('Discount must be between 0 and 100');
    }
    this.#discount = percentage;
  }
  
  // Calculate subtotal
  #calculateSubtotal() {
    return this.#items.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);
  }
  
  // Calculate total
  getTotal() {
    const subtotal = this.#calculateSubtotal();
    const discountAmount = subtotal * (this.#discount / 100);
    return subtotal - discountAmount;
  }
  
  // Get items (read-only)
  getItems() {
    return this.#items.map(item => ({
      product: { ...item.product },
      quantity: item.quantity
    }));
  }
  
  // Get item count
  getItemCount() {
    return this.#items.reduce((count, item) => count + item.quantity, 0);
  }
  
  // Clear cart
  clear() {
    this.#items = [];
    this.#discount = 0;
  }
  
  // Check if empty
  isEmpty() {
    return this.#items.length === 0;
  }
}

// Usage
const cart = new ShoppingCart();
const product1 = { id: 1, name: "Laptop", price: 999.99 };
const product2 = { id: 2, name: "Mouse", price: 29.99 };

cart.addItem(product1, 1);
cart.addItem(product2, 2);
cart.applyDiscount(10);

console.log(cart.getTotal());  // (999.99 + 59.98) * 0.9 = 953.97
console.log(cart.getItemCount());  // 3

// ============================================
// SUMMARY
// ============================================

/**
 * ENCAPSULATION SUMMARY:
 * 
 * 1. Definition: Bundling data and methods, hiding implementation
 * 2. Access Modifiers: Public, Private, Protected
 * 3. Getters/Setters: Control property access
 * 4. Data Hiding: Hide internal details
 * 5. Benefits: Security, maintainability, controlled access
 */