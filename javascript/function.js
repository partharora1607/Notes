/**
 * ============================================
 * FUNCTION - Complete Guide to JavaScript Functions
 * ============================================
 * 
 * Functions are first-class objects in JavaScript. They can be assigned to variables,
 * passed as arguments, returned from other functions, and have properties and methods.
 */

// ============================================
// 1. FUNCTION DECLARATIONS
// ============================================

// Function declaration (hoisted)
function greet(name) {
  return `Hello, ${name}!`;
}
console.log('Function declaration:', greet('John'));

// Function with default parameters (ES6)
function greetWithDefault(name = 'Guest') {
  return `Hello, ${name}!`;
}
console.log('With default:', greetWithDefault());
console.log('With argument:', greetWithDefault('Alice'));

// Function with rest parameters
function sum(...numbers) {
  return numbers.reduce((acc, num) => acc + num, 0);
}
console.log('Sum:', sum(1, 2, 3, 4, 5));

// ============================================
// 2. FUNCTION EXPRESSIONS
// ============================================

// Named function expression
const multiply = function multiplyFn(a, b) {
  return a * b;
};
console.log('\n--- Function Expressions ---');
console.log('Multiply:', multiply(5, 3));

// Anonymous function expression
const divide = function(a, b) {
  return a / b;
};
console.log('Divide:', divide(10, 2));

// ============================================
// 3. ARROW FUNCTIONS (ES6)
// ============================================

// Basic arrow function
const add = (a, b) => a + b;
console.log('\n--- Arrow Functions ---');
console.log('Add:', add(2, 3));

// Arrow function with single parameter (no parentheses needed)
const square = x => x * x;
console.log('Square:', square(5));

// Arrow function with multiple parameters
const subtract = (a, b) => a - b;
console.log('Subtract:', subtract(10, 3));

// Arrow function with body block
const greetArrow = (name) => {
  const greeting = `Hello, ${name}!`;
  return greeting;
};
console.log('Greet arrow:', greetArrow('Bob'));

// Arrow function returning object (need parentheses)
const createPerson = (name, age) => ({ name, age });
console.log('Create person:', createPerson('Alice', 25));

// Arrow function with default parameters
const power = (base, exponent = 2) => base ** exponent;
console.log('Power:', power(3)); // 9
console.log('Power:', power(3, 3)); // 27

// ============================================
// 4. FUNCTION HOISTING
// ============================================

// Function declarations are hoisted
console.log('\n--- Hoisting ---');
console.log('Hoisted function:', hoistedFunction()); // Works!

function hoistedFunction() {
  return 'I am hoisted!';
}

// Function expressions are NOT hoisted
// console.log(notHoisted()); // Error: Cannot access before initialization
const notHoisted = function() {
  return 'I am not hoisted!';
};

// ============================================
// 5. HIGHER-ORDER FUNCTIONS
// ============================================

// Function that takes function as argument
function operate(a, b, operation) {
  return operation(a, b);
}

console.log('\n--- Higher-Order Functions ---');
console.log('Add:', operate(5, 3, (a, b) => a + b));
console.log('Multiply:', operate(5, 3, (a, b) => a * b));

// Function that returns function
function createMultiplier(multiplier) {
  return function(number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log('Double 5:', double(5));
console.log('Triple 5:', triple(5));

// ============================================
// 6. CLOSURES
// ============================================

// Closure: function has access to outer scope variables
function outerFunction(x) {
  // Outer scope variable
  const outerVar = 'I am outer';
  
  // Inner function (closure)
  function innerFunction(y) {
    console.log(outerVar); // Access outer variable
    return x + y; // Access outer parameter
  }
  
  return innerFunction;
}

const closure = outerFunction(10);
console.log('\n--- Closures ---');
console.log('Closure result:', closure(5)); // 15

// Practical closure example: Counter
function createCounter() {
  let count = 0;
  
  return {
    increment() {
      return ++count;
    },
    decrement() {
      return --count;
    },
    getCount() {
      return count;
    }
  };
}

const counter = createCounter();
console.log('Counter increment:', counter.increment()); // 1
console.log('Counter increment:', counter.increment()); // 2
console.log('Counter get:', counter.getCount()); // 2

// Module pattern with closure
const calculator = (function() {
  let result = 0;
  
  return {
    add(x) {
      result += x;
      return this;
    },
    subtract(x) {
      result -= x;
      return this;
    },
    multiply(x) {
      result *= x;
      return this;
    },
    getResult() {
      return result;
    },
    reset() {
      result = 0;
      return this;
    }
  };
})();

calculator.add(10).multiply(2).subtract(5);
console.log('Calculator result:', calculator.getResult()); // 15

// ============================================
// 7. IIFE (Immediately Invoked Function Expression)
// ============================================

// Basic IIFE
(function() {
  console.log('\n--- IIFE ---');
  console.log('IIFE executed immediately');
})();

// IIFE with parameters
(function(name) {
  console.log('IIFE with param:', name);
})('John');

// IIFE that returns value
const result = (function(a, b) {
  return a + b;
})(5, 3);
console.log('IIFE result:', result);

// IIFE for module pattern
const myModule = (function() {
  let privateVar = 0;
  
  return {
    increment() {
      privateVar++;
    },
    getValue() {
      return privateVar;
    }
  };
})();

myModule.increment();
console.log('Module value:', myModule.getValue());

// ============================================
// 8. GENERATOR FUNCTIONS
// ============================================

// Generator function (function*)
function* numberGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = numberGenerator();
console.log('\n--- Generator Functions ---');
console.log('Gen next:', gen.next()); // { value: 1, done: false }
console.log('Gen next:', gen.next()); // { value: 2, done: false }
console.log('Gen next:', gen.next()); // { value: 3, done: false }
console.log('Gen next:', gen.next()); // { value: undefined, done: true }

// Generator with loop
function* countGenerator(max) {
  for (let i = 1; i <= max; i++) {
    yield i;
  }
}

const counterGen = countGenerator(3);
for (const num of counterGen) {
  console.log('Count:', num);
}

// ============================================
// 9. ASYNC FUNCTIONS
// ============================================

// Async function (returns Promise)
async function fetchData() {
  return 'Data fetched';
}

console.log('\n--- Async Functions ---');
fetchData().then(data => console.log('Async result:', data));

// Async/await
async function processData() {
  const data = await fetchData();
  return `Processed: ${data}`;
}

processData().then(result => console.log('Processed:', result));

// ============================================
// 10. FUNCTION METHODS
// ============================================

function exampleFunction(a, b, c) {
  return a + b + c;
}

console.log('\n--- Function Methods ---');

// Function.length - Number of parameters
console.log('Function length:', exampleFunction.length); // 3

// Function.name - Function name
console.log('Function name:', exampleFunction.name);

// Function.toString() - Function source code
console.log('Function toString:', exampleFunction.toString());

// ============================================
// 11. THIS KEYWORD
// ============================================

// 'this' in regular function
const obj = {
  name: 'John',
  greet: function() {
    return `Hello, I'm ${this.name}`;
  },
  greetArrow: () => {
    // Arrow functions don't have their own 'this'
    return `Hello, I'm ${this?.name || 'Unknown'}`;
  }
};

console.log('\n--- This Keyword ---');
console.log('Regular function:', obj.greet()); // 'Hello, I'm John'
console.log('Arrow function:', obj.greetArrow()); // 'Hello, I'm Unknown'

// 'this' binding
function showThis() {
  console.log('This:', this);
}

const boundShow = showThis.bind({ name: 'Bound' });
boundShow();

// ============================================
// 12. CURRYING
// ============================================

// Currying: Transform function with multiple arguments into sequence of functions
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    } else {
      return function(...nextArgs) {
        return curried.apply(this, args.concat(nextArgs));
      };
    }
  };
}

function addThree(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(addThree);
console.log('\n--- Currying ---');
console.log('Curried add:', curriedAdd(1)(2)(3)); // 6
console.log('Curried add:', curriedAdd(1, 2)(3)); // 6
console.log('Curried add:', curriedAdd(1)(2, 3)); // 6

// ============================================
// 13. MEMOIZATION
// ============================================

// Memoization: Cache function results
function memoize(fn) {
  const cache = new Map();
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      console.log('Cache hit!');
      return cache.get(key);
    }
    
    console.log('Cache miss, computing...');
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

const slowFunction = (n) => {
  // Simulate slow computation
  return n * 2;
};

const memoizedFn = memoize(slowFunction);
console.log('\n--- Memoization ---');
console.log('Result 1:', memoizedFn(5));
console.log('Result 2:', memoizedFn(5)); // Uses cache

// ============================================
// 14. PRACTICAL EXAMPLES
// ============================================

// Example 1: Function composition
function compose(...fns) {
  return function(value) {
    return fns.reduceRight((acc, fn) => fn(acc), value);
  };
}

const addOne = x => x + 1;
const multiplyByTwo = x => x * 2;
const square = x => x * x;

const composed = compose(square, multiplyByTwo, addOne);
console.log('\n--- Practical Examples ---');
console.log('Composed (1):', composed(1)); // ((1+1)*2)^2 = 16

// Example 2: Partial application
function partial(fn, ...partialArgs) {
  return function(...remainingArgs) {
    return fn(...partialArgs, ...remainingArgs);
  };
}

function multiply(a, b, c) {
  return a * b * c;
}

const multiplyBy2And3 = partial(multiply, 2, 3);
console.log('Partial application:', multiplyBy2And3(4)); // 24

// Example 3: Debounce (see debounce-throttle.js for full implementation)
function debounce(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

// Example 4: Once function (execute only once)
function once(fn) {
  let called = false;
  let result;
  
  return function(...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

const expensiveOperation = once(() => {
  console.log('Expensive operation executed');
  return 'result';
});

expensiveOperation(); // Executes
expensiveOperation(); // Returns cached result

// ============================================
// SUMMARY
// ============================================
/*
Function Types:
- Function Declaration: function name() {}
- Function Expression: const fn = function() {}
- Arrow Function: const fn = () => {}
- Generator: function* name() {}
- Async: async function name() {}

Key Concepts:
- Hoisting: Declarations are hoisted, expressions are not
- Closures: Functions have access to outer scope
- Higher-Order Functions: Functions that take/return functions
- Currying: Transform multi-arg function to sequence
- Memoization: Cache function results
- IIFE: Immediately invoked function expressions

Important Notes:
- Arrow functions don't have 'this' binding
- Arrow functions can't be used as constructors
- Function declarations are hoisted
- Closures maintain access to outer variables
- 'this' depends on how function is called
*/
