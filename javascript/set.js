/**
 * ============================================
 * SET - Complete Guide to JavaScript Sets
 * ============================================
 * 
 * Sets are collections of unique values. Each value can occur only once.
 * Sets maintain insertion order and are useful for removing duplicates.
 */

// ============================================
// 1. CREATING SETS
// ============================================

// Create an empty set
const emptySet = new Set();
console.log('Empty Set:', emptySet);

// Create a set with initial values
const setWithValues = new Set([1, 2, 3, 4, 5]);
console.log('Set with values:', setWithValues);

// Create from an array (removes duplicates automatically)
const arrayWithDuplicates = [1, 2, 2, 3, 3, 3, 4, 5];
const uniqueSet = new Set(arrayWithDuplicates);
console.log('Set from array (duplicates removed):', uniqueSet);

// Create from a string (each character becomes an element)
const stringSet = new Set('hello');
console.log('Set from string:', stringSet); // Set(4) { 'h', 'e', 'l', 'o' }

// ============================================
// 2. ADD - Adding Values
// ============================================

const mySet = new Set();

// Add single values
mySet.add(1);
mySet.add(2);
mySet.add(3);
console.log('After adding:', mySet);

// Adding duplicate values (ignored)
mySet.add(2); // Won't add, already exists
console.log('After adding duplicate:', mySet); // Still {1, 2, 3}

// Add different types
mySet.add('string');
mySet.add(true);
mySet.add({ id: 1 });
mySet.add([1, 2, 3]);
console.log('Set with different types:', mySet);

// Chaining add operations
const chainedSet = new Set();
chainedSet.add('a').add('b').add('c');
console.log('Chained set:', chainedSet);

// ============================================
// 3. HAS - Checking if Value Exists
// ============================================

const checkSet = new Set([1, 2, 3, 'hello', true]);

console.log('Has 2?', checkSet.has(2)); // true
console.log('Has 5?', checkSet.has(5)); // false
console.log('Has "hello"?', checkSet.has('hello')); // true
console.log('Has true?', checkSet.has(true)); // true

// Note: Objects are compared by reference
const obj1 = { id: 1 };
const obj2 = { id: 1 };
checkSet.add(obj1);
console.log('Has obj1?', checkSet.has(obj1)); // true
console.log('Has obj2?', checkSet.has(obj2)); // false (different reference)

// ============================================
// 4. DELETE - Removing Values
// ============================================

const deleteSet = new Set([1, 2, 3, 4, 5]);

console.log('Before delete:', deleteSet);
deleteSet.delete(3);
console.log('After delete:', deleteSet);
console.log('Delete result:', deleteSet.delete(3)); // false (already deleted)

// ============================================
// 5. CLEAR - Removing All Values
// ============================================

const clearSet = new Set([1, 2, 3, 4, 5]);

console.log('Before clear:', clearSet);
clearSet.clear();
console.log('After clear:', clearSet); // Set(0) {}

// ============================================
// 6. SIZE - Getting Number of Values
// ============================================

const sizeSet = new Set([1, 2, 3, 4, 5, 5, 5]); // Duplicates ignored
console.log('Set size:', sizeSet.size); // 5

// ============================================
// 7. ITERATING OVER SETS
// ============================================

const iterateSet = new Set(['apple', 'banana', 'orange']);

// Method 1: for...of loop
console.log('\n--- Iterating with for...of ---');
for (const value of iterateSet) {
  console.log(value);
}

// Method 2: forEach()
console.log('\n--- Iterating with forEach ---');
iterateSet.forEach((value) => {
  console.log(value);
});

// Method 3: Using Array.from()
console.log('\n--- Converting to array ---');
const setArray = Array.from(iterateSet);
console.log('Set as array:', setArray);

// Method 4: Using spread operator
const spreadArray = [...iterateSet];
console.log('Set with spread:', spreadArray);

// Method 5: Using values() (returns iterator)
console.log('\n--- Using values() ---');
const valuesIterator = iterateSet.values();
for (const value of valuesIterator) {
  console.log(value);
}

// Method 6: Using keys() (same as values() for Sets)
console.log('\n--- Using keys() ---');
for (const key of iterateSet.keys()) {
  console.log(key);
}

// Method 7: Using entries() (returns [value, value] pairs)
console.log('\n--- Using entries() ---');
for (const [key, value] of iterateSet.entries()) {
  console.log(`Key: ${key}, Value: ${value}`);
}

// ============================================
// 8. SET OPERATIONS
// ============================================

// Union - Combine two sets
function union(setA, setB) {
  return new Set([...setA, ...setB]);
}

const setA = new Set([1, 2, 3]);
const setB = new Set([3, 4, 5]);
const unionSet = union(setA, setB);
console.log('\n--- Set Operations ---');
console.log('Union:', unionSet); // Set(5) {1, 2, 3, 4, 5}

// Intersection - Common elements
function intersection(setA, setB) {
  return new Set([...setA].filter(x => setB.has(x)));
}

const intersectionSet = intersection(setA, setB);
console.log('Intersection:', intersectionSet); // Set(1) {3}

// Difference - Elements in A but not in B
function difference(setA, setB) {
  return new Set([...setA].filter(x => !setB.has(x)));
}

const differenceSet = difference(setA, setB);
console.log('Difference (A - B):', differenceSet); // Set(2) {1, 2}

// Symmetric Difference - Elements in either set but not both
function symmetricDifference(setA, setB) {
  return new Set([
    ...[...setA].filter(x => !setB.has(x)),
    ...[...setB].filter(x => !setA.has(x))
  ]);
}

const symDiffSet = symmetricDifference(setA, setB);
console.log('Symmetric Difference:', symDiffSet); // Set(4) {1, 2, 4, 5}

// Subset - Check if A is subset of B
function isSubset(setA, setB) {
  return [...setA].every(x => setB.has(x));
}

const subsetA = new Set([1, 2]);
const subsetB = new Set([1, 2, 3, 4]);
console.log('Is subset?', isSubset(subsetA, subsetB)); // true

// ============================================
// 9. PRACTICAL EXAMPLES
// ============================================

// Example 1: Remove duplicates from array
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

const duplicates = [1, 2, 2, 3, 3, 3, 4, 5, 5];
const unique = removeDuplicates(duplicates);
console.log('\n--- Remove Duplicates ---');
console.log('Original:', duplicates);
console.log('Unique:', unique);

// Example 2: Check if array has duplicates
function hasDuplicates(arr) {
  return new Set(arr).size !== arr.length;
}

console.log('\n--- Check Duplicates ---');
console.log('Has duplicates?', hasDuplicates([1, 2, 3, 2])); // true
console.log('Has duplicates?', hasDuplicates([1, 2, 3, 4])); // false

// Example 3: Track unique visitors
class VisitorTracker {
  constructor() {
    this.visitors = new Set();
  }

  addVisitor(id) {
    this.visitors.add(id);
  }

  hasVisited(id) {
    return this.visitors.has(id);
  }

  getUniqueCount() {
    return this.visitors.size;
  }

  clear() {
    this.visitors.clear();
  }
}

const tracker = new VisitorTracker();
tracker.addVisitor('user1');
tracker.addVisitor('user2');
tracker.addVisitor('user1'); // Duplicate
console.log('\n--- Visitor Tracker ---');
console.log('Unique visitors:', tracker.getUniqueCount()); // 2
console.log('User1 visited?', tracker.hasVisited('user1')); // true

// Example 4: Tag system
class TagManager {
  constructor() {
    this.tags = new Set();
  }

  addTag(tag) {
    this.tags.add(tag.toLowerCase());
  }

  addTags(tags) {
    tags.forEach(tag => this.addTag(tag));
  }

  hasTag(tag) {
    return this.tags.has(tag.toLowerCase());
  }

  removeTag(tag) {
    return this.tags.delete(tag.toLowerCase());
  }

  getAllTags() {
    return [...this.tags];
  }
}

const tagManager = new TagManager();
tagManager.addTags(['JavaScript', 'Node.js', 'React', 'javascript']); // 'javascript' duplicate ignored
console.log('\n--- Tag Manager ---');
console.log('All tags:', tagManager.getAllTags());
console.log('Has JavaScript?', tagManager.hasTag('JavaScript')); // true

// Example 5: Find common elements
function findCommon(arr1, arr2) {
  const set1 = new Set(arr1);
  const set2 = new Set(arr2);
  return [...set1].filter(x => set2.has(x));
}

const arr1 = [1, 2, 3, 4, 5];
const arr2 = [3, 4, 5, 6, 7];
const common = findCommon(arr1, arr2);
console.log('\n--- Find Common ---');
console.log('Common elements:', common); // [3, 4, 5]

// Example 6: Character frequency (using Set to get unique characters)
function getUniqueCharacters(str) {
  return new Set(str.toLowerCase().replace(/\s/g, ''));
}

const text = 'Hello World';
const uniqueChars = getUniqueCharacters(text);
console.log('\n--- Unique Characters ---');
console.log('Unique chars:', [...uniqueChars].sort());

// ============================================
// 10. SET vs ARRAY
// ============================================

// Sets automatically handle uniqueness
const setUnique = new Set([1, 2, 2, 3, 3, 3]);
console.log('\n--- Set vs Array ---');
console.log('Set (unique):', setUnique); // Set(3) {1, 2, 3}

// Arrays need manual deduplication
const arrayUnique = [1, 2, 2, 3, 3, 3];
const deduplicated = [...new Set(arrayUnique)];
console.log('Array deduplicated:', deduplicated);

// Sets have O(1) lookup time
const lookupSet = new Set([1, 2, 3, 4, 5]);
console.log('Set lookup:', lookupSet.has(3)); // O(1)

// Arrays have O(n) lookup time
const lookupArray = [1, 2, 3, 4, 5];
console.log('Array lookup:', lookupArray.includes(3)); // O(n)

// ============================================
// 11. WEAKSET (Brief Overview)
// ============================================

// WeakSet only accepts objects and doesn't prevent garbage collection
const weakSet = new WeakSet();
const obj1 = { id: 1 };
const obj2 = { id: 2 };

weakSet.add(obj1);
weakSet.add(obj2);

console.log('\n--- WeakSet ---');
console.log('Has obj1?', weakSet.has(obj1)); // true
console.log('Has obj2?', weakSet.has(obj2)); // true

weakSet.delete(obj1);
console.log('Has obj1 after delete?', weakSet.has(obj1)); // false

// Note: WeakSet doesn't have size, clear(), or iteration methods
// Use WeakSet when you want objects to be garbage collected

// ============================================
// SUMMARY
// ============================================
/*
Key Set Methods:
- new Set() - Create a new set
- set.add(value) - Add value (ignores duplicates)
- set.has(value) - Check if value exists
- set.delete(value) - Remove value
- set.clear() - Remove all values
- set.size - Get number of values

Iteration:
- for...of loop
- forEach()
- Array.from() or spread operator

Use Sets when:
- Need to store unique values
- Need fast lookups (O(1))
- Need to remove duplicates
- Don't need indexed access
- Need set operations (union, intersection, etc.)
*/
