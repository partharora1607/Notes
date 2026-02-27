/**
 * ============================================
 * MAP - Complete Guide to JavaScript Maps
 * ============================================
 * 
 * Maps are collections of key-value pairs where keys can be of any type.
 * Unlike objects, Maps maintain insertion order and have a size property.
 */

// ============================================
// 1. CREATING MAPS
// ============================================

// Create an empty map
const emptyMap = new Map();
console.log('Empty Map:', emptyMap);

// Create a map with initial values
const mapWithValues = new Map([
  ['name', 'John'],
  ['age', 30],
  [1, 'one'],
  [true, 'boolean key']
]);
console.log('Map with initial values:', mapWithValues);

// Create from an object (convert object to map)
const obj = { a: 1, b: 2, c: 3 };
const mapFromObject = new Map(Object.entries(obj));
console.log('Map from object:', mapFromObject);

// ============================================
// 2. SET - Adding/Updating Key-Value Pairs
// ============================================

const myMap = new Map();

// Add key-value pairs
myMap.set('name', 'Alice');
myMap.set('age', 25);
myMap.set('city', 'New York');

// Keys can be of any type
myMap.set(123, 'number key');
myMap.set(true, 'boolean key');
myMap.set({ id: 1 }, 'object key');
myMap.set([1, 2, 3], 'array key');

// Update existing key
myMap.set('name', 'Bob'); // Overwrites 'Alice'

console.log('Map after set operations:', myMap);

// Chaining set operations
const chainedMap = new Map();
chainedMap.set('a', 1).set('b', 2).set('c', 3);
console.log('Chained map:', chainedMap);

// ============================================
// 3. GET - Retrieving Values
// ============================================

const userMap = new Map([
  ['name', 'John'],
  ['age', 30],
  ['email', 'john@example.com']
]);

// Get value by key
console.log('Name:', userMap.get('name')); // 'Jjohn'
console.log('Age:', userMap.get('age')); // 30
console.log('Non-existent key:', userMap.get('phone')); // undefined

// ============================================
// 4. HAS - Checking if Key Exists
// ============================================

console.log('Has name?', userMap.has('name')); // true
console.log('Has phone?', userMap.has('phone')); // false

// ============================================
// 5. DELETE - Removing Key-Value Pairs
// ============================================

const deleteMap = new Map([
  ['a', 1],
  ['b', 2],
  ['c', 3]
]);

console.log('Before delete:', deleteMap);
deleteMap.delete('b');
console.log('After delete:', deleteMap);
console.log('Delete result:', deleteMap.delete('b')); // false (already deleted)

// ============================================
// 6. CLEAR - Removing All Entries
// ============================================

const clearMap = new Map([
  ['x', 1],
  ['y', 2],
  ['z', 3]
]);

console.log('Before clear:', clearMap);
clearMap.clear();
console.log('After clear:', clearMap); // Map(0) {}

// ============================================
// 7. SIZE - Getting Number of Entries
// ============================================

const sizeMap = new Map([
  ['a', 1],
  ['b', 2],
  ['c', 3],
  ['d', 4]
]);

console.log('Map size:', sizeMap.size); // 4

// ============================================
// 8. ITERATING OVER MAPS
// ============================================

const iterateMap = new Map([
  ['name', 'Alice'],
  ['age', 25],
  ['city', 'Paris']
]);

// Method 1: for...of with entries() (default iterator)
console.log('\n--- Iterating with for...of (entries) ---');
for (const [key, value] of iterateMap) {
  console.log(`${key}: ${value}`);
}

// Method 2: for...of with entries() explicitly
console.log('\n--- Iterating with entries() ---');
for (const [key, value] of iterateMap.entries()) {
  console.log(`${key}: ${value}`);
}

// Method 3: for...of with keys()
console.log('\n--- Iterating keys ---');
for (const key of iterateMap.keys()) {
  console.log('Key:', key, 'Value:', iterateMap.get(key));
}

// Method 4: for...of with values()
console.log('\n--- Iterating values ---');
for (const value of iterateMap.values()) {
  console.log('Value:', value);
}

// Method 5: forEach()
console.log('\n--- Iterating with forEach ---');
iterateMap.forEach((value, key) => {
  console.log(`${key}: ${value}`);
});


// ============================================
// 9. MAP vs OBJECT - Key Differences
// ============================================

// Maps can have any type as keys
const anyKeyMap = new Map();
anyKeyMap.set(1, 'number');
anyKeyMap.set('1', 'string');
anyKeyMap.set({}, 'object');
anyKeyMap.set([], 'array');
anyKeyMap.set(() => {}, 'function');

// Objects convert keys to strings
const objKeys = {};
objKeys[1] = 'number';
objKeys['1'] = 'string'; // Overwrites previous
console.log('Object keys:', objKeys); // { '1': 'string' }

// Maps maintain insertion order
const orderedMap = new Map();
orderedMap.set('z', 1);
orderedMap.set('a', 2);
orderedMap.set('m', 3);
console.log('Map order:', Array.from(orderedMap.keys())); // ['z', 'a', 'm']

// Maps have size property
console.log('Map size:', orderedMap.size); // 3

// Objects need manual counting
const objSize = Object.keys(objKeys).length;
console.log('Object size:', objSize);

// ============================================
// 10. PRACTICAL EXAMPLES
// ============================================

// Example 1: Counting occurrences
function countOccurrences(arr) {
  const countMap = new Map();
  for (const item of arr) {
    countMap.set(item, (countMap.get(item) || 0) + 1);
  }
  return countMap;
}

const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
const fruitCount = countOccurrences(fruits);
console.log('\n--- Fruit Count ---');
fruitCount.forEach((count, fruit) => {
  console.log(`${fruit}: ${count}`);
});

// Example 2: Caching function results
function memoize(fn) {
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      console.log('Cache hit!');
      return cache.get(key);
    }
    console.log('Cache miss, computing...');
    const result = fn(...args);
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
console.log(memoizedFn(5)); // Cache miss
console.log(memoizedFn(5)); // Cache hit

// Example 3: Grouping data
function groupBy(arr, keyFn) {
  const grouped = new Map();
  for (const item of arr) {
    const key = keyFn(item);
    if (!grouped.has(key)) {
      grouped.set(key, []);
    }
    grouped.get(key).push(item);
  }
  return grouped;
}

const people = [
  { name: 'Alice', age: 25, city: 'NYC' },
  { name: 'Bob', age: 30, city: 'LA' },
  { name: 'Charlie', age: 25, city: 'NYC' },
  { name: 'David', age: 30, city: 'LA' }
];

const groupedByAge = groupBy(people, person => person.age);
console.log('\n--- Grouped by Age ---');
groupedByAge.forEach((people, age) => {
  console.log(`Age ${age}:`, people.map(p => p.name));
});

// Example 4: Map as a dictionary
const dictionary = new Map([
  ['hello', 'hola'],
  ['world', 'mundo'],
  ['goodbye', 'adiós']
]);

function translate(word) {
  return dictionary.get(word.toLowerCase()) || 'Translation not found';
}

console.log('\n--- Translation ---');
console.log('hello:', translate('hello'));
console.log('world:', translate('world'));

// ============================================
// 11. CONVERTING MAP TO OTHER DATA STRUCTURES
// ============================================

const convertMap = new Map([
  ['a', 1],
  ['b', 2],
  ['c', 3]
]);

// Convert to Array of entries
const entries = Array.from(convertMap);
console.log('\n--- Conversions ---');
console.log('To array:', entries);

// Convert to Object
const mapObj = Object.fromEntries(convertMap);
console.log('To object:', mapObj);

// Convert to JSON
const jsonString = JSON.stringify(Array.from(convertMap));
console.log('To JSON:', jsonString);

// ============================================
// 12. WEAKMAP (Brief Overview)
// ============================================

// WeakMap only accepts objects as keys and doesn't prevent garbage collection
const weakMap = new WeakMap();
const objKey = { id: 1 };
weakMap.set(objKey, 'some value');
console.log('\n--- WeakMap ---');
console.log('WeakMap get:', weakMap.get(objKey));

// Note: WeakMap doesn't have size, clear(), or iteration methods
// Use WeakMap when you want keys to be garbage collected

// ============================================
// SUMMARY
// ============================================
/*
Key Map Methods:
- new Map() - Create a new map
- map.set(key, value) - Add/update entry
- map.get(key) - Get value by key
- map.has(key) - Check if key exists
- map.delete(key) - Remove entry
- map.clear() - Remove all entries
- map.size - Get number of entries

Iteration:
- for...of with entries/keys/values
- forEach()
- Array.from()

Use Maps when:
- Keys are unknown until runtime
- Keys are not strings
- Need to maintain insertion order
- Need frequent additions/deletions
- Need size property
*/
