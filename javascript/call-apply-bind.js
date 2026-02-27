/**
 * ============================================
 * CALL, APPLY, AND BIND - Complete Guide
 * ============================================
 * 
 * These methods allow you to control the 'this' context of functions
 * and pass arguments in different ways.
 */

// ============================================
// 1. UNDERSTANDING 'THIS'
// ============================================

// 'this' depends on how function is called
const obj = {
  name: 'John',
  greet: function() {
    return `Hello, I'm ${this.name}`;
  }
};

console.log('--- Understanding This ---');
console.log('Regular call:', obj.greet()); // 'Hello, I'm John'

// 'this' is lost when function is extracted
const greetFunc = obj.greet;
console.log('Extracted function:', greetFunc()); // 'Hello, I'm undefined'

// ============================================
// 2. CALL METHOD
// ============================================

// call() - Calls function with specified 'this' and arguments
function introduce(greeting, punctuation) {
  return `${greeting}, I'm ${this.name}${punctuation}`;
}

const person1 = { name: 'John' };
const person2 = { name: 'Jane' };

console.log('\n--- Call Method ---');
console.log('Call with person1:', introduce.call(person1, 'Hi', '!'));
console.log('Call with person2:', introduce.call(person2, 'Hello', '.'));

// call() with no arguments
function getName() {
  return this.name;
}

console.log('Call no args:', getName.call(person1)); // 'John'

// call() with array-like object
function sum() {
  return Array.from(arguments).reduce((acc, num) => acc + num, 0);
}

console.log('Call with arguments:', sum.call(null, 1, 2, 3, 4, 5)); // 15

// ============================================
// 3. APPLY METHOD
// ============================================

// apply() - Similar to call(), but takes arguments as array
function introduceApply(greeting, punctuation) {
  return `${greeting}, I'm ${this.name}${punctuation}`;
}

console.log('\n--- Apply Method ---');
console.log('Apply with person1:', introduceApply.apply(person1, ['Hi', '!']));
console.log('Apply with person2:', introduceApply.apply(person2, ['Hello', '.']));

// apply() is useful with arrays
const numbers = [1, 2, 3, 4, 5];
console.log('Apply with array:', sum.apply(null, numbers)); // 15

// Finding max/min in array
const max = Math.max.apply(null, numbers);
const min = Math.min.apply(null, numbers);
console.log('Max:', max); // 5
console.log('Min:', min); // 1

// Modern alternative with spread operator
console.log('Max (spread):', Math.max(...numbers)); // 5

// ============================================
// 4. BIND METHOD
// ============================================

// bind() - Creates new function with bound 'this' and optionally preset arguments
function introduceBind(greeting, punctuation) {
  return `${greeting}, I'm ${this.name}${punctuation}`;
}

const boundToPerson1 = introduceBind.bind(person1);
console.log('\n--- Bind Method ---');
console.log('Bound function:', boundToPerson1('Hi', '!')); // 'Hi, I'm John!'

// bind() with preset arguments (partial application)
const boundWithArgs = introduceBind.bind(person1, 'Hello');
console.log('Bound with preset:', boundWithArgs('!')); // 'Hello, I'm John!'

// bind() creates new function that can be called later
const boundGreet = obj.greet.bind(person1);
setTimeout(() => {
  console.log('Bound in setTimeout:', boundGreet()); // 'Hello, I'm John'
}, 100);

// ============================================
// 5. COMPARISON: CALL vs APPLY vs BIND
// ============================================

function multiply(a, b, c) {
  return a * b * c;
}

const context = {};

console.log('\n--- Comparison ---');

// call() - Immediate execution, arguments as comma-separated
console.log('Call:', multiply.call(context, 2, 3, 4)); // 24

// apply() - Immediate execution, arguments as array
console.log('Apply:', multiply.apply(context, [2, 3, 4])); // 24

// bind() - Returns new function, can be called later
const boundMultiply = multiply.bind(context, 2, 3);
console.log('Bind:', boundMultiply(4)); // 24

// ============================================
// 6. PRACTICAL USE CASES - CALL
// ============================================

// Use case 1: Borrowing methods
const arrayLike = {
  0: 'a',
  1: 'b',
  2: 'c',
  length: 3
};

// Borrow Array.prototype.slice
const realArray = Array.prototype.slice.call(arrayLike);
console.log('\n--- Call Use Cases ---');
console.log('Borrowed slice:', realArray); // ['a', 'b', 'c']

// Use case 2: Calling parent constructor
function Parent(name) {
  this.name = name;
}

function Child(name, age) {
  Parent.call(this, name); // Call parent constructor
  this.age = age;
}

const child = new Child('John', 10);
console.log('Child:', child); // { name: 'John', age: 10 }

// Use case 3: Invoking anonymous functions
(function() {
  console.log('IIFE with call:', this.value);
}).call({ value: 'Hello' });

// ============================================
// 7. PRACTICAL USE CASES - APPLY
// ============================================

// Use case 1: Passing array as arguments
function logArguments() {
  console.log('\n--- Apply Use Cases ---');
  console.log('Arguments:', Array.from(arguments));
}

const args = [1, 2, 3, 4, 5];
logArguments.apply(null, args);

// Use case 2: Merging arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
arr1.push.apply(arr1, arr2);
console.log('Merged array:', arr1); // [1, 2, 3, 4, 5, 6]

// Modern alternative
const arr3 = [1, 2, 3];
const arr4 = [4, 5, 6];
arr3.push(...arr4);
console.log('Merged (spread):', arr3); // [1, 2, 3, 4, 5, 6]

// Use case 3: Function composition
function compose(f, g) {
  return function() {
    return f.call(this, g.apply(this, arguments));
  };
}

const addOne = x => x + 1;
const multiplyByTwo = x => x * 2;
const composed = compose(addOne, multiplyByTwo);
console.log('Composed:', composed(5)); // 11 (5*2+1)

// ============================================
// 8. PRACTICAL USE CASES - BIND
// ============================================

// Use case 1: Event handlers
class Button {
  constructor(label) {
    this.label = label;
    this.clickCount = 0;
  }

  handleClick() {
    this.clickCount++;
    console.log(`\n--- Bind Use Cases ---`);
    console.log(`${this.label} clicked ${this.clickCount} times`);
  }

  // Bind in constructor
  setupClickHandler() {
    // Without bind, 'this' would be lost
    this.boundHandler = this.handleClick.bind(this);
    return this.boundHandler;
  }
}

const button = new Button('Submit');
const handler = button.setupClickHandler();
handler(); // 'Submit clicked 1 times'
handler(); // 'Submit clicked 2 times'

// Use case 2: Partial application (currying)
function multiplyAll(a, b, c, d) {
  return a * b * c * d;
}

// Bind first argument
const multiplyBy2 = multiplyAll.bind(null, 2);
console.log('Multiply by 2:', multiplyBy2(3, 4, 5)); // 120 (2*3*4*5)

// Bind multiple arguments
const multiplyBy2And3 = multiplyAll.bind(null, 2, 3);
console.log('Multiply by 2 and 3:', multiplyBy2And3(4, 5)); // 120 (2*3*4*5)

// Use case 3: setTimeout/setInterval
const timer = {
  count: 0,
  start() {
    setInterval(function() {
      this.count++;
      console.log('Count:', this.count);
    }.bind(this), 1000);
  }
};

// Or with arrow function (no bind needed)
const timer2 = {
  count: 0,
  start() {
    setInterval(() => {
      this.count++;
      console.log('Count (arrow):', this.count);
    }, 1000);
  }
};

// ============================================
// 9. BIND WITH ARGUMENTS (CURRYING)
// ============================================

function add(a, b, c) {
  return a + b + c;
}

console.log('\n--- Bind with Arguments (Currying) ---');

// Bind first argument
const add10 = add.bind(null, 10);
console.log('Add 10:', add10(5, 3)); // 18 (10+5+3)

// Bind first two arguments
const add10And5 = add.bind(null, 10, 5);
console.log('Add 10 and 5:', add10And5(3)); // 18 (10+5+3)

// Create reusable functions
const add5 = add.bind(null, 5);
const add5And10 = add5.bind(null, 10);
console.log('Add 5 and 10:', add5And10(3)); // 18 (5+10+3)

// ============================================
// 10. BORROWING METHODS
// ============================================

// Borrowing array methods for array-like objects
const arrayLike2 = {
  0: 'hello',
  1: 'world',
  length: 2
};

console.log('\n--- Borrowing Methods ---');

// Borrow forEach
Array.prototype.forEach.call(arrayLike2, (item, index) => {
  console.log(`Item ${index}: ${item}`);
});

// Borrow map
const mapped = Array.prototype.map.call(arrayLike2, item => item.toUpperCase());
console.log('Mapped:', mapped); // ['HELLO', 'WORLD']

// Borrow filter
const numbers2 = { 0: 1, 1: 2, 2: 3, 3: 4, length: 4 };
const evens = Array.prototype.filter.call(numbers2, num => num % 2 === 0);
console.log('Evens:', evens); // [2, 4]

// ============================================
// 11. CALL/APPLY WITH ARROW FUNCTIONS
// ============================================

// Arrow functions don't have their own 'this'
// call(), apply(), and bind() don't work with arrow functions

const obj2 = {
  name: 'John',
  regular: function() {
    return this.name;
  },
  arrow: () => {
    return this?.name || 'No this';
  }
};

console.log('\n--- Arrow Functions ---');
console.log('Regular call:', obj2.regular.call({ name: 'Jane' })); // 'Jane'
console.log('Arrow call:', obj2.arrow.call({ name: 'Jane' })); // 'No this' (this not changed)

// ============================================
// 12. PRACTICAL EXAMPLES
// ============================================

// Example 1: Debounce with bind
function debounce(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

const debouncedLog = debounce(function(message) {
  console.log('\n--- Practical Examples ---');
  console.log('Debounced:', message);
}, 1000);

// Example 2: Method borrowing utility
function borrowMethod(obj, methodName, ...args) {
  return obj[methodName].apply(obj, args);
}

const calculator = {
  add(a, b) {
    return a + b;
  },
  multiply(a, b) {
    return a * b;
  }
};

console.log('Borrowed add:', borrowMethod(calculator, 'add', 5, 3)); // 8
console.log('Borrowed multiply:', borrowMethod(calculator, 'multiply', 5, 3)); // 15

// Example 3: Function wrapper
function wrapFunction(fn, context, ...presetArgs) {
  return function(...args) {
    return fn.apply(context, [...presetArgs, ...args]);
  };
}

function greet(greeting, name, punctuation) {
  return `${greeting}, ${name}${punctuation}`;
}

const wrappedGreet = wrapFunction(greet, null, 'Hello');
console.log('Wrapped greet:', wrappedGreet('John', '!')); // 'Hello, John!'

// ============================================
// SUMMARY
// ============================================
/*
Key Differences:

1. call()
   - Syntax: func.call(thisArg, arg1, arg2, ...)
   - Executes immediately
   - Arguments passed as comma-separated values
   - Use: When you know exact number of arguments

2. apply()
   - Syntax: func.apply(thisArg, [arg1, arg2, ...])
   - Executes immediately
   - Arguments passed as array
   - Use: When arguments are in array or unknown number

3. bind()
   - Syntax: func.bind(thisArg, arg1, arg2, ...)
   - Returns new function
   - Can be called later
   - Use: When you need function with fixed 'this' or partial application

Common Use Cases:

call():
- Borrowing methods
- Calling parent constructors
- Invoking functions with specific context

apply():
- Passing array as arguments
- Merging arrays
- Math operations on arrays

bind():
- Event handlers
- setTimeout/setInterval
- Partial application (currying)
- Preserving 'this' context

Important Notes:
- Arrow functions don't have 'this', so call/apply/bind don't affect them
- bind() creates new function, doesn't modify original
- call() and apply() execute immediately
- Modern alternative: Use spread operator instead of apply() when possible
*/
