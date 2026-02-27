/**
 * ============================================
 * LOOPS - Complete Guide to JavaScript Loops
 * ============================================
 * 
 * Loops allow you to execute a block of code repeatedly.
 * JavaScript provides several types of loops for different use cases.
 */

// ============================================
// 1. FOR LOOP
// ============================================

// Basic for loop
console.log('--- For Loop ---');
for (let i = 0; i < 5; i++) {
  console.log('For loop:', i);
}

// For loop with array
const arr = [10, 20, 30, 40, 50];
console.log('\n--- For Loop with Array ---');
for (let i = 0; i < arr.length; i++) {
  console.log(`Index ${i}: ${arr[i]}`);
}

// For loop with different increment
console.log('\n--- For Loop (step by 2) ---');
for (let i = 0; i < 10; i += 2) {
  console.log('Step 2:', i);
}

// For loop counting backwards
console.log('\n--- For Loop (backwards) ---');
for (let i = 5; i >= 0; i--) {
  console.log('Backwards:', i);
}

// ============================================
// 2. FOR...OF LOOP (ES6)
// ============================================

// Iterate over array values
const fruits = ['apple', 'banana', 'orange'];
console.log('\n--- For...Of Loop (Array) ---');
for (const fruit of fruits) {
  console.log('Fruit:', fruit);
}

// Iterate over string characters
const str = 'Hello';
console.log('\n--- For...Of Loop (String) ---');
for (const char of str) {
  console.log('Character:', char);
}

// Iterate over Map
const map = new Map([
  ['a', 1],
  ['b', 2],
  ['c', 3]
]);
console.log('\n--- For...Of Loop (Map) ---');
for (const [key, value] of map) {
  console.log(`${key}: ${value}`);
}

// Iterate over Set
const set = new Set([1, 2, 3, 4, 5]);
console.log('\n--- For...Of Loop (Set) ---');
for (const value of set) {
  console.log('Set value:', value);
}

// Iterate over arguments object
function iterateArgs() {
  console.log('\n--- For...Of Loop (Arguments) ---');
  for (const arg of arguments) {
    console.log('Argument:', arg);
  }
}
iterateArgs('a', 'b', 'c');

// ============================================
// 3. FOR...IN LOOP
// ============================================

// Iterate over object properties
const obj = {
  name: 'John',
  age: 30,
  city: 'New York'
};
console.log('\n--- For...In Loop (Object) ---');
for (const key in obj) {
  console.log(`${key}: ${obj[key]}`);
}

// For...in with arrays (not recommended, iterates over indices)
const arr2 = ['a', 'b', 'c'];
console.log('\n--- For...In Loop (Array - not recommended) ---');
for (const index in arr2) {
  console.log(`Index ${index}: ${arr2[index]}`);
}

// For...in with hasOwnProperty check
const parent = { a: 1 };
const child = Object.create(parent);
child.b = 2;
child.c = 3;

console.log('\n--- For...In with hasOwnProperty ---');
for (const key in child) {
  if (child.hasOwnProperty(key)) {
    console.log('Own property:', key);
  }
}

// ============================================
// 4. WHILE LOOP
// ============================================

// Basic while loop
let i = 0;
console.log('\n--- While Loop ---');
while (i < 5) {
  console.log('While:', i);
  i++;
}

// While loop with condition
let count = 0;
console.log('\n--- While Loop (condition) ---');
while (count < 10) {
  count += 2;
  console.log('Count:', count);
}

// ============================================
// 5. DO...WHILE LOOP
// ============================================

// Do...while executes at least once
let j = 0;
console.log('\n--- Do...While Loop ---');
do {
  console.log('Do...while:', j);
  j++;
} while (j < 5);

// Do...while with false condition (executes once)
let k = 10;
console.log('\n--- Do...While (false condition) ---');
do {
  console.log('Executes once:', k);
  k++;
} while (k < 5);

// ============================================
// 6. ARRAY ITERATION METHODS
// ============================================

const numbers = [1, 2, 3, 4, 5];

// forEach() - Execute function for each element
console.log('\n--- Array.forEach() ---');
numbers.forEach((num, index) => {
  console.log(`Index ${index}: ${num}`);
});

// map() - Transform each element
console.log('\n--- Array.map() ---');
const doubled = numbers.map(num => num * 2);
console.log('Doubled:', doubled);

// filter() - Filter elements
console.log('\n--- Array.filter() ---');
const evens = numbers.filter(num => num % 2 === 0);
console.log('Evens:', evens);

// reduce() - Reduce to single value
console.log('\n--- Array.reduce() ---');
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log('Sum:', sum);

// some() - Check if any element matches
console.log('\n--- Array.some() ---');
const hasEven = numbers.some(num => num % 2 === 0);
console.log('Has even?', hasEven);

// every() - Check if all elements match
console.log('\n--- Array.every() ---');
const allPositive = numbers.every(num => num > 0);
console.log('All positive?', allPositive);

// find() - Find first matching element
console.log('\n--- Array.find() ---');
const found = numbers.find(num => num > 3);
console.log('Found:', found);

// findIndex() - Find index of first matching element
console.log('\n--- Array.findIndex() ---');
const foundIndex = numbers.findIndex(num => num > 3);
console.log('Found index:', foundIndex);

// ============================================
// 7. LOOP CONTROL STATEMENTS
// ============================================

// break - Exit loop immediately
console.log('\n--- Break Statement ---');
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    break; // Exit loop when i is 5
  }
  console.log('Break example:', i);
}

// continue - Skip to next iteration
console.log('\n--- Continue Statement ---');
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) {
    continue; // Skip even numbers
  }
  console.log('Continue example:', i);
}

// Labeled break - Break from nested loops
console.log('\n--- Labeled Break ---');
outer: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (i === 1 && j === 1) {
      break outer; // Break from outer loop
    }
    console.log(`Labeled break: i=${i}, j=${j}`);
  }
}

// Labeled continue - Continue outer loop
console.log('\n--- Labeled Continue ---');
outer2: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (j === 1) {
      continue outer2; // Continue outer loop
    }
    console.log(`Labeled continue: i=${i}, j=${j}`);
  }
}

// ============================================
// 8. NESTED LOOPS
// ============================================

// Nested for loops
console.log('\n--- Nested Loops ---');
for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    console.log(`Nested: i=${i}, j=${j}`);
  }
}

// Nested loops with 2D array
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
console.log('\n--- Nested Loops (2D Array) ---');
for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    console.log(`Matrix[${i}][${j}]: ${matrix[i][j]}`);
  }
}

// ============================================
// 9. ITERATORS AND GENERATORS
// ============================================

// Using iterator
const iterable = [1, 2, 3];
const iterator = iterable[Symbol.iterator]();
console.log('\n--- Iterator ---');
console.log('Next:', iterator.next()); // { value: 1, done: false }
console.log('Next:', iterator.next()); // { value: 2, done: false }
console.log('Next:', iterator.next()); // { value: 3, done: false }
console.log('Next:', iterator.next()); // { value: undefined, done: true }

// Generator function
function* numberGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = numberGenerator();
console.log('\n--- Generator ---');
for (const num of gen) {
  console.log('Generator value:', num);
}

// ============================================
// 10. PRACTICAL EXAMPLES
// ============================================

// Example 1: Sum array elements
function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
console.log('\n--- Practical Examples ---');
console.log('Sum array:', sumArray([1, 2, 3, 4, 5]));

// Example 2: Find maximum value
function findMax(arr) {
  let max = arr[0];
  for (const num of arr) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}
console.log('Max value:', findMax([3, 7, 2, 9, 1]));

// Example 3: Reverse array
function reverseArray(arr) {
  const reversed = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
  }
  return reversed;
}
console.log('Reversed:', reverseArray([1, 2, 3, 4, 5]));

// Example 4: Count occurrences
function countOccurrences(arr, target) {
  let count = 0;
  for (const item of arr) {
    if (item === target) {
      count++;
    }
  }
  return count;
}
console.log('Count occurrences:', countOccurrences([1, 2, 2, 3, 2, 4], 2));

// Example 5: Flatten 2D array
function flatten2D(arr) {
  const flattened = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr[i].length; j++) {
      flattened.push(arr[i][j]);
    }
  }
  return flattened;
}
console.log('Flattened:', flatten2D([[1, 2], [3, 4], [5, 6]]));

// Example 6: Bubble sort
function bubbleSort(arr) {
  const sorted = [...arr];
  for (let i = 0; i < sorted.length; i++) {
    for (let j = 0; j < sorted.length - i - 1; j++) {
      if (sorted[j] > sorted[j + 1]) {
        [sorted[j], sorted[j + 1]] = [sorted[j + 1], sorted[j]];
      }
    }
  }
  return sorted;
}
console.log('Bubble sort:', bubbleSort([64, 34, 25, 12, 22, 11, 90]));

// Example 7: Iterate object and create array
function objectToArray(obj) {
  const result = [];
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      result.push({ key, value: obj[key] });
    }
  }
  return result;
}
console.log('Object to array:', objectToArray({ a: 1, b: 2, c: 3 }));

// Example 8: Loop with async operations (using for...of)
async function processItems(items) {
  for (const item of items) {
    // await someAsyncOperation(item);
    console.log('Processing:', item);
  }
}
// Note: for...of works with async/await, forEach does not

// ============================================
// 11. PERFORMANCE CONSIDERATIONS
// ============================================

// Caching array length
const largeArray = new Array(1000).fill(0);
console.log('\n--- Performance Tips ---');

// Good: Cache length
for (let i = 0, len = largeArray.length; i < len; i++) {
  // Process
}

// Better: Use for...of for arrays
for (const item of largeArray) {
  // Process
}

// Best for arrays: Use array methods when appropriate
largeArray.forEach(item => {
  // Process
});

// ============================================
// SUMMARY
// ============================================
/*
Loop Types:

1. for loop
   - Use: When you know number of iterations
   - Syntax: for (init; condition; increment) {}

2. for...of loop
   - Use: Iterate over iterables (arrays, strings, maps, sets)
   - Syntax: for (const item of iterable) {}

3. for...in loop
   - Use: Iterate over object properties
   - Syntax: for (const key in object) {}
   - Note: Not recommended for arrays

4. while loop
   - Use: When condition is checked before execution
   - Syntax: while (condition) {}

5. do...while loop
   - Use: When you need to execute at least once
   - Syntax: do {} while (condition)

6. Array methods
   - forEach() - Execute for each
   - map() - Transform
   - filter() - Filter
   - reduce() - Reduce to value
   - etc.

Control Statements:
- break - Exit loop
- continue - Skip iteration
- Labels - Control nested loops

Best Practices:
- Use for...of for arrays (cleaner, handles async)
- Use for...in for objects (with hasOwnProperty check)
- Cache array length in for loops if needed
- Prefer array methods (map, filter, etc.) when appropriate
- Use labeled break/continue for nested loops
*/
