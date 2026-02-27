# Low Level System Design (LLD) - Complete Guide

A comprehensive guide to Low Level System Design for SDE-1 interviews, covering SOLID principles, design patterns, class design, and common interview problems.

## 📚 Table of Contents

### Basics
1. [SOLID Principles](./basics/01-solid-principles.js) - SRP, OCP, LSP, ISP, DIP with examples
2. [Composition vs Inheritance](./basics/02-composition-vs-inheritance.js) - Has-a vs Is-a, when to use each
3. [Class Design](./basics/03-class-design.js) - Entities, fields, methods, access modifiers, immutability
4. [Relationships](./basics/04-relationships.js) - Association, Aggregation, Composition, Dependency
5. [Interfaces & Abstract Classes](./basics/05-interfaces-abstract-classes.js) - When to use, multiple inheritance

### Advanced
1. [Creational Patterns](./advance/01-creational-patterns.js) - Singleton, Factory, Abstract Factory, Builder
2. [Structural Patterns](./advance/02-structural-patterns.js) - Adapter, Decorator, Facade, Proxy
3. [Behavioral Patterns](./advance/03-behavioral-patterns.js) - Observer, Strategy, Command, State, Chain of Responsibility
4. [Patterns Mapping](./advance/04-patterns-mapping.md) - Problem → Pattern mapping guide

### Interview Problems
1. [Parking Lot](./problems/01-parking-lot.js) - Complete parking lot system design
2. [Elevator System](./problems/02-elevator-system.js) - Elevator control system
3. [BookMyShow](./problems/03-bookmyshow.js) - Movie booking system
4. [ATM](./problems/04-atm.js) - ATM machine system
5. [Library Management](./problems/05-library-management.js) - Library system with lending
6. [URL Shortener](./problems/06-url-shortener.js) - URL shortening service
7. [Shopping Cart](./problems/07-shopping-cart.js) - E-commerce shopping cart
8. [Rate Limiter](./problems/08-rate-limiter.js) - API rate limiting system

---

## 🎯 SDE-1 Interview Focus

### Must Know (⭐⭐⭐)

#### SOLID Principles
- **SRP (Single Responsibility)**: One class, one job
- **OCP (Open/Closed)**: Open for extension, closed for modification
- **DIP (Dependency Inversion)**: Depend on abstractions

#### Design Patterns
- **Singleton**: One instance (Logger, DB connection)
- **Factory**: Object creation
- **Strategy**: Interchangeable algorithms (Payment methods)
- **Observer**: Event notifications

#### Class Design
- Identify entities
- Fields vs methods
- Access modifiers
- Constructors
- Relationships

### Good to Know (⭐⭐)

- **LSP (Liskov Substitution)**: Subclasses must be substitutable
- **ISP (Interface Segregation)**: Small, specific interfaces
- **Composition vs Inheritance**: Favor composition
- **Adapter Pattern**: Integrate incompatible code
- **Decorator Pattern**: Add behavior dynamically

### Bonus (⭐)

- Abstract Factory
- Command Pattern
- State Pattern
- Chain of Responsibility
- Advanced relationships

---

## 📋 Interview Process

### 1. Clarify Requirements
- Ask questions about scope
- Identify entities and relationships
- Understand constraints
- Edge cases

### 2. Identify Entities
- Look for nouns in requirements
- Identify main objects
- Consider relationships

### 3. Define Relationships
- Association (uses-a)
- Aggregation (has-a, weak)
- Composition (has-a, strong)
- Dependency (temporary)

### 4. Apply Patterns
- Identify where patterns fit
- Don't force patterns
- Keep it simple

### 5. Write Clean Code
- Follow SOLID principles
- Use proper access modifiers
- Clear naming
- Handle edge cases

---

## 🔑 Key Concepts

### SOLID Principles

**S - Single Responsibility**
- Each class has one reason to change
- Example: User class should not handle email sending

**O - Open/Closed**
- Open for extension, closed for modification
- Example: Shape classes, add new shapes without changing AreaCalculator

**L - Liskov Substitution**
- Subclasses must be substitutable for base class
- Example: Square should not extend Rectangle if it violates LSP

**I - Interface Segregation**
- Small, specific interfaces
- Example: Separate Workable, Eatable, Sleepable interfaces

**D - Dependency Inversion**
- Depend on abstractions, not concretions
- Example: PaymentService depends on PaymentMethod interface

### Design Patterns

**Creational:**
- Singleton: One instance
- Factory: Object creation
- Builder: Complex construction

**Structural:**
- Adapter: Incompatible interfaces
- Decorator: Add behavior
- Facade: Simplify complex system

**Behavioral:**
- Observer: Event notifications
- Strategy: Interchangeable algorithms
- Command: Encapsulate requests

### Relationships

**Association:** Uses-a, both independent
**Aggregation:** Has-a (weak), part can exist alone
**Composition:** Has-a (strong), part cannot exist alone
**Dependency:** Uses (temporary), through parameters

---

## 💡 Best Practices

### Class Design
- ✅ Single responsibility
- ✅ Private fields, public methods
- ✅ Validate in constructors
- ✅ Immutable when possible
- ❌ God objects
- ❌ Public fields

### Patterns
- ✅ Use when they solve problems
- ✅ Keep it simple
- ✅ Explain trade-offs
- ❌ Overuse patterns
- ❌ Force patterns

### Code Quality
- ✅ Clear naming
- ✅ Handle edge cases
- ✅ Proper error handling
- ✅ Comments for complex logic
- ❌ Premature optimization
- ❌ Over-engineering

---

## 🎓 Common Interview Questions

### SOLID Principles
1. Explain SRP with an example
2. How does OCP help in maintaining code?
3. What is Dependency Inversion? Why is it important?
4. When would you use LSP?
5. How does ISP prevent fat interfaces?

### Design Patterns
1. When not to use Singleton?
2. Factory vs Strategy pattern?
3. How does Observer pattern work?
4. When to use Decorator?
5. Adapter vs Facade pattern?

### Class Design
1. How do you identify entities?
2. When to use composition vs inheritance?
3. How to design immutable objects?
4. What are access modifiers? When to use each?
5. How to handle relationships between classes?

### Problem Solving
1. Design Parking Lot system
2. Design Elevator system
3. Design BookMyShow
4. Design ATM
5. Design Library Management System

---

## 📖 Study Plan

### Week 1: Fundamentals
- Day 1-2: SOLID Principles
- Day 3-4: Class Design & Relationships
- Day 5-7: Composition vs Inheritance

### Week 2: Design Patterns
- Day 1-2: Creational Patterns
- Day 3-4: Structural Patterns
- Day 5-7: Behavioral Patterns

### Week 3: Practice Problems
- Day 1-2: Parking Lot, Elevator
- Day 3-4: BookMyShow, ATM
- Day 5-7: Library, URL Shortener, Shopping Cart, Rate Limiter

### Week 4: Review & Mock Interviews
- Review all concepts
- Practice explaining solutions
- Mock interviews

---

## 🔗 Additional Resources

- [Design Patterns: Elements of Reusable Object-Oriented Software](https://en.wikipedia.org/wiki/Design_Patterns)
- [Clean Code by Robert C. Martin](https://www.amazon.com/Clean-Code-Handbook-Software-Craftsmanship/dp/0132350882)
- [Refactoring Guru - Design Patterns](https://refactoring.guru/design-patterns)
- [System Design Primer](https://github.com/donnemartin/system-design-primer)

---

## ✅ Checklist for Interviews

### Before Interview
- [ ] Review SOLID principles
- [ ] Know key design patterns
- [ ] Practice 2-3 problems
- [ ] Understand relationships
- [ ] Review class design concepts

### During Interview
- [ ] Clarify requirements
- [ ] Identify entities
- [ ] Define relationships
- [ ] Apply appropriate patterns
- [ ] Write clean code
- [ ] Handle edge cases
- [ ] Explain your design

### After Interview
- [ ] Reflect on feedback
- [ ] Identify gaps
- [ ] Practice more problems
- [ ] Review concepts

---

**Happy Learning! 🚀**
