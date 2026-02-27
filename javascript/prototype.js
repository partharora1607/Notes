/**
 * ============================================
 * PROTOTYPE - Complete Guide to JavaScript Prototypes
 * ============================================
 * 
 * JavaScript uses prototype-based inheritance. Every object has a prototype,
 * and objects inherit properties and methods from their prototype chain.
 */

// ============================================
// 1. UNDERSTANDING PROTOTYPES
// ============================================

// Every function has a prototype property
function Person(name) {
  this.name = name;
}

// Add method to prototype
Person.prototype.greet = function() {
  return `Hello, I'm ${this.name}`;
};

const person1 = new Person('John');
console.log('--- Prototype Basics ---');
console.log('Person greet:', person1.greet()); // Inherited from prototype

// Check prototype
console.log('Prototype:', Object.getPrototypeOf(person1) === Person.prototype); // true
console.log('Constructor:', person1.constructor === Person); // true

// ============================================
// 2. PROTOTYPE CHAIN
// ============================================

// Create object
const obj = { a: 1 };

// Prototype chain: obj -> Object.prototype -> null
console.log('\n--- Prototype Chain ---');
console.log('obj prototype:', Object.getPrototypeOf(obj) === Object.prototype); // true
console.log('Object.prototype prototype:', Object.getPrototypeOf(Object.prototype)); // null

// Check if property exists in prototype chain
console.log('hasOwnProperty in chain?', 'hasOwnProperty' in obj); // true
console.log('hasOwnProperty own?', obj.hasOwnProperty('hasOwnProperty')); // false

// ============================================
// 3. ADDING METHODS TO PROTOTYPE
// ============================================

function Calculator() {
  this.value = 0;
}

// Add methods to prototype
Calculator.prototype.add = function(num) {
  this.value += num;
  return this;
};

Calculator.prototype.subtract = function(num) {
  this.value -= num;
  return this;
};

Calculator.prototype.getResult = function() {
  return this.value;
};

const calc = new Calculator();
calc.add(10).subtract(3);
console.log('\n--- Prototype Methods ---');
console.log('Calculator result:', calc.getResult()); // 7

// ============================================
// 4. PROTOTYPE INHERITANCE
// ============================================

// Parent constructor
function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function() {
  return `${this.name} makes a sound`;
};

// Child constructor
function Dog(name, breed) {
  Animal.call(this, name); // Call parent constructor
  this.breed = breed;
}

// Set up inheritance
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog; // Fix constructor reference

// Add child-specific method
Dog.prototype.bark = function() {
  return `${this.name} barks`;
};

// Override parent method
Dog.prototype.speak = function() {
  return `${this.name} barks`;
};

const dog = new Dog('Buddy', 'Golden Retriever');
console.log('\n--- Prototype Inheritance ---');
console.log('Dog speak:', dog.speak()); // Overridden method
console.log('Dog bark:', dog.bark()); // New method
console.log('Is instance of Dog?', dog instanceof Dog); // true
console.log('Is instance of Animal?', dog instanceof Animal); // true

// ============================================
// 5. OBJECT.CREATE() FOR INHERITANCE
// ============================================

// Create object with specific prototype
const animalPrototype = {
  speak() {
    return `${this.name} makes a sound`;
  },
  init(name) {
    this.name = name;
    return this;
  }
};

// Create object inheriting from prototype
const cat = Object.create(animalPrototype).init('Whiskers');
console.log('\n--- Object.create() ---');
console.log('Cat speak:', cat.speak());

// Create another object
const bird = Object.create(animalPrototype);
bird.name = 'Tweety';
console.log('Bird speak:', bird.speak());

// ============================================
// 6. PROTOTYPE VS INSTANCE PROPERTIES
// ============================================

function Counter() {
  // Instance property (each instance has its own)
  this.count = 0;
}

// Prototype property (shared by all instances)
Counter.prototype.step = 1;

Counter.prototype.increment = function() {
  this.count += this.step;
};

const counter1 = new Counter();
const counter2 = new Counter();

counter1.increment();
counter2.increment();

console.log('\n--- Prototype vs Instance ---');
console.log('Counter1 count:', counter1.count); // 1
console.log('Counter2 count:', counter2.count); // 1
console.log('Shared step:', counter1.step === counter2.step); // true

// Modify prototype property (affects all instances)
Counter.prototype.step = 2;
console.log('Counter1 step:', counter1.step); // 2
console.log('Counter2 step:', counter2.step); // 2

// ============================================
// 7. CHECKING PROTOTYPE PROPERTIES
// ============================================

function Test() {
  this.instanceProp = 'instance';
}

Test.prototype.prototypeProp = 'prototype';

const test = new Test();

console.log('\n--- Checking Properties ---');
console.log('hasOwnProperty instanceProp:', test.hasOwnProperty('instanceProp')); // true
console.log('hasOwnProperty prototypeProp:', test.hasOwnProperty('prototypeProp')); // false
console.log('in operator instanceProp:', 'instanceProp' in test); // true
console.log('in operator prototypeProp:', 'prototypeProp' in test); // true

// Get own property names
console.log('Own properties:', Object.getOwnPropertyNames(test)); // ['instanceProp']

// Get all properties (including prototype)
console.log('All properties:', Object.keys(test)); // ['instanceProp'] (only enumerable own)

// ============================================
// 8. MODIFYING PROTOTOTYPE
// ============================================

// Add method to built-in prototype (not recommended, but possible)
Array.prototype.last = function() {
  return this[this.length - 1];
};

const arr = [1, 2, 3, 4, 5];
console.log('\n--- Modifying Prototype ---');
console.log('Array last:', arr.last()); // 5

// Check if method exists
console.log('Has last method?', 'last' in arr); // true

// ============================================
// 9. PROTOTYPE CHAIN TRAVERSAL
// ============================================

function Grandparent() {}
Grandparent.prototype.grandparentMethod = function() {
  return 'Grandparent';
};

function Parent() {}
Parent.prototype = Object.create(Grandparent.prototype);
Parent.prototype.parentMethod = function() {
  return 'Parent';
};

function Child() {}
Child.prototype = Object.create(Parent.prototype);
Child.prototype.childMethod = function() {
  return 'Child';
};

const child = new Child();

console.log('\n--- Prototype Chain Traversal ---');
console.log('Child method:', child.childMethod()); // 'Child'
console.log('Parent method:', child.parentMethod()); // 'Parent'
console.log('Grandparent method:', child.grandparentMethod()); // 'Grandparent'

// Check prototype chain
console.log('Is Child?', child instanceof Child); // true
console.log('Is Parent?', child instanceof Parent); // true
console.log('Is Grandparent?', child instanceof Grandparent); // true

// ============================================
// 10. PROTOTYPE AND CLASSES
// ============================================

// Classes are syntactic sugar over prototypes
class PersonClass {
  constructor(name) {
    this.name = name;
  }

  greet() {
    return `Hello, ${this.name}`;
  }
}

// Equivalent prototype code
function PersonFunction(name) {
  this.name = name;
}

PersonFunction.prototype.greet = function() {
  return `Hello, ${this.name}`;
};

console.log('\n--- Prototype and Classes ---');
const classPerson = new PersonClass('John');
const funcPerson = new PersonFunction('Jane');

console.log('Class person:', classPerson.greet());
console.log('Function person:', funcPerson.greet());
console.log('Same prototype structure?', 
  Object.getPrototypeOf(classPerson).hasOwnProperty('greet')); // true

// ============================================
// 11. MIXINS WITH PROTOTYPES
// ============================================

// Mixin objects
const CanFly = {
  fly() {
    return `${this.name} is flying`;
  }
};

const CanSwim = {
  swim() {
    return `${this.name} is swimming`;
  }
};

// Apply mixins to prototype
function Duck(name) {
  this.name = name;
}

Object.assign(Duck.prototype, CanFly, CanSwim);

const duck = new Duck('Donald');
console.log('\n--- Mixins ---');
console.log('Duck fly:', duck.fly());
console.log('Duck swim:', duck.swim());

// ============================================
// 12. PROTOTYPE METHODS
// ============================================

function Example() {
  this.prop = 'value';
}

Example.prototype.method = function() {
  return 'method';
};

const ex = new Example();

console.log('\n--- Prototype Methods ---');

// Object.getPrototypeOf() - Get prototype
console.log('Prototype:', Object.getPrototypeOf(ex) === Example.prototype); // true

// Object.setPrototypeOf() - Set prototype (not recommended, use Object.create)
const newProto = { newMethod: () => 'new method' };
Object.setPrototypeOf(ex, newProto);
console.log('New method:', ex.newMethod()); // 'new method'

// Object.isPrototypeOf() - Check if object is prototype
console.log('Is prototype?', Example.prototype.isPrototypeOf(ex)); // false (changed)

// ============================================
// 13. PRACTICAL EXAMPLES
// ============================================

// Example 1: Custom Array methods
function CustomArray() {
  Array.apply(this, arguments);
}

CustomArray.prototype = Object.create(Array.prototype);
CustomArray.prototype.constructor = CustomArray;

CustomArray.prototype.sum = function() {
  return this.reduce((acc, val) => acc + val, 0);
};

CustomArray.prototype.average = function() {
  return this.length > 0 ? this.sum() / this.length : 0;
};

const customArr = new CustomArray(1, 2, 3, 4, 5);
console.log('\n--- Practical Examples ---');
console.log('Custom array sum:', customArr.sum()); // 15
console.log('Custom array average:', customArr.average()); // 3

// Example 2: Plugin system
function Plugin(name) {
  this.name = name;
  this.hooks = {};
}

Plugin.prototype.on = function(event, callback) {
  if (!this.hooks[event]) {
    this.hooks[event] = [];
  }
  this.hooks[event].push(callback);
};

Plugin.prototype.emit = function(event, data) {
  if (this.hooks[event]) {
    this.hooks[event].forEach(callback => callback(data));
  }
};

const plugin = new Plugin('MyPlugin');
plugin.on('init', (data) => console.log('Plugin initialized:', data));
plugin.emit('init', { version: '1.0' });

// Example 3: Event emitter with prototype
function EventEmitter() {
  this.events = {};
}

EventEmitter.prototype.on = function(event, listener) {
  if (!this.events[event]) {
    this.events[event] = [];
  }
  this.events[event].push(listener);
};

EventEmitter.prototype.emit = function(event, ...args) {
  if (this.events[event]) {
    this.events[event].forEach(listener => listener(...args));
  }
};

EventEmitter.prototype.off = function(event, listener) {
  if (this.events[event]) {
    this.events[event] = this.events[event].filter(l => l !== listener);
  }
};

const emitter = new EventEmitter();
emitter.on('greet', (name) => console.log(`Hello, ${name}!`));
emitter.emit('greet', 'John');

// ============================================
// 14. PROTOTYPE BEST PRACTICES
// ============================================

// Good: Add methods to prototype (shared)
function GoodExample() {
  this.data = [];
}

GoodExample.prototype.add = function(item) {
  this.data.push(item);
};

// Bad: Add methods in constructor (creates new function for each instance)
function BadExample() {
  this.data = [];
  this.add = function(item) { // Creates new function each time
    this.data.push(item);
  };
}

console.log('\n--- Best Practices ---');
const good1 = new GoodExample();
const good2 = new GoodExample();
console.log('Same add method?', good1.add === good2.add); // true (shared)

const bad1 = new BadExample();
const bad2 = new BadExample();
console.log('Same add method?', bad1.add === bad2.add); // false (different functions)

// ============================================
// SUMMARY
// ============================================
/*
Key Prototype Concepts:

1. Every object has a prototype
   - Accessed via Object.getPrototypeOf() or __proto__
   - Prototype chain ends at null

2. Function.prototype
   - Functions have a prototype property
   - Used when function is called with 'new'
   - Instance inherits from constructor.prototype

3. Inheritance
   - Object.create() - Create with specific prototype
   - Child.prototype = Object.create(Parent.prototype)
   - Child.prototype.constructor = Child

4. Property Lookup
   - First checks instance
   - Then checks prototype chain
   - Continues up chain until found or null

5. Methods
   - Object.getPrototypeOf() - Get prototype
   - Object.setPrototypeOf() - Set prototype
   - Object.isPrototypeOf() - Check if prototype
   - hasOwnProperty() - Check own property
   - 'in' operator - Check in prototype chain

6. Best Practices
   - Add methods to prototype (shared)
   - Don't add methods in constructor
   - Use Object.create() for inheritance
   - Fix constructor reference after inheritance
   - Avoid modifying built-in prototypes

Important Notes:
- Prototypes are shared (memory efficient)
- Instance properties are unique per object
- Prototype chain enables inheritance
- Classes are syntactic sugar over prototypes
- instanceof checks prototype chain
*/
