/**
 * ============================================
 * FUNCTIONS IN TYPESCRIPT
 * ============================================
 * 
 * This file covers:
 * - Function declarations
 * - Function expressions
 * - Arrow functions
 * - Optional parameters
 * - Default parameters
 * - Rest parameters
 * - Function overloads
 * - Generic functions
 */

// ============================================
// 1. FUNCTION DECLARATIONS
// ============================================

// Basic function
function greet(name: string): string {
  return `Hello, ${name}!`;
}

// Function with no return (void)
function logMessage(message: string): void {
  console.log(message);
}

// Function that never returns (never)
function throwError(message: string): never {
  throw new Error(message);
}

// ============================================
// 2. FUNCTION EXPRESSIONS
// ============================================

// Named function expression
const multiply = function(a: number, b: number): number {
  return a * b;
};

// Arrow function
const divide = (a: number, b: number): number => {
  return a / b;
};

// Arrow function (single expression)
const add = (a: number, b: number): number => a + b;

// ============================================
// 3. OPTIONAL PARAMETERS
// ============================================

function createUser(name: string, age?: number): { name: string; age?: number } {
  if (age) {
    return { name, age };
  }
  return { name };
}

// Optional parameters must come after required
// function bad(a?: number, b: number) {}  // Error

// ============================================
// 4. DEFAULT PARAMETERS
// ============================================

function greetWithDefault(name: string, greeting: string = "Hello"): string {
  return `${greeting}, ${name}!`;
}

greetWithDefault("John");  // "Hello, John!"
greetWithDefault("John", "Hi");  // "Hi, John!"

// ============================================
// 5. REST PARAMETERS
// ============================================

function sum(...numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0);
}

sum(1, 2, 3, 4, 5);  // 15

// Rest parameter must be last
function combine(separator: string, ...items: string[]): string {
  return items.join(separator);
}

// ============================================
// 6. FUNCTION OVERLOADS
// ============================================

// Overload signatures
function process(value: string): string;
function process(value: number): number;
function process(value: boolean): boolean;

// Implementation
function process(value: string | number | boolean): string | number | boolean {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 2;
  } else {
    return !value;
  }
}

process("hello");  // Returns string
process(10);       // Returns number
process(true);     // Returns boolean

// ============================================
// 7. GENERIC FUNCTIONS
// ============================================

// Generic function
function identity<T>(arg: T): T {
  return arg;
}

const str = identity<string>("hello");
const num = identity<number>(42);

// Type inference
const str2 = identity("hello");  // Type inferred as string
const num2 = identity(42);      // Type inferred as number

// Multiple type parameters
function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

const p = pair<string, number>("John", 30);

// ============================================
// 8. CONSTRAINTS ON GENERICS
// ============================================

// Generic with constraint
function getLength<T extends { length: number }>(arg: T): number {
  return arg.length;
}

getLength("hello");     // 5
getLength([1, 2, 3]);   // 3
// getLength(42);       // Error: number doesn't have length

// ============================================
// 9. CALLBACK FUNCTIONS
// ============================================

// Function as parameter
function processArray<T>(
  items: T[],
  callback: (item: T) => void
): void {
  items.forEach(callback);
}

processArray([1, 2, 3], (item) => console.log(item));

// Async callback
function fetchData(
  callback: (data: string) => void
): void {
  setTimeout(() => {
    callback("Data received");
  }, 1000);
}

// ============================================
// 10. HIGHER-ORDER FUNCTIONS
// ============================================

// Function that returns a function
function createMultiplier(factor: number): (value: number) => number {
  return (value: number) => value * factor;
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

double(5);  // 10
triple(5);  // 15

// ============================================
// 11. THIS TYPING
// ============================================

interface Calculator {
  value: number;
  add(this: Calculator, num: number): void;
}

const calc: Calculator = {
  value: 0,
  add: function(num: number) {
    this.value += num;
  }
};

// ============================================
// SUMMARY
// ============================================

/**
 * KEY POINTS:
 * 
 * - Function types: (param: type) => returnType
 * - Optional: param?: type
 * - Default: param: type = defaultValue
 * - Rest: ...param: type[]
 * - Overloads: Multiple signatures
 * - Generics: <T> for reusable functions
 * - Constraints: extends for generic limits
 */

export {};
