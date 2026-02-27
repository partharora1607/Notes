/**
 * ============================================
 * GENERICS IN TYPESCRIPT
 * ============================================
 * 
 * This file covers:
 * - Generic functions
 * - Generic interfaces
 * - Generic classes
 * - Constraints
 * - Default type parameters
 * - Conditional types
 */

// ============================================
// 1. GENERIC FUNCTIONS
// ============================================

// Basic generic function
function identity<T>(arg: T): T {
  return arg;
}

const str = identity<string>("hello");
const num = identity<number>(42);

// Type inference
const str2 = identity("hello");  // Inferred as string

// Multiple type parameters
function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

const p = pair<string, number>("John", 30);

// ============================================
// 2. GENERIC INTERFACES
// ============================================

interface Container<T> {
  value: T;
  getValue(): T;
  setValue(value: T): void;
}

const numberContainer: Container<number> = {
  value: 42,
  getValue() { return this.value; },
  setValue(value) { this.value = value; }
};

// Generic interface with multiple parameters
interface KeyValuePair<K, V> {
  key: K;
  value: V;
}

const pair1: KeyValuePair<string, number> = {
  key: "age",
  value: 30
};

// ============================================
// 3. GENERIC CLASSES
// ============================================

class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }
}

const numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
numberStack.pop();  // Returns 2

const stringStack = new Stack<string>();
stringStack.push("hello");

// ============================================
// 4. CONSTRAINTS
// ============================================

// Constraint: T must have length property
function getLength<T extends { length: number }>(arg: T): number {
  return arg.length;
}

getLength("hello");     // 5
getLength([1, 2, 3]);   // 3
// getLength(42);       // Error: number doesn't have length

// Constraint with keyof
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const person = { name: "John", age: 30 };
getProperty(person, "name");  // "John"
// getProperty(person, "email");  // Error: "email" is not a key

// ============================================
// 5. DEFAULT TYPE PARAMETERS
// ============================================

interface ApiResponse<T = any> {
  data: T;
  status: number;
  message: string;
}

// Uses default type (any)
const response1: ApiResponse = {
  data: "anything",
  status: 200,
  message: "OK"
};

// Explicit type
const response2: ApiResponse<string> = {
  data: "hello",
  status: 200,
  message: "OK"
};

// ============================================
// 6. CONDITIONAL TYPES
// ============================================

// Basic conditional type
type IsString<T> = T extends string ? true : false;

type A = IsString<string>;  // true
type B = IsString<number>;  // false

// Extract type from array
type ArrayElementType<T> = T extends (infer U)[] ? U : never;

type Element = ArrayElementType<string[]>;  // string
type Element2 = ArrayElementType<number[]>;  // number

// ============================================
// 7. MAPPED TYPES
// ============================================

// Make all properties optional
type Partial<T> = {
  [P in keyof T]?: T[P];
};

// Make all properties required
type Required<T> = {
  [P in keyof T]-?: T[P];
};

// Make all properties readonly
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

// Pick specific properties
type Pick<T, K extends keyof T> = {
  [P in K]: T[P];
};

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

type UserPreview = Pick<User, "id" | "name">;  // { id: number; name: string; }

// ============================================
// 8. UTILITY TYPES
// ============================================

// Partial: Make all properties optional
type PartialUser = Partial<User>;
// { id?: number; name?: string; email?: string; age?: number; }

// Required: Make all properties required
type RequiredUser = Required<PartialUser>;

// Readonly: Make all properties readonly
type ReadonlyUser = Readonly<User>;

// Pick: Select specific properties
type UserName = Pick<User, "name">;

// Omit: Exclude specific properties
type UserWithoutEmail = Omit<User, "email">;

// Record: Create object type
type UserRecord = Record<string, User>;

// ============================================
// 9. ADVANCED GENERICS
// ============================================

// Generic function with constraints and defaults
function createApiClient<T extends Record<string, any> = {}>(
  baseUrl: string,
  config?: T
): T {
  return config || ({} as T);
}

// Generic type with multiple constraints
interface HasId {
  id: number;
}

interface HasName {
  name: string;
}

function processEntity<T extends HasId & HasName>(entity: T): T {
  console.log(`Processing ${entity.name} with ID ${entity.id}`);
  return entity;
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY POINTS:
 * 
 * - Generics: Reusable type-safe code
 * - Constraints: extends keyword
 * - Default types: = defaultValue
 * - Conditional types: T extends U ? X : Y
 * - Mapped types: Transform types
 * - Utility types: Built-in type helpers
 */

export {};
