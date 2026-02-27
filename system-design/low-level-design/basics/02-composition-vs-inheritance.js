/**
 * ============================================
 * COMPOSITION vs INHERITANCE - DEEP DIVE
 * ============================================
 * 
 * Key Principle: "Favor composition over inheritance"
 * 
 * This file covers:
 * - Composition vs Inheritance
 * - Has-a vs Is-a relationship
 * - When inheritance becomes rigid
 * - When to use each
 * - Real-world examples
 */

// ============================================
// 1. INHERITANCE (Is-a Relationship)
// ============================================

/**
 * INHERITANCE
 * 
 * Definition: A class inherits properties and methods from another class
 * Relationship: "Is-a" (Dog IS-A Animal)
 * 
 * When to Use:
 * - Clear hierarchical relationship
 * - Code reuse with similar behavior
 * - Polymorphism needed
 * 
 * Problems:
 * - Tight coupling
 * - Rigid hierarchy
 * - Can violate LSP
 * - Hard to change
 */

// Inheritance Example
class Animal {
  constructor(name) {
    this.name = name;
  }

  eat() {
    console.log(`${this.name} is eating`);
  }

  sleep() {
    console.log(`${this.name} is sleeping`);
  }

  makeSound() {
    throw new Error('Method must be implemented');
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }

  makeSound() {
    console.log(`${this.name} barks: Woof!`);
  }

  fetch() {
    console.log(`${this.name} fetches the ball`);
  }
}

class Cat extends Animal {
  constructor(name) {
    super(name);
  }

  makeSound() {
    console.log(`${this.name} meows: Meow!`);
  }

  climb() {
    console.log(`${this.name} climbs the tree`);
  }
}

// Usage
const dog = new Dog('Buddy', 'Golden Retriever');
dog.eat();        // Inherited
dog.sleep();      // Inherited
dog.makeSound();  // Overridden
dog.fetch();      // Specific to Dog

// ============================================
// 2. COMPOSITION (Has-a Relationship)
// ============================================

/**
 * COMPOSITION
 * 
 * Definition: A class contains instances of other classes
 * Relationship: "Has-a" (Car HAS-A Engine)
 * 
 * When to Use:
 * - Flexible behavior
 * - Avoid deep hierarchies
 * - Runtime behavior changes
 * - Multiple behaviors needed
 * 
 * Benefits:
 * - Loose coupling
 * - More flexible
 * - Easier to test
 * - Follows "favor composition" principle
 */

// Composition Example
class Engine {
  start() {
    console.log('Engine started');
  }

  stop() {
    console.log('Engine stopped');
  }
}

class Wheels {
  constructor(count) {
    this.count = count;
  }

  rotate() {
    console.log(`${this.count} wheels rotating`);
  }
}

class Car {
  constructor(engine, wheels) {
    // Composition: Car HAS-A Engine and HAS-A Wheels
    this.engine = engine;
    this.wheels = wheels;
  }

  start() {
    this.engine.start();
    this.wheels.rotate();
    console.log('Car is moving');
  }

  stop() {
    this.engine.stop();
    console.log('Car stopped');
  }
}

// Usage
const engine = new Engine();
const wheels = new Wheels(4);
const car = new Car(engine, wheels);
car.start();

// Easy to swap components
const electricEngine = new ElectricEngine();
const car2 = new Car(electricEngine, wheels); // Same car, different engine!

// ============================================
// 3. WHEN INHERITANCE BECOMES RIGID
// ============================================

/**
 * PROBLEM: Inheritance creates rigid hierarchies
 * 
 * Example: What if we need a Dog that can also fly?
 * - Can't inherit from both Dog and Bird
 * - Must create new class: FlyingDog
 * - Code duplication
 * - Violates DRY principle
 */

// ❌ BAD: Inheritance becomes rigid
class Bird extends Animal {
  fly() {
    console.log(`${this.name} is flying`);
  }
}

// Problem: What if we want a flying dog?
// Can't do: class FlyingDog extends Dog, Bird (multiple inheritance not allowed in JS)

class FlyingDog extends Dog {
  fly() {
    console.log(`${this.name} is flying`);
  }
}

// But what if we want a swimming dog? Another class!
class SwimmingDog extends Dog {
  swim() {
    console.log(`${this.name} is swimming`);
  }
}

// What about a flying, swimming dog? More classes!
class FlyingSwimmingDog extends Dog {
  fly() {
    console.log(`${this.name} is flying`);
  }

  swim() {
    console.log(`${this.name} is swimming`);
  }
}

// This becomes unmaintainable!

// ✅ GOOD: Use composition
// Behaviors as separate classes
class Flyable {
  fly() {
    console.log('Flying...');
  }
}

class Swimmable {
  swim() {
    console.log('Swimming...');
  }
}

class Walkable {
  walk() {
    console.log('Walking...');
  }
}

// Dog composes behaviors
class Dog {
  constructor(name, behaviors = []) {
    this.name = name;
    this.behaviors = behaviors;
  }

  performBehaviors() {
    this.behaviors.forEach(behavior => {
      if (behavior.fly) behavior.fly();
      if (behavior.swim) behavior.swim();
      if (behavior.walk) behavior.walk();
    });
  }
}

// Flexible: Mix and match behaviors
const regularDog = new Dog('Buddy', [new Walkable()]);
const flyingDog = new Dog('Super Buddy', [new Walkable(), new Flyable()]);
const swimmingDog = new Dog('Aqua Buddy', [new Walkable(), new Swimmable()]);
const superDog = new Dog('Super Aqua Buddy', [new Walkable(), new Flyable(), new Swimmable()]);

// ============================================
// 4. REAL-WORLD EXAMPLE: NOTIFICATION SYSTEM
// ============================================

// ❌ BAD: Using Inheritance
class Notification {
  send(message) {
    throw new Error('Method must be implemented');
  }
}

class EmailNotification extends Notification {
  send(message) {
    console.log(`Sending email: ${message}`);
  }
}

class SMSNotification extends Notification {
  send(message) {
    console.log(`Sending SMS: ${message}`);
  }
}

// Problem: What if we want to send both email AND SMS?
class EmailSMSNotification extends Notification {
  send(message) {
    console.log(`Sending email: ${message}`);
    console.log(`Sending SMS: ${message}`);
  }
}

// What about email + SMS + Push? More classes!

// ✅ GOOD: Using Composition
class EmailSender {
  send(message) {
    console.log(`Email: ${message}`);
  }
}

class SMSSender {
  send(message) {
    console.log(`SMS: ${message}`);
  }
}

class PushSender {
  send(message) {
    console.log(`Push: ${message}`);
  }
}

class NotificationService {
  constructor(senders = []) {
    this.senders = senders;
  }

  send(message) {
    this.senders.forEach(sender => sender.send(message));
  }

  addSender(sender) {
    this.senders.push(sender);
  }
}

// Flexible: Mix and match
const emailOnly = new NotificationService([new EmailSender()]);
const smsOnly = new NotificationService([new SMSSender()]);
const emailAndSMS = new NotificationService([new EmailSender(), new SMSSender()]);
const allChannels = new NotificationService([
  new EmailSender(),
  new SMSSender(),
  new PushSender()
]);

// Can even change at runtime!
const service = new NotificationService([new EmailSender()]);
service.send('Hello'); // Only email
service.addSender(new SMSSender());
service.send('Hello again'); // Email + SMS

// ============================================
// 5. WHEN TO USE INHERITANCE
// ============================================

/**
 * Use Inheritance When:
 * 1. Clear "is-a" relationship
 * 2. Shared behavior is significant
 * 3. Hierarchy is stable
 * 4. Polymorphism is needed
 * 5. Code reuse is primary goal
 */

// Good Inheritance Example: UI Components
class UIComponent {
  constructor(id) {
    this.id = id;
    this.visible = true;
  }

  render() {
    throw new Error('Must implement render');
  }

  show() {
    this.visible = true;
    this.render();
  }

  hide() {
    this.visible = false;
  }
}

class Button extends UIComponent {
  constructor(id, label) {
    super(id);
    this.label = label;
  }

  render() {
    console.log(`Rendering button: ${this.label}`);
  }

  click() {
    console.log(`Button ${this.id} clicked`);
  }
}

class Input extends UIComponent {
  constructor(id, placeholder) {
    super(id);
    this.placeholder = placeholder;
    this.value = '';
  }

  render() {
    console.log(`Rendering input: ${this.placeholder}`);
  }

  setValue(value) {
    this.value = value;
  }
}

// Clear hierarchy, shared behavior, stable structure

// ============================================
// 6. WHEN TO USE COMPOSITION
// ============================================

/**
 * Use Composition When:
 * 1. "Has-a" relationship
 * 2. Need flexibility
 * 3. Behavior changes at runtime
 * 4. Multiple behaviors needed
 * 5. Want to avoid deep hierarchies
 */

// Good Composition Example: Payment Processing
class PaymentValidator {
  validate(amount) {
    return amount > 0;
  }
}

class PaymentLogger {
  log(transaction) {
    console.log(`Transaction logged: ${JSON.stringify(transaction)}`);
  }
}

class PaymentNotifier {
  notify(user, message) {
    console.log(`Notifying ${user}: ${message}`);
  }
}

class PaymentProcessor {
  constructor(validator, logger, notifier) {
    this.validator = validator;
    this.logger = logger;
    this.notifier = notifier;
  }

  process(amount, user) {
    if (!this.validator.validate(amount)) {
      throw new Error('Invalid amount');
    }

    const transaction = { amount, user, timestamp: Date.now() };
    this.logger.log(transaction);
    this.notifier.notify(user, `Payment of $${amount} processed`);
    
    return transaction;
  }
}

// Flexible: Can swap implementations
const processor = new PaymentProcessor(
  new PaymentValidator(),
  new PaymentLogger(),
  new PaymentNotifier()
);

// ============================================
// 7. COMPARISON TABLE
// ============================================

/**
 * INHERITANCE vs COMPOSITION
 * 
 * Inheritance:
 * - Is-a relationship
 * - Compile-time relationship
 * - Static behavior
 * - Tight coupling
 * - Less flexible
 * - Good for: Stable hierarchies, code reuse
 * 
 * Composition:
 * - Has-a relationship
 * - Runtime relationship
 * - Dynamic behavior
 * - Loose coupling
 * - More flexible
 * - Good for: Changing requirements, multiple behaviors
 */

// ============================================
// 8. DESIGN PATTERN: STRATEGY WITH COMPOSITION
// ============================================

// Strategy pattern using composition
class SortStrategy {
  sort(array) {
    throw new Error('Method must be implemented');
  }
}

class BubbleSort extends SortStrategy {
  sort(array) {
    console.log('Using bubble sort');
    return [...array].sort((a, b) => a - b);
  }
}

class QuickSort extends SortStrategy {
  sort(array) {
    console.log('Using quick sort');
    return [...array].sort((a, b) => a - b);
  }
}

class Sorter {
  constructor(strategy) {
    // Composition: Sorter HAS-A SortStrategy
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  sort(array) {
    return this.strategy.sort(array);
  }
}

// Usage - can change strategy at runtime!
const sorter = new Sorter(new BubbleSort());
sorter.sort([3, 1, 4, 2]);

sorter.setStrategy(new QuickSort());
sorter.sort([3, 1, 4, 2]);

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Inheritance: Is-a relationship, compile-time, less flexible
 * 2. Composition: Has-a relationship, runtime, more flexible
 * 3. Favor Composition: More flexible, less coupling
 * 4. Use Inheritance: When hierarchy is clear and stable
 * 5. Use Composition: When behavior needs to change
 * 
 * BEST PRACTICES:
 * - Prefer composition over inheritance
 * - Use inheritance for clear hierarchies
 * - Use composition for flexibility
 * - Combine both when appropriate
 * - Avoid deep inheritance hierarchies
 * 
 * SDE-1 FOCUS:
 * - Understand has-a vs is-a
 * - Know when inheritance becomes rigid
 * - Apply composition in design problems
 * - Explain trade-offs
 */

export {
  Animal,
  Dog,
  Cat,
  Engine,
  Wheels,
  Car,
  Flyable,
  Swimmable,
  Walkable,
  NotificationService,
  EmailSender,
  SMSSender,
  PushSender,
  UIComponent,
  Button,
  Input,
  PaymentProcessor,
  PaymentValidator,
  PaymentLogger,
  PaymentNotifier,
  Sorter,
  BubbleSort,
  QuickSort
};
