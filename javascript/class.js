/**
 * ============================================
 * CLASS - Complete Guide to JavaScript Classes
 * ============================================
 *
 * Classes are syntactic sugar over JavaScript's prototype-based inheritance.
 * They provide a cleaner way to create objects and handle inheritance.
 */

// ============================================
// 1. BASIC CLASS DECLARATION
// ============================================

// ❌ This is NOT valid JavaScript like C++/Java
// class Person {
//   var name;
//   var age;
// }

class Person {
  // we can do / skip declaration as well, JS automatically handles it.
  name; // optional
  age; // optional
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello, I'm ${this.name} and I'm ${this.age} years old`;
  }

  getInfo() {
    return `${this.name} (${this.age})`;
  }
}

const person1 = new Person("John", 30);
console.log("--- Basic Class ---");
console.log("Person:", person1);
console.log("Greet:", person1.greet());
console.log("Info:", person1.getInfo());

// ============================================
// 2. CLASS EXPRESSIONS
// ============================================

// Named class expression
const AnimalExpression = class AnimalClass {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return `${this.name} makes a sound`;
  }
};

const dog = new AnimalExpression("Dog");
console.log("\n--- Class Expression ---");
console.log("Animal:", dog.speak());

// Anonymous class expression
const Vehicle = class {
  constructor(type) {
    this.type = type;
  }
};

// ============================================
// 3. STATIC METHODS
// ============================================

class MathUtils {
  // Static method

  // A static method is a method that belongs to the class itself,
  // 👉 NOT to the objects (instances) created from that class.
  // why Needed ? :-
  // Ans : Does this behavior depend on one person or on the idea of Person?

  static add(a, b) {
    return a + b;
  }

  static multiply(a, b) {
    return a * b;
  }

  // Instance method
  subtract(a, b) {
    return a - b;
  }
}

console.log("\n--- Static Methods ---");
console.log("Static add:", MathUtils.add(5, 3)); // 8
console.log("Static multiply:", MathUtils.multiply(5, 3)); // 15

// Cannot call static method on instance
const math = new MathUtils();
console.log("Instance subtract:", math.subtract(10, 3)); // 7
// math.add(1, 2); // Error: math.add is not a function

// ============================================
// 4. STATIC PROPERTIES
// ============================================

class Counter {
  // Static property

  // A static property is a variable that belongs to the class itself,
  // not to objects created from that class.

  // Core question: why do we need them?
  // Because some data should be shared, not duplicated per object. - Avoid wasting memory, Shared configuration

  static count = 0;

  // Instance property
  instanceCount = 0;

  constructor() {
    Counter.count++;
    this.instanceCount = Counter.count;
  }

  static getCount() {
    return Counter.count;
  }
}

const c1 = new Counter();
const c2 = new Counter();
const c3 = new Counter();

console.log("\n--- Static Properties ---");
console.log("Static count:", Counter.getCount()); // 3
console.log("Instance 1 count:", c1.instanceCount); // 1
console.log("Instance 2 count:", c2.instanceCount); // 2

// ============================================
// 5. GETTERS AND SETTERS
// ============================================

class Rectangle {
  constructor(width, height) {
    this._width = width;
    this._height = height;
  }

  // Getter
  get area() {
    return this._width * this._height;
  }

  // Setter
  set width(value) {
    if (value > 0) {
      this._width = value;
    } else {
      // thorw - "fail fast", throw = don’t hide bugs, fail fast
      throw new Error("Width must be positive");
    }
  }

  get width() {
    return this._width;
  }

  set height(value) {
    if (value > 0) {
      this._height = value;
    } else {
      throw new Error("Height must be positive");
    }
  }

  get height() {
    return this._height;
  }
}

// Getters and setter behave like a property instead of a method being called.

const rect = new Rectangle(5, 10);
console.log("\n--- Getters and Setters ---");
console.log("Area:", rect.area); // 50 (using getter)
rect.width = 8; // Using setter
console.log("New area:", rect.area); // 80

// ============================================
// 6. PRIVATE FIELDS (ES2022)
// ============================================

class BankAccount {
  // Private field (must be declared)
  #balance = 0;
  #accountNumber;

  constructor(accountNumber, initialBalance = 0) {
    this.#accountNumber = accountNumber;
    this.#balance = initialBalance;
  }

  // Public method accessing private field
  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      return this.#balance;
    }
    throw new Error("Amount must be positive");
  }

  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
      return this.#balance;
    }
    throw new Error("Invalid amount");
  }

  getBalance() {
    return this.#balance;
  }

  getAccountNumber() {
    return this.#accountNumber;
  }
}

const account = new BankAccount("12345", 1000);
console.log("\n--- Private Fields ---");
console.log("Balance:", account.getBalance()); // 1000
account.deposit(500);
console.log("Balance after deposit:", account.getBalance()); // 1500
// console.log(account.#balance); // Error: Private field

// ============================================
// 7. INHERITANCE
// ============================================

// Parent class
class Animal {
  constructor(name, species) {
    this.name = name;
    this.species = species;
  }

  speak() {
    return `${this.name} makes a sound`;
  }

  getInfo() {
    return `${this.name} is a ${this.species}`;
  }
}

// Child class (extends)
class Dog extends Animal {
  constructor(name, breed) {
    super(name, "dog"); // Call parent constructor
    this.breed = breed;
  }

  // Override parent method
  speak() {
    return `${this.name} barks`;
  }

  // New method
  fetch() {
    return `${this.name} fetches the ball`;
  }
}

const myDog = new Dog("Buddy", "Golden Retriever");
console.log("\n--- Inheritance ---");
console.log("Dog speak:", myDog.speak()); // Overridden method
console.log("Dog info:", myDog.getInfo()); // Inherited method
console.log("Dog fetch:", myDog.fetch()); // New method

// ============================================
// 8. SUPER KEYWORD
// ============================================

class Shape {
  constructor(color) {
    this.color = color;
  }

  getColor() {
    return this.color;
  }

  getArea() {
    return 0;
  }
}

class Circle extends Shape {
  constructor(color, radius) {
    super(color); // Call parent constructor
    this.radius = radius;
  }

  getArea() {
    return Math.PI * this.radius ** 2;
  }

  // Call parent method
  getInfo() {
    return `${super.getColor()} circle with area ${this.getArea()}`;
  }
}

const circle = new Circle("red", 5);
console.log("\n--- Super Keyword ---");
console.log("Circle info:", circle.getInfo());

// ============================================
// 9. METHOD OVERRIDING
// ============================================

class Parent {
  method() {
    return "Parent method";
  }
}

class Child extends Parent {
  // Override parent method
  method() {
    return "Child method";
  }

  // Call parent method
  parentMethod() {
    return super.method();
  }
}

const child = new Child();
console.log("\n--- Method Overriding ---");
console.log("Child method:", child.method()); // 'Child method'
console.log("Parent method:", child.parentMethod()); // 'Parent method'

// ============================================
// 10. ABSTRACT CLASSES (Simulated)
// ============================================

// JavaScript doesn't have abstract classes, but we can simulate them
class AbstractShape {
  constructor() {
    if (this.constructor === AbstractShape) {
      throw new Error("Cannot instantiate abstract class");
    }
  }

  // Abstract method (must be overridden)
  getArea() {
    throw new Error("getArea() must be implemented");
  }

  // Concrete method
  getType() {
    return "shape";
  }
}

class Square extends AbstractShape {
  constructor(side) {
    super();
    this.side = side;
  }

  getArea() {
    return this.side ** 2;
  }
}

const square = new Square(5);
console.log("\n--- Abstract Classes ---");
console.log("Square area:", square.getArea()); // 25

// ============================================
// 11. MIXINS (Multiple Inheritance Simulation)
// ============================================

// Mixin functions
const CanFly = {
  fly() {
    return `${this.name} is flying`;
  },
};

const CanSwim = {
  swim() {
    return `${this.name} is swimming`;
  },
};

// Function to apply mixins
function applyMixins(targetClass, ...mixins) {
  mixins.forEach((mixin) => {
    Object.assign(targetClass.prototype, mixin);
  });
}

class Duck {
  constructor(name) {
    this.name = name;
  }
}

applyMixins(Duck, CanFly, CanSwim);

const duck = new Duck("Donald");
console.log("\n--- Mixins ---");
console.log("Duck fly:", duck.fly());
console.log("Duck swim:", duck.swim());

// ============================================
// 12. CLASS COMPUTED PROPERTIES
// ============================================

const methodName = "dynamicMethod";

class DynamicClass {
  [methodName]() {
    return "This is a dynamic method";
  }

  static [methodName]() {
    return "This is a static dynamic method";
  }
}

const dynamic = new DynamicClass();
console.log("\n--- Computed Properties ---");
console.log("Dynamic method:", dynamic[methodName]());
console.log("Static dynamic:", DynamicClass[methodName]());

// ============================================
// 13. INSTANCEOF OPERATOR
// ============================================

class ParentClass {}
class ChildClass extends ParentClass {}

const parent = new ParentClass();
const childClassInstance = new ChildClass();

console.log("\n--- Instanceof ---");
console.log("parent instanceof ParentClass:", parent instanceof ParentClass); // true
console.log(
  "child instanceof ChildClass:",
  childClassInstance instanceof ChildClass,
); // true
console.log(
  "child instanceof ParentClass:",
  childClassInstance instanceof ParentClass,
); // true
console.log("parent instanceof ChildClass:", parent instanceof ChildClass); // false

// ============================================
// 14. PRACTICAL EXAMPLES
// ============================================

// Example 1: Event Emitter
class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }

  emit(event, data) {
    if (this.events[event]) {
      this.events[event].forEach((callback) => callback(data));
    }
  }

  off(event, callback) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter((cb) => cb !== callback);
    }
  }
}

const emitter = new EventEmitter();
emitter.on("greet", (name) => console.log(`Hello, ${name}!`));
console.log("\n--- Practical Examples ---");
emitter.emit("greet", "John");

// Example 2: Stack data structure
class Stack {
  constructor() {
    this.items = [];
  }

  push(item) {
    this.items.push(item);
  }

  pop() {
    return this.items.pop();
  }

  peek() {
    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }
}

const stack = new Stack();
stack.push(1);
stack.push(2);
stack.push(3);
console.log("Stack pop:", stack.pop()); // 3
console.log("Stack peek:", stack.peek()); // 2

// Example 3: Singleton pattern
class Singleton {
  static instance = null;

  constructor() {
    if (Singleton.instance) {
      return Singleton.instance;
    }
    Singleton.instance = this;
    this.data = {};
  }

  static getInstance() {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }
}

const s1 = Singleton.getInstance();
const s2 = Singleton.getInstance();
console.log("Same instance?", s1 === s2); // true

// ============================================
// SUMMARY
// ============================================
/*
Key Class Features:

Declaration:
- class ClassName {} - Class declaration
- const Class = class {} - Class expression

Constructor:
- constructor() {} - Initialize instance

Methods:
- methodName() {} - Instance method
- static methodName() {} - Static method
- get property() {} - Getter
- set property() {} - Setter

Properties:
- this.property - Instance property
- static property - Static property
- #privateField - Private field (ES2022)

Inheritance:
- class Child extends Parent {} - Extend class
- super() - Call parent constructor
- super.method() - Call parent method

Important Notes:
- Classes are syntactic sugar over prototypes
- Classes are not hoisted (unlike functions)
- Methods are not enumerable
- Classes use strict mode by default
- Private fields start with #
- Static methods belong to class, not instance
- Use instanceof to check class type
*/
