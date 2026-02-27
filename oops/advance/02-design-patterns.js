/**
 * ============================================
 * DESIGN PATTERNS
 * ============================================
 * 
 * 1. Creational Patterns
 * 2. Structural Patterns
 * 3. Behavioral Patterns
 * 4. Singleton Pattern
 * 5. Factory Pattern
 * 6. Observer Pattern
 * 7. Multiple Examples
 */

// ============================================
// 1. CREATIONAL PATTERNS
// ============================================

/**
 * CREATIONAL PATTERNS:
 * 
 * - Singleton: Single instance
 * - Factory: Create objects
 * - Builder: Construct complex objects
 * - Prototype: Clone objects
 */

// ============================================
// 2. SINGLETON PATTERN
// ============================================

/**
 * SINGLETON:
 * 
 * Only one instance exists.
 * Global access point.
 */

class Singleton {
  static instance = null;
  
  constructor() {
    if (Singleton.instance) {
      return Singleton.instance;
    }
    Singleton.instance = this;
    return this;
  }
  
  static getInstance() {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }
}

// Usage
const instance1 = Singleton.getInstance();
const instance2 = Singleton.getInstance();
console.log(instance1 === instance2);  // true

// ============================================
// 3. FACTORY PATTERN
// ============================================

/**
 * FACTORY:
 * 
 * Create objects without specifying exact class.
 */

class VehicleFactory {
  createVehicle(type, ...args) {
    switch(type) {
      case 'car':
        return new Car(...args);
      case 'bike':
        return new Bike(...args);
      case 'truck':
        return new Truck(...args);
      default:
        throw new Error('Unknown vehicle type');
    }
  }
}

class Car {
  constructor(brand, model) {
    this.brand = brand;
    this.model = model;
    this.type = 'car';
  }
}

class Bike {
  constructor(brand, model) {
    this.brand = brand;
    this.model = model;
    this.type = 'bike';
  }
}

class Truck {
  constructor(brand, model) {
    this.brand = brand;
    this.model = model;
    this.type = 'truck';
  }
}

// Usage
const factory = new VehicleFactory();
const car = factory.createVehicle('car', 'Toyota', 'Camry');
const bike = factory.createVehicle('bike', 'Honda', 'CBR');

// ============================================
// 4. OBSERVER PATTERN
// ============================================

/**
 * OBSERVER:
 * 
 * One-to-many dependency.
 * Subject notifies observers.
 */

class Subject {
  constructor() {
    this.observers = [];
  }
  
  subscribe(observer) {
    this.observers.push(observer);
  }
  
  unsubscribe(observer) {
    this.observers = this.observers.filter(obs => obs !== observer);
  }
  
  notify(data) {
    this.observers.forEach(observer => observer.update(data));
  }
}

class Observer {
  constructor(name) {
    this.name = name;
  }
  
  update(data) {
    console.log(`${this.name} received: ${data}`);
  }
}

// Usage
const subject = new Subject();
const observer1 = new Observer('Observer 1');
const observer2 = new Observer('Observer 2');

subject.subscribe(observer1);
subject.subscribe(observer2);
subject.notify('Hello!');  // Both observers notified

// ============================================
// SUMMARY
// ============================================

/**
 * DESIGN PATTERNS SUMMARY:
 * 
 * 1. Creational: Object creation
 * 2. Structural: Object composition
 * 3. Behavioral: Object interaction
 * 4. Singleton: Single instance
 * 5. Factory: Create objects
 * 6. Observer: Publish-subscribe
 */