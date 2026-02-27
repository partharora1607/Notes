/**
 * ============================================
 * SHALLOW COPY vs DEEP COPY - Complete Guide
 * ============================================
 * 
 * Understanding the difference between shallow and deep copying in JavaScript.
 * Essential for avoiding bugs when working with objects and arrays.
 */

console.log('=== SHALLOW COPY vs DEEP COPY ===\n');

// ============================================
// PART 1: BASICS - WHAT IS COPYING?
// ============================================

/**
 * COPYING IN JAVASCRIPT
 * 
 * In JavaScript, primitive values (string, number, boolean, null, undefined, symbol, bigint)
 * are copied by value. Objects and arrays are copied by reference.
 * 
 * When you assign an object/array to a variable, you're creating a reference,
 * not a copy. Both variables point to the same object in memory.
 */

console.log('--- Basics: Reference vs Copy ---\n');

// Primitive values - copied by value
let a = 10;
let b = a;  // b gets a copy of the value
b = 20;
console.log('a:', a);  // 10 (unchanged)
console.log('b:', b);  // 20

// Objects - copied by reference
let obj1 = { name: 'John' };
let obj2 = obj1;  // obj2 references the same object
obj2.name = 'Jane';
console.log('obj1:', obj1);  // { name: 'Jane' } (changed!)
console.log('obj2:', obj2);  // { name: 'Jane' }

// Arrays - copied by reference
let arr1 = [1, 2, 3];
let arr2 = arr1;  // arr2 references the same array
arr2.push(4);
console.log('arr1:', arr1);  // [1, 2, 3, 4] (changed!)
console.log('arr2:', arr2);  // [1, 2, 3, 4]

// ============================================
// PART 2: SHALLOW COPY
// ============================================

console.log('\n--- Shallow Copy ---\n');

/**
 * SHALLOW COPY
 * 
 * Creates a new object/array, but nested objects/arrays are still referenced.
 * Only the first level is copied. Nested levels share references.
 */

// Example: Shallow copy of object
let original = {
  name: 'John',
  age: 30,
  address: {
    city: 'New York',
    country: 'USA'
  }
};

// Shallow copy using spread operator
let shallowCopy = { ...original };

// Modify top-level property
shallowCopy.name = 'Jane';
console.log('original.name:', original.name);  // 'John' (unchanged)
console.log('shallowCopy.name:', shallowCopy.name);  // 'Jane'

// Modify nested property
shallowCopy.address.city = 'Los Angeles';
console.log('original.address.city:', original.address.city);  // 'Los Angeles' (changed!)
console.log('shallowCopy.address.city:', shallowCopy.address.city);  // 'Los Angeles'

// ============================================
// METHODS TO CREATE SHALLOW COPY
// ============================================

console.log('\n--- Methods to Create Shallow Copy ---\n');

// 1. Spread Operator (Objects)
let obj = { a: 1, b: 2 };
let copy1 = { ...obj };

// 2. Spread Operator (Arrays)
let arr = [1, 2, 3];
let copy2 = [...arr];

// 3. Object.assign()
let copy3 = Object.assign({}, obj);
let copy4 = Object.assign([], arr);

// 4. Array.slice()
let copy5 = arr.slice();

// 5. Array.from()
let copy6 = Array.from(arr);

// 6. Array.concat()
let copy7 = arr.concat();

// Example: Shallow copy methods
let originalObj = {
  name: 'John',
  hobbies: ['reading', 'coding']
};

// Method 1: Spread operator
let shallow1 = { ...originalObj };
shallow1.name = 'Jane';
shallow1.hobbies.push('gaming');
console.log('originalObj.hobbies:', originalObj.hobbies);  // ['reading', 'coding', 'gaming'] (changed!)

// Method 2: Object.assign()
let shallow2 = Object.assign({}, originalObj);
shallow2.name = 'Bob';
shallow2.hobbies.push('swimming');
console.log('originalObj.hobbies:', originalObj.hobbies);  // ['reading', 'coding', 'gaming', 'swimming'] (changed!)

// ============================================
// PART 3: DEEP COPY
// ============================================

console.log('\n--- Deep Copy ---\n');

/**
 * DEEP COPY
 * 
 * Creates a completely independent copy. All nested objects/arrays are also copied.
 * Changes to the copy don't affect the original at any level.
 */

// Example: Deep copy
let originalDeep = {
  name: 'John',
  age: 30,
  address: {
    city: 'New York',
    country: 'USA'
  },
  hobbies: ['reading', 'coding']
};

// Deep copy using JSON methods (simple but limited)
let deepCopy = JSON.parse(JSON.stringify(originalDeep));

// Modify nested property
deepCopy.address.city = 'Los Angeles';
console.log('originalDeep.address.city:', originalDeep.address.city);  // 'New York' (unchanged!)
console.log('deepCopy.address.city:', deepCopy.address.city);  // 'Los Angeles'

// Modify nested array
deepCopy.hobbies.push('gaming');
console.log('originalDeep.hobbies:', originalDeep.hobbies);  // ['reading', 'coding'] (unchanged!)
console.log('deepCopy.hobbies:', deepCopy.hobbies);  // ['reading', 'coding', 'gaming']

// ============================================
// METHODS TO CREATE DEEP COPY
// ============================================

console.log('\n--- Methods to Create Deep Copy ---\n');

// 1. JSON.parse(JSON.stringify()) - Simple but limited
let objDeep = { a: 1, b: { c: 2 } };
let deep1 = JSON.parse(JSON.stringify(objDeep));

// Limitations of JSON method:
// - Doesn't work with functions
// - Doesn't work with undefined
// - Doesn't work with Symbol
// - Doesn't work with Date (converts to string)
// - Doesn't work with RegExp
// - Doesn't preserve prototype chain

let problematic = {
  func: function() { return 'test'; },
  undef: undefined,
  date: new Date(),
  regex: /test/g,
  symbol: Symbol('test')
};

let jsonCopy = JSON.parse(JSON.stringify(problematic));
console.log('jsonCopy.func:', jsonCopy.func);  // undefined (lost!)
console.log('jsonCopy.undef:', jsonCopy.undef);  // undefined (lost!)
console.log('jsonCopy.date:', jsonCopy.date);  // string (not Date object!)

// 2. Structured Clone (Modern browsers, Node.js 17+)
// let deep2 = structuredClone(objDeep);

// 3. Custom recursive function
function deepCopy(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj;  // Return primitives as-is
  }
  
  if (obj instanceof Date) {
    return new Date(obj.getTime());
  }
  
  if (obj instanceof Array) {
    return obj.map(item => deepCopy(item));
  }
  
  if (typeof obj === 'object') {
    let copy = {};
    for (let key in obj) {
      if (obj.hasOwnProperty(key)) {
        copy[key] = deepCopy(obj[key]);
      }
    }
    return copy;
  }
}

let customDeep = deepCopy(originalDeep);
customDeep.address.city = 'Chicago';
console.log('originalDeep.address.city:', originalDeep.address.city);  // 'New York' (unchanged!)

// 4. Using libraries (Lodash)
// let deep3 = _.cloneDeep(objDeep);

// ============================================
// COMPARISON: SHALLOW vs DEEP COPY
// ============================================

console.log('\n--- Comparison: Shallow vs Deep Copy ---\n');

let original = {
  name: 'John',
  nested: {
    value: 10
  },
  array: [1, 2, 3]
};

// Shallow Copy
let shallow = { ...original };
shallow.name = 'Jane';           // ✅ Doesn't affect original
shallow.nested.value = 20;        // ❌ Affects original!
shallow.array.push(4);            // ❌ Affects original!

console.log('Original after shallow copy modifications:');
console.log('original.name:', original.name);           // 'John' (unchanged)
console.log('original.nested.value:', original.nested.value);  // 20 (changed!)
console.log('original.array:', original.array);         // [1, 2, 3, 4] (changed!)

// Deep Copy
let deep = JSON.parse(JSON.stringify(original));
deep.name = 'Bob';               // ✅ Doesn't affect original
deep.nested.value = 30;           // ✅ Doesn't affect original
deep.array.push(5);              // ✅ Doesn't affect original

console.log('\nOriginal after deep copy modifications:');
console.log('original.name:', original.name);           // 'John' (unchanged)
console.log('original.nested.value:', original.nested.value);  // 20 (unchanged!)
console.log('original.array:', original.array);         // [1, 2, 3, 4] (unchanged!)

// ============================================
// PRACTICAL EXAMPLES
// ============================================

console.log('\n--- Practical Examples ---\n');

// Example 1: Updating state in React (shallow copy)
let state = {
  user: {
    name: 'John',
    age: 30
  },
  items: ['item1', 'item2']
};

// ❌ Wrong - mutates original
// state.user.name = 'Jane';  // Don't do this!

// ✅ Correct - shallow copy
let newState = {
  ...state,
  user: {
    ...state.user,
    name: 'Jane'
  }
};

// Example 2: Copying array before modification
let numbers = [1, 2, 3, 4, 5];

// Shallow copy - works for flat arrays
let numbersCopy = [...numbers];
numbersCopy.push(6);
console.log('numbers:', numbers);        // [1, 2, 3, 4, 5] (unchanged)
console.log('numbersCopy:', numbersCopy);  // [1, 2, 3, 4, 5, 6]

// Example 3: Nested arrays - shallow copy issue
let nestedArray = [[1, 2], [3, 4]];
let shallowArray = [...nestedArray];
shallowArray[0].push(5);
console.log('nestedArray:', nestedArray);    // [[1, 2, 5], [3, 4]] (changed!)
console.log('shallowArray:', shallowArray);   // [[1, 2, 5], [3, 4]]

// Deep copy needed for nested arrays
let deepArray = JSON.parse(JSON.stringify(nestedArray));
deepArray[0].push(6);
console.log('nestedArray:', nestedArray);    // [[1, 2, 5], [3, 4]] (unchanged!)
console.log('deepArray:', deepArray);        // [[1, 2, 5, 6], [3, 4]]

// Example 4: Object with methods
let person = {
  name: 'John',
  greet: function() {
    return `Hello, I'm ${this.name}`;
  }
};

// JSON method loses methods
let jsonPerson = JSON.parse(JSON.stringify(person));
console.log('jsonPerson.greet:', jsonPerson.greet);  // undefined (lost!)

// Custom deep copy preserves methods
let customPerson = deepCopy(person);
console.log('customPerson.greet():', customPerson.greet());  // "Hello, I'm John"

// ============================================
// WHEN TO USE SHALLOW COPY
// ============================================

console.log('\n--- When to Use Shallow Copy ---\n');

/**
 * Use Shallow Copy When:
 * 
 * ✅ Object/array is flat (no nesting)
 * ✅ You only need to modify top-level properties
 * ✅ Performance is important (shallow copy is faster)
 * ✅ Working with simple data structures
 * ✅ React state updates (immutability pattern)
 */

// Example: Flat object - shallow copy is perfect
let flatObj = { a: 1, b: 2, c: 3 };
let flatCopy = { ...flatObj };
flatCopy.a = 10;
console.log('flatObj.a:', flatObj.a);  // 1 (unchanged)

// Example: React state update pattern
let reactState = {
  count: 0,
  user: 'John'
};

// Update state immutably
let newReactState = {
  ...reactState,
  count: reactState.count + 1
};

// ============================================
// WHEN TO USE DEEP COPY
// ============================================

console.log('\n--- When to Use Deep Copy ---\n');

/**
 * Use Deep Copy When:
 * 
 * ✅ Object/array has nested structures
 * ✅ You need to modify nested properties
 * ✅ You need complete independence
 * ✅ Working with complex data structures
 * ✅ Need to preserve all data types (functions, dates, etc.)
 */

// Example: Nested object - deep copy needed
let complexObj = {
  user: {
    profile: {
      name: 'John',
      settings: {
        theme: 'dark'
      }
    }
  }
};

// Shallow copy won't work for nested modifications
let shallowComplex = { ...complexObj };
shallowComplex.user.profile.settings.theme = 'light';
console.log('complexObj.user.profile.settings.theme:', 
  complexObj.user.profile.settings.theme);  // 'light' (changed!)

// Deep copy needed
let deepComplex = JSON.parse(JSON.stringify(complexObj));
deepComplex.user.profile.settings.theme = 'blue';
console.log('complexObj.user.profile.settings.theme:', 
  complexObj.user.profile.settings.theme);  // 'light' (unchanged!)

// ============================================
// QUICK REFERENCE
// ============================================

console.log('\n--- Quick Reference ---\n');

/**
 * SHALLOW COPY METHODS:
 * 
 * Objects:
 * - { ...obj }
 * - Object.assign({}, obj)
 * 
 * Arrays:
 * - [...arr]
 * - arr.slice()
 * - Array.from(arr)
 * - arr.concat()
 * 
 * DEEP COPY METHODS:
 * 
 * Simple (limited):
 * - JSON.parse(JSON.stringify(obj))
 * 
 * Modern:
 * - structuredClone(obj)  // Browser/Node.js 17+
 * 
 * Custom:
 * - Recursive function
 * - Library (Lodash _.cloneDeep)
 */

// ============================================
// COMMON PITFALLS
// ============================================

console.log('\n--- Common Pitfalls ---\n');

// Pitfall 1: Thinking spread operator creates deep copy
let nested = { a: { b: 1 } };
let spreadCopy = { ...nested };
spreadCopy.a.b = 2;
console.log('nested.a.b:', nested.a.b);  // 2 (changed!) ❌

// Pitfall 2: JSON method with functions
let withFunction = {
  name: 'John',
  greet: () => 'Hello'
};
let jsonCopy2 = JSON.parse(JSON.stringify(withFunction));
console.log('jsonCopy2.greet:', jsonCopy2.greet);  // undefined ❌

// Pitfall 3: JSON method with Date
let withDate = { date: new Date() };
let jsonCopy3 = JSON.parse(JSON.stringify(withDate));
console.log('jsonCopy3.date:', typeof jsonCopy3.date);  // 'string' (not Date!) ❌

// Pitfall 4: Mutating original after shallow copy
let original2 = { items: [1, 2, 3] };
let copy2 = { ...original2 };
copy2.items.push(4);  // Mutates original!
console.log('original2.items:', original2.items);  // [1, 2, 3, 4] ❌

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Primitive values are copied by value
 * 2. Objects/arrays are copied by reference
 * 3. Shallow copy: Only first level is copied
 * 4. Deep copy: All levels are copied
 * 5. Shallow copy is faster but limited
 * 6. Deep copy is slower but complete
 * 7. Choose based on your needs:
 *    - Flat data → Shallow copy
 *    - Nested data → Deep copy
 * 
 * REMEMBER:
 * - Shallow copy: {...obj}, [...arr]
 * - Deep copy: JSON.parse(JSON.stringify(obj)), structuredClone(obj)
 * - Always test with nested structures!
 */