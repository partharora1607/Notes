/**
 * ============================================
 * TYPESCRIPT BASIC TYPES
 * ============================================
 * 
 * This file covers:
 * - Primitive types
 * - Type annotations
 * - Type inference
 * - Arrays and tuples
 * - Enums
 * - Any, unknown, void, never
 */

// ============================================
// 1. PRIMITIVE TYPES
// ============================================

// String
let name: string = "John";
let message: string = `Hello, ${name}!`;

// Number (all numbers are number type)
let age: number = 30;
let price: number = 19.99;
let hex: number = 0xf00d;
let binary: number = 0b1010;

// Boolean
let isActive: boolean = true;
let isComplete: boolean = false;

// Null and Undefined
let nullValue: null = null;
let undefinedValue: undefined = undefined;

// Note: null and undefined are subtypes of all types
let name2: string | null = null;
let age2: number | undefined = undefined;

// ============================================
// 2. TYPE INFERENCE
// ============================================

// TypeScript can infer types
let inferredString = "Hello";  // Type: string
let inferredNumber = 42;        // Type: number
let inferredBoolean = true;     // Type: boolean

// Explicit vs Implicit
let explicit: string = "Hello";  // Explicit
let implicit = "Hello";         // Inferred as string

// ============================================
// 3. ARRAYS
// ============================================

// Array of numbers
let numbers: number[] = [1, 2, 3, 4, 5];
let numbers2: Array<number> = [1, 2, 3, 4, 5];  // Generic syntax

// Array of strings
let names: string[] = ["John", "Jane", "Bob"];

// Mixed arrays (union types)
let mixed: (string | number)[] = ["hello", 42, "world", 100];

// ============================================
// 4. TUPLES
// ============================================

// Tuple: Fixed-length array with known types
let tuple: [string, number] = ["John", 30];
// tuple[0] is string
// tuple[1] is number

// Tuple with optional elements
let optionalTuple: [string, number?] = ["John"];
let optionalTuple2: [string, number?] = ["John", 30];

// Tuple with rest elements
let restTuple: [string, ...number[]] = ["John", 1, 2, 3];

// ============================================
// 5. ENUMS
// ============================================

// Numeric enum
enum Direction {
  Up,    // 0
  Down,  // 1
  Left,  // 2
  Right  // 3
}

let dir: Direction = Direction.Up;

// String enum
enum Status {
  Pending = "PENDING",
  Approved = "APPROVED",
  Rejected = "REJECTED"
}

let status: Status = Status.Pending;

// Heterogeneous enum (not recommended)
enum Mixed {
  No = 0,
  Yes = "YES"
}

// ============================================
// 6. ANY TYPE
// ============================================

// any: Disables type checking (use sparingly)
let anything: any = "hello";
anything = 42;
anything = true;
anything = {};

// When to use any:
// - Migrating from JavaScript
// - Working with dynamic content
// - Third-party libraries without types

// ============================================
// 7. UNKNOWN TYPE
// ============================================

// unknown: Type-safe alternative to any
let userInput: unknown = getUserInput();

// Must check type before using
if (typeof userInput === "string") {
  console.log(userInput.toUpperCase());  // OK
}

// unknown vs any:
// - any: No type checking
// - unknown: Must check type before use

// ============================================
// 8. VOID TYPE
// ============================================

// void: No return value
function logMessage(message: string): void {
  console.log(message);
  // No return statement
}

// void vs undefined:
// - void: Function doesn't return a value
// - undefined: Function returns undefined

// ============================================
// 9. NEVER TYPE
// ============================================

// never: Function never returns (throws or infinite loop)
function throwError(message: string): never {
  throw new Error(message);
}

function infiniteLoop(): never {
  while (true) {
    // Infinite loop
  }
}

// never is used for:
// - Functions that always throw
// - Functions with infinite loops
// - Exhaustive type checking

// ============================================
// 10. TYPE ASSERTIONS
// ============================================

// Type assertion: Tell TypeScript the type
let someValue: unknown = "this is a string";

// Angle bracket syntax
let strLength1: number = (<string>someValue).length;

// As syntax (preferred in JSX)
let strLength2: number = (someValue as string).length;

// ============================================
// 11. LITERAL TYPES
// ============================================

// Literal types: Exact value
let direction: "up" | "down" | "left" | "right" = "up";

// String literal
type EventType = "click" | "hover" | "focus";

// Number literal
type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;

// Boolean literal
type Success = true;

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TYPES:
 * 
 * - string, number, boolean: Primitives
 * - null, undefined: Nullish types
 * - any: Disables type checking
 * - unknown: Type-safe any
 * - void: No return value
 * - never: Never returns
 * - Arrays: number[], Array<number>
 * - Tuples: [string, number]
 * - Enums: enum Direction { Up, Down }
 * - Literals: "up" | "down"
 */

export {};
