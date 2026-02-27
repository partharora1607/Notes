/**
 * ============================================
 * OBJECT - Complete Guide to JavaScript Objects
 * ============================================
 *
 * Objects are collections of key-value pairs. Keys are strings (or Symbols),
 * and values can be any type including other objects.
 */

// ============================================
// 1. CREATING OBJECTS
// ============================================

// Object literal (most common)

const obj1 = {
  name: "John",
  age: 30,
  city: "New York",
};

console.log("Object literal:", obj1);

// Object constructor
const obj2 = new Object();
obj2.name = "Jane";
obj2.age = 25;
console.log("Object constructor:", obj2);

// Object with computed property names
const key = "dynamicKey";
const obj3 = {
  [key]: "dynamic value",
  [`${key}2`]: "another dynamic value",
};
console.log("Computed properties:", obj3);

// Object.create() - Create with specific prototype
const proto = {
  greet: function () {
    return "Hello";
  },
};
const obj4 = Object.create(proto);
obj4.name = "Bob";
console.log("Object.create:", obj4);
console.log("Inherited method:", obj4.greet());

// Object.fromEntries() - Create from key-value pairs
const entries = [
  ["name", "Alice"],
  ["age", 28],
];
const obj5 = Object.fromEntries(entries);
console.log("Object.fromEntries:", obj5);

// ============================================
// 2. ACCESSING PROPERTIES
// ============================================

const person = {
  name: "John",
  age: 30,
  "full name": "John Doe", // Property with space needs bracket notation
};

// Dot notation
console.log("\n--- Accessing Properties ---");
console.log("Name:", person.name);
console.log("Age:", person.age);

// Bracket notation
console.log("Name (bracket):", person["name"]);
console.log("Full name:", person["full name"]); // Required for spaces

// Dynamic property access
const prop = "name";
console.log("Dynamic access:", person[prop]);

// Optional chaining (ES2020)
const nested = {
  user: {
    profile: {
      name: "John",
    },
  },
};
console.log("Optional chaining:", nested.user?.profile?.name);
console.log("Optional chaining (missing):", nested.user?.profile?.email); // undefined

// Nullish coalescing (ES2020)
console.log("Nullish coalescing:", person.email ?? "No email");

// ============================================
// 3. MODIFYING OBJECTS
// ============================================

const modifyObj = { name: "John", age: 30 };

// Add property
modifyObj.city = "New York";
modifyObj["country"] = "USA";
console.log("\n--- Modifying Objects ---");
console.log("After adding:", modifyObj);

// Update property
modifyObj.age = 31;
console.log("After updating:", modifyObj);

// Delete property
delete modifyObj.country;
console.log("After deleting:", modifyObj);

// ============================================
// 4. OBJECT METHODS
// ============================================

const methodsObj = {
  name: "John",
  age: 30,

  // Method shorthand (ES6)
  greet() {
    return `Hello, I'm ${this.name}`;
  },

  // Traditional method
  getAge: function () {
    return this.age;
  },

  // Arrow function (no 'this' binding)
  getName: () => {
    return methodsObj.name; // Must use object name
  },
};

console.log("\n--- Object Methods ---");
console.log("Greet:", methodsObj.greet());
console.log("Get age:", methodsObj.getAge());
console.log("Get name:", methodsObj.getName());

// ============================================
// 6. OBJECT ITERATION
// ============================================

const iterateObj = {
  name: "John",
  age: 30,
  city: "New York",
};

// for...in loop
console.log("\n--- Object Iteration ---");
console.log("for...in:");
for (const key in iterateObj) {
  console.log(`${key}: ${iterateObj[key]}`);
}

// Object.keys() - Get all keys
const keys = Object.keys(iterateObj);
console.log("Keys:", keys);

// Object.values() - Get all values
const values = Object.values(iterateObj);
console.log("Values:", values);

// Object.entries() - Get key-value pairs
const entries2 = Object.entries(iterateObj);
console.log("Entries:", entries2);

// Iterate with Object.entries()
for (const [key, value] of Object.entries(iterateObj)) {
  console.log(`${key}: ${value}`);
}

// Object.keys() with forEach
Object.keys(iterateObj).forEach((key) => {
  console.log(`${key}: ${iterateObj[key]}`);
});

// ============================================
// 7. OBJECT DESTRUCTURING
// ============================================

const destructureObj = {
  name: "John",
  age: 30,
  city: "New York",
  email: "john@example.com",
};

// Basic destructuring
const { name, age } = destructureObj;
console.log("\n--- Object Destructuring ---");
console.log("Name:", name, "Age:", age);

// Destructuring with renaming
const { name: personName, age: personAge } = destructureObj;
console.log("Renamed:", personName, personAge);

// Default values
const { name: n, age: a, phone = "N/A" } = destructureObj;
console.log("With default:", n, a, phone);

// Rest operator
const { name: nm, ...restWalaBhai } = destructureObj;
console.log("Rest:", restWalaBhai);
// {age: "" , city : "", } => all except name 

// ============================================
// 8. OBJECT SPREAD OPERATOR
// ============================================

const objA = { a: 1, b: 2 };
const objB = { c: 3, d: 4 };

// Spread to combine objects
const combined = { ...objA, ...objB };
console.log("\n--- Object Spread ---");
console.log("Combined:", combined);

// Spread with override
const objC = { a: 1, b: 2 };
const objD = { b: 3, c: 4 };
const merged = { ...objC, ...objD };
console.log("Merged (b overridden):", merged); // { a: 1, b: 3, c: 4 }

// Shallow copy => Copies only the first level — nested objects still share the same reference.
// unsafe for nested changes, as it affects the origional die to shared copy.

const original = { a: 1, b: { c: 2 } };
const shallow_copy = { ...original };
copy.b.c = 3;
console.log("Original (nested changed):", original); // b.c is 3 (shallow copy)

// Deep copy => Copies everything recursively — no shared references.
const deep = structuredClone(original);
deep.b.c = 5; // safe to do, doesn't affect the origional

// ============================================
// 9. OBJECT METHODS (Static)
// ============================================

const staticObj = { a: 1, b: 2, c: 3 };

// Object.assign() - Copy properties
const target = {};
Object.assign(target, staticObj);
console.log("\n--- Static Object Methods ---");
console.log("Assigned:", target);

// Object.assign() for merging
const merged2 = Object.assign({}, { a: 1 }, { b: 2 }, { a: 3 });
console.log("Merged:", merged2); // { a: 3, b: 2 }

// Object.freeze() - Make object immutable
const frozen = Object.freeze({ a: 1, b: 2 });
// frozen.a = 3; // Ignored in strict mode, error otherwise
console.log("Frozen:", frozen);

// Object.seal() - Prevent adding/deleting properties
const sealed = Object.seal({ a: 1, b: 2 });
sealed.a = 3; // Allowed
// sealed.c = 3; // Ignored
// delete sealed.b; // Ignored
console.log("Sealed:", sealed);

// Object.seal() → you can modify existing properties, but cannot add or delete properties
// Object.freeze() → you cannot add, delete, or modify any properties


// ============================================
// 10. OBJECT COMPARISON
// ============================================

const obj1_comp = { a: 1, b: 2 };
const obj2_comp = { a: 1, b: 2 };
const obj3_comp = obj1_comp;

console.log("\n--- Object Comparison ---");
console.log("obj1 === obj2?", obj1_comp === obj2_comp); // false (different references)
console.log("obj1 === obj3?", obj1_comp === obj3_comp); // true (same reference)



// ============================================
// 11. PRACTICAL EXAMPLES
// ============================================

// Example 1: Object factory
function createUser(name, age, email) {
  return {
    name,
    age,
    email,
    greet() {
      return `Hello, I'm ${this.name}`;
    },
    getInfo() {
      return `${this.name} (${this.age}) - ${this.email}`;
    },
  };
}

const user1 = createUser("John", 30, "john@example.com");
console.log("\n--- Practical Examples ---");
console.log("User info:", user1.getInfo());

// Example 2: Object composition
const canEat = {
  eat() {
    return `${this.name} is eating`;
  },
};

const canWalk = {
  walk() {
    return `${this.name} is walking`;
  },
};

function createPerson(name) {
  return {
    name,
    ...canEat,
    ...canWalk,
  };
}

const person1 = createPerson("Alice");
console.log("Person eat:", person1.eat());
console.log("Person walk:", person1.walk());

// Example 3: Object transformation
function transformObject(obj, transformer) {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    const [newKey, newValue] = transformer(key, value);
    acc[newKey] = newValue;
    return acc;
  }, {});
}

const original2 = { firstName: "John", lastName: "Doe", age: 30 };
const transformed = transformObject(original2, (key, value) => {
  if (key === "firstName") return ["name", value];
  if (key === "lastName") return ["surname", value];
  return [key, value];
});
console.log("Transformed:", transformed);

// Example 4: Pick and omit
function pick(obj, keys) {
  return keys.reduce((acc, key) => {
    if (key in obj) acc[key] = obj[key];
    return acc;
  }, {});
}

function omit(obj, keys) {
  return Object.keys(obj)
    .filter((key) => !keys.includes(key))
    .reduce((acc, key) => {
      acc[key] = obj[key];
      return acc;
    }, {});
}

const pickObj = { a: 1, b: 2, c: 3, d: 4 };
console.log("Picked:", pick(pickObj, ["a", "c"]));
console.log("Omitted:", omit(pickObj, ["b", "d"]));

// ============================================
// SUMMARY
// ============================================
/*
Key Object Operations:

Creation:
- {} - Object literal
- new Object() - Constructor
- Object.create() - With prototype
- Object.fromEntries() - From entries

Access:
- obj.prop - Dot notation
- obj['prop'] - Bracket notation
- obj?.prop - Optional chaining
- obj.prop ?? default - Nullish coalescing

Modification:
- obj.prop = value - Set property
- delete obj.prop - Delete property
- Object.assign() - Copy properties
- {...obj} - Spread operator

Iteration:
- for...in - Loop through keys
- Object.keys() - Get keys array
- Object.values() - Get values array
- Object.entries() - Get entries array

Methods:
- Object.freeze() - Make immutable
- Object.seal() - Prevent add/delete
- Object.defineProperty() - Define with descriptor
- Object.hasOwn() - Check own property

Destructuring:
- const { prop } = obj - Extract property
- const { prop: renamed } = obj - Rename
- const { prop = default } = obj - Default value
- const { prop, ...rest } = obj - Rest operator
*/
