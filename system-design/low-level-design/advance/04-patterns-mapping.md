# Design Patterns Mapping Guide

## 📚 Quick Reference: Problem → Pattern

This guide maps common problems to appropriate design patterns for SDE-1 interviews.

---

## Problem → Pattern Mapping

| Problem | Pattern | Why |
|---------|--------|-----|
| **Multiple payment types** | Strategy | Different algorithms (payment methods) that are interchangeable |
| **Single config/logger** | Singleton | Only one instance needed globally |
| **Object creation** | Factory | Hide creation logic, easy to extend |
| **Event system** | Observer | One subject, many observers (one-to-many) |
| **Feature extension** | Decorator | Add behavior without modifying class |
| **Third-party integration** | Adapter | Make incompatible interfaces work together |
| **Undo/Redo** | Command | Encapsulate operations for undo capability |
| **State changes** | State | Behavior changes based on state |
| **Request processing** | Chain of Responsibility | Multiple handlers process request |
| **Complex object creation** | Builder | Step-by-step construction |
| **Lazy loading** | Proxy | Load expensive resources on demand |
| **Simplify complex API** | Facade | Provide simple interface to complex system |

---

## Detailed Mapping

### 1. Payment System → Strategy Pattern

**Problem:** Support multiple payment methods (Credit Card, PayPal, Crypto)

**Solution:** Strategy Pattern

```javascript
// Different payment strategies
class PaymentStrategy { ... }
class CreditCardStrategy extends PaymentStrategy { ... }
class PayPalStrategy extends PaymentStrategy { ... }

// Context uses strategy
class PaymentProcessor {
  constructor(strategy) {
    this.strategy = strategy;
  }
  processPayment(amount) {
    return this.strategy.pay(amount);
  }
}
```

**Why Strategy?**
- Algorithms are interchangeable
- Easy to add new payment methods
- Runtime selection
- Follows Open/Closed Principle

---

### 2. Logger/Config → Singleton Pattern

**Problem:** Need single instance of logger or configuration manager

**Solution:** Singleton Pattern

```javascript
class Logger {
  static instance = null;
  constructor() {
    if (Logger.instance) {
      return Logger.instance;
    }
    Logger.instance = this;
  }
}
```

**Why Singleton?**
- Only one instance needed
- Global access point
- Shared state
- Resource management

---

### 3. Object Creation → Factory Pattern

**Problem:** Create objects without exposing creation logic

**Solution:** Factory Pattern

```javascript
class PaymentFactory {
  static create(type) {
    switch(type) {
      case 'creditcard': return new CreditCardPayment();
      case 'paypal': return new PayPalPayment();
      default: throw new Error('Unknown type');
    }
  }
}
```

**Why Factory?**
- Centralized creation
- Easy to extend
- Hide complexity
- Loose coupling

---

### 4. Event System → Observer Pattern

**Problem:** Notify multiple objects when event occurs

**Solution:** Observer Pattern

```javascript
class Subject {
  attach(observer) { ... }
  notify(data) { ... }
}

class Observer {
  update(data) { ... }
}
```

**Why Observer?**
- One-to-many dependency
- Loose coupling
- Event-driven architecture
- Easy to add/remove observers

---

### 5. Feature Extension → Decorator Pattern

**Problem:** Add features to objects without modifying class

**Solution:** Decorator Pattern

```javascript
class Pizza { ... }
class Cheese extends PizzaDecorator { ... }
class Pepperoni extends PizzaDecorator { ... }

let pizza = new Pizza();
pizza = new Cheese(pizza);
pizza = new Pepperoni(pizza);
```

**Why Decorator?**
- Add behavior dynamically
- Compose features
- Follows Open/Closed Principle
- Flexible combinations

---

### 6. Third-Party Integration → Adapter Pattern

**Problem:** Integrate incompatible third-party library

**Solution:** Adapter Pattern

```javascript
class OldAPI { ... }
class NewAPI { ... }

class Adapter {
  constructor(oldAPI) {
    this.oldAPI = oldAPI;
  }
  newMethod() {
    // Adapt old API to new interface
    return this.oldAPI.oldMethod();
  }
}
```

**Why Adapter?**
- Makes incompatible interfaces work
- Wraps legacy code
- Integrates third-party libraries
- Maintains existing code

---

### 7. Undo/Redo → Command Pattern

**Problem:** Need undo/redo functionality

**Solution:** Command Pattern

```javascript
class Command {
  execute() { ... }
  undo() { ... }
}

class Invoker {
  execute(command) {
    command.execute();
    this.history.push(command);
  }
  undo() {
    const command = this.history.pop();
    command.undo();
  }
}
```

**Why Command?**
- Encapsulates operations
- Enables undo/redo
- Queue operations
- Macro recording

---

## Interview Scenarios

### Scenario 1: Design Payment System

**Patterns Needed:**
- Strategy (payment methods)
- Factory (create payment methods)
- Singleton (payment gateway connection)

**Approach:**
1. Identify payment types → Strategy
2. Create payment objects → Factory
3. Single gateway connection → Singleton

---

### Scenario 2: Design Notification System

**Patterns Needed:**
- Observer (notify subscribers)
- Factory (create notifications)
- Strategy (different notification channels)

**Approach:**
1. Subject-Observer for event notifications
2. Factory for creating notification types
3. Strategy for different channels (email, SMS, push)

---

### Scenario 3: Design Middleware System

**Patterns Needed:**
- Chain of Responsibility (middleware chain)
- Decorator (add middleware layers)

**Approach:**
1. Chain handlers for request processing
2. Decorate with additional functionality

---

## Decision Tree

```
Need single instance?
  Yes → Singleton

Need to create objects?
  Yes → Factory or Builder
    Simple creation? → Factory
    Complex construction? → Builder

Need different algorithms?
  Yes → Strategy

Need to notify multiple objects?
  Yes → Observer

Need to add features dynamically?
  Yes → Decorator

Need to integrate incompatible code?
  Yes → Adapter

Need undo/redo?
  Yes → Command

Need behavior based on state?
  Yes → State Pattern
```

---

## Common Combinations

### Payment System
- **Strategy** (payment methods)
- **Factory** (create payment processors)
- **Singleton** (payment gateway)

### Notification System
- **Observer** (event notifications)
- **Factory** (create notifications)
- **Strategy** (notification channels)

### Middleware System
- **Chain of Responsibility** (request chain)
- **Decorator** (add layers)

### E-commerce System
- **Factory** (create products)
- **Strategy** (pricing strategies)
- **Observer** (inventory updates)
- **Command** (order processing)

---

## Anti-Patterns to Avoid

### ❌ Overusing Singleton
- Use only when truly one instance needed
- Consider dependency injection instead

### ❌ Pattern for Everything
- Don't force patterns
- Use when they solve real problems

### ❌ Complex Patterns for Simple Problems
- Keep it simple
- Patterns add complexity

---

## Summary

**Key Patterns for SDE-1:**
1. **Singleton** - One instance
2. **Factory** - Object creation
3. **Strategy** - Interchangeable algorithms
4. **Observer** - Event notifications
5. **Decorator** - Add behavior
6. **Adapter** - Integrate incompatible code

**Decision Process:**
1. Understand problem
2. Identify pattern needs
3. Apply appropriate pattern(s)
4. Keep it simple
5. Explain trade-offs

---

**Next Steps:**
- Practice [Common LLD Problems](./../problems/)
- Review [Pattern Examples](./01-creational-patterns.js)
- Study [Interview Guide](./../README.md)
