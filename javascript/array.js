/**
 * ============================================
 * ARRAY - Complete Guide to JavaScript Arrays
 * ============================================
 * 
 * Arrays are ordered collections of values. They are mutable and can contain
 * any type of data including other arrays.
 */

// ============================================
// 1. CREATING ARRAYS
// ============================================

// Array literal (most common)
const arr1 = [1, 2, 3, 4, 5];
console.log('Array literal:', arr1);

// Array constructor
const arr2 = new Array(1, 2, 3, 4, 5);
console.log('Array constructor:', arr2);

// Array with specific length (creates sparse array)
const arr3 = new Array(5);
console.log('Array with length:', arr3); // [empty × 5]

// Array.from() - from array-like objects
const arr4 = Array.from('hello');
console.log('Array.from string:', arr4); // ['h', 'e', 'l', 'l', 'o']

// ============================================
// 2. ACCESSING ELEMENTS
// ============================================

const fruits = ['apple', 'banana', 'orange', 'grape', 'mango'];

// Access by index
console.log('First fruit:', fruits[0]); // 'apple'
console.log('Last fruit:', fruits[fruits.length - 1]); // 'mango'

// Using at() method (ES2022) - supports negative indices
console.log('First with at():', fruits.at(0)); // 'apple'
console.log('Last with at():', fruits.at(-1)); // 'mango'
console.log('Second from end:', fruits.at(-2)); // 'grape'

// ============================================
// 3. MODIFYING ARRAYS
// ============================================

// push() - Add to end
const pushArr = [1, 2, 3];
pushArr.push(4, 5);
console.log('After push:', pushArr); // [1, 2, 3, 4, 5]

// pop() - Remove from end
const popArr = [1, 2, 3, 4, 5];
const last = popArr.pop();
console.log('After pop:', popArr, 'Removed:', last); // [1, 2, 3, 4], 5

// unshift() - Add to beginning
const unshiftArr = [2, 3, 4];
unshiftArr.unshift(1);
console.log('After unshift:', unshiftArr); // [1, 2, 3, 4]

// shift() - Remove from beginning
const shiftArr = [1, 2, 3, 4, 5];
const first = shiftArr.shift();
console.log('After shift:', shiftArr, 'Removed:', first); // [2, 3, 4, 5], 1

// splice() - Add/remove at any position
const spliceArr = [1, 2, 3, 4, 5];
spliceArr.splice(2, 1, 'a', 'b'); // Remove 1 element at index 2, add 'a', 'b'
console.log('After splice:', spliceArr); // [1, 2, 'a', 'b', 4, 5]

// ============================================
// 4. ITERATION METHODS
// ============================================

const numbers = [1, 2, 3, 4, 5];

// forEach() - Execute function for each element
console.log('\n--- forEach ---');
numbers.forEach((num, index) => {
  console.log(`Index ${index}: ${num}`);
});

// map() - Transform each element
const doubled = numbers.map(num => num * 2);
console.log('Doubled:', doubled); // [2, 4, 6, 8, 10]

// filter() - Filter elements based on condition
const evens = numbers.filter(num => num % 2 === 0);
console.log('Evens:', evens); // [2, 4]

// reduce() - Reduce array to single value
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log('Sum:', sum); // 15

// find() - Find first element matching condition
const found = numbers.find(num => num > 3);
console.log('Found:', found); // 4

// findIndex() - Find index of first matching element
const foundIndex = numbers.findIndex(num => num > 3);
console.log('Found index:', foundIndex); // 3

// findLast() - Find last element matching condition (ES2023)
const findLast = numbers.findLast(num => num < 4);
console.log('Find last:', findLast); // 3

// findLastIndex() - Find index of last matching element (ES2023)
const findLastIndex = numbers.findLastIndex(num => num < 4);
console.log('Find last index:', findLastIndex); // 2

// every() - Check if all elements match condition
const allPositive = numbers.every(num => num > 0);
console.log('All positive?', allPositive); // true

// ============================================
// 5. SEARCHING ARRAYS
// ============================================

const searchArr = [1, 2, 3, 4, 5, 3];

// indexOf() - Find first index of value
console.log('\n--- Searching ---');
console.log('Index of 3:', searchArr.indexOf(3)); // 2
console.log('Index of 6:', searchArr.indexOf(6)); // -1 (not found)

// lastIndexOf() - Find last index of value
console.log('Last index of 3:', searchArr.lastIndexOf(3)); // 5

// includes() - Check if array contains value
console.log('Includes 3?', searchArr.includes(3)); // true
console.log('Includes 6?', searchArr.includes(6)); // false

// ============================================
// 6. ARRAY TRANSFORMATION
// ============================================

// slice() - Extract portion of array (non-mutating)
const sliceArr = [1, 2, 3, 4, 5];
const sliced = sliceArr.slice(1, 4);
console.log('\n--- Transformation ---');
console.log('Sliced:', sliced); // [2, 3, 4]
console.log('Original:', sliceArr); // [1, 2, 3, 4, 5] (unchanged)

// concat() - Combine arrays (non-mutating)
const concatArr1 = [1, 2, 3];
const concatArr2 = [4, 5, 6];
const combined = concatArr1.concat(concatArr2);
console.log('Combined:', combined); // [1, 2, 3, 4, 5, 6]

// Spread operator for concatenation
const spreadCombined = [...concatArr1, ...concatArr2];
console.log('Spread combined:', spreadCombined);

// flat() - Flatten nested arrays
const nested = [1, [2, 3], [4, [5, 6]]];
const flattened = nested.flat();
console.log('Flattened (depth 1):', flattened); // [1, 2, 3, 4, [5, 6]]

const fullyFlattened = nested.flat(2);
console.log('Fully flattened:', fullyFlattened); // [1, 2, 3, 4, 5, 6]

// ============================================
// 7. SORTING AND REVERSING
// ============================================

// sort() - Sort array (mutates original)
const sortArr = [3, 1, 4, 1, 5, 9, 2, 6];
sortArr.sort();
console.log('\n--- Sorting ---');
console.log('Sorted (default):', sortArr); // [1, 1, 2, 3, 4, 5, 6, 9]

// Sort with compare function
const numbers2 = [10, 5, 40, 25, 1000, 1];
numbers2.sort((a, b) => a - b); // Ascending
console.log('Sorted ascending:', numbers2);

numbers2.sort((a, b) => b - a); // Descending
console.log('Sorted descending:', numbers2);

// Sort objects
const people = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 },
  { name: 'Charlie', age: 20 }
];
people.sort((a, b) => a.age - b.age);
console.log('Sorted by age:', people);

// reverse() - Reverse array order (mutates)
const reverseArr = [1, 2, 3, 4, 5];
reverseArr.reverse();
console.log('Reversed:', reverseArr); // [5, 4, 3, 2, 1]

// ============================================
// 8. ARRAY INFORMATION
// ============================================

const infoArr = [1, 2, 3, 4, 5];

// length - Get array length
console.log('\n--- Array Info ---');
console.log('Length:', infoArr.length); // 5

// isArray() - Check if value is array
console.log('Is array?', Array.isArray(infoArr)); // true
console.log('Is array?', Array.isArray('not array')); // false

// ============================================
// 9. ARRAY TO STRING CONVERSION
// ============================================

const strArr = ['Hello', 'World', 'JavaScript'];

// join() - Join elements with separator
console.log('\n--- String Conversion ---');
console.log('Joined:', strArr.join(' ')); // 'Hello World JavaScript'
console.log('Joined with comma:', strArr.join(', ')); // 'Hello, World, JavaScript'

// toString() - Convert to string
console.log('ToString:', strArr.toString()); // 'Hello,World,JavaScript'

// Swap variables
let swap1 = 1;
let swap2 = 2;
[swap1, swap2] = [swap2, swap1];
console.log('Swapped:', swap1, swap2); // 2, 1

// ============================================
// 12. PRACTICAL EXAMPLES
// ============================================

// Example 1: Remove duplicates
function removeDuplicates(arr) {
  return [...new Set(arr)];
}
console.log('\n--- Practical Examples ---');
console.log('Remove duplicates:', removeDuplicates([1, 2, 2, 3, 3, 3, 4]));

// ============================================
// SUMMARY
// ============================================
/*
Key Array Methods:

Creation:
- [] - Array literal
- new Array() - Constructor
- Array.from() - From array-like
- Array.of() - From arguments

Modification (mutating):
- push() - Add to end
- pop() - Remove from end
- unshift() - Add to start
- shift() - Remove from start
- splice() - Add/remove at position
- sort() - Sort array
- reverse() - Reverse array
- fill() - Fill with value

Transformation (non-mutating):
- map() - Transform elements
- filter() - Filter elements
- slice() - Extract portion
- concat() - Combine arrays
- flat() - Flatten nested
- toReversed() - Reverse copy

Search/Check:
- find() - Find element
- findIndex() - Find index
- includes() - Check existence
- indexOf() - Find first index
- some() - Any matches
- every() - All match

Iteration:
- forEach() - Execute for each
- for...of - Loop through
- map() - Transform
- filter() - Filter
*/
