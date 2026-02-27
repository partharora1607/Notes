/**
 * ============================================
 * INTERFACES AND TYPES
 * ============================================
 * 
 * This file covers:
 * - Interfaces
 * - Type aliases
 * - Differences between interface and type
 * - Extending interfaces and types
 * - Optional and readonly properties
 */

// ============================================
// 1. INTERFACES
// ============================================

// Basic interface
interface User {
  name: string;
  age: number;
  email: string;
}

const user: User = {
  name: "John",
  age: 30,
  email: "john@example.com"
};

// Optional properties
interface UserOptional {
  name: string;
  age?: number;  // Optional
  email?: string;  // Optional
}

const user2: UserOptional = {
  name: "Jane"
  // age and email are optional
};

// Readonly properties
interface Point {
  readonly x: number;
  readonly y: number;
}

const point: Point = { x: 10, y: 20 };
// point.x = 30;  // Error: Cannot assign to 'x' because it is a read-only property

// Index signatures
interface StringDictionary {
  [key: string]: string;
}

const dict: StringDictionary = {
  name: "John",
  city: "New York"
};

// ============================================
// 2. TYPE ALIASES
// ============================================

// Type alias (similar to interface)
type UserType = {
  name: string;
  age: number;
  email: string;
};

const user3: UserType = {
  name: "Bob",
  age: 25,
  email: "bob@example.com"
};

// Union types
type ID = string | number;

let userId: ID = "123";
userId = 456;  // Also valid

// Intersection types
type Employee = {
  name: string;
  age: number;
};

type Manager = {
  department: string;
};

type ManagerEmployee = Employee & Manager;

const manager: ManagerEmployee = {
  name: "Alice",
  age: 35,
  department: "Engineering"
};

// ============================================
// 3. INTERFACE vs TYPE
// ============================================

/**
 * INTERFACE:
 * - Can be extended
 * - Can be merged (declaration merging)
 * - Better for object shapes
 * - Can be implemented by classes
 * 
 * TYPE:
 * - Can represent unions, intersections
 * - Can represent primitives
 * - Cannot be merged
 * - More flexible
 */

// Interface: Declaration merging
interface Window {
  title: string;
}

interface Window {
  version: string;
}

// Now Window has both title and version
const window: Window = {
  title: "My App",
  version: "1.0"
};

// Type: Cannot merge
// type Window = { title: string; }
// type Window = { version: string; }  // Error: Duplicate identifier

// Type: Can represent unions
type Status = "pending" | "approved" | "rejected";

// Interface: Cannot represent unions directly
// interface Status { ... }  // Would need different approach

// ============================================
// 4. EXTENDING INTERFACES
// ============================================

// Extending interface
interface Animal {
  name: string;
  age: number;
}

interface Dog extends Animal {
  breed: string;
  bark(): void;
}

const dog: Dog = {
  name: "Buddy",
  age: 3,
  breed: "Golden Retriever",
  bark: () => console.log("Woof!")
};

// Multiple inheritance
interface Flyable {
  fly(): void;
}

interface Swimmable {
  swim(): void;
}

interface Duck extends Animal, Flyable, Swimmable {
  quack(): void;
}

// ============================================
// 5. EXTENDING TYPES
// ============================================

// Extending type (using intersection)
type AnimalType = {
  name: string;
  age: number;
};

type DogType = AnimalType & {
  breed: string;
  bark(): void;
};

// ============================================
// 6. FUNCTION TYPES
// ============================================

// Function in interface
interface Calculator {
  add(a: number, b: number): number;
  subtract(a: number, b: number): number;
}

// Function type alias
type AddFunction = (a: number, b: number) => number;

const add: AddFunction = (a, b) => a + b;

// ============================================
// 7. GENERIC INTERFACES
// ============================================

interface Container<T> {
  value: T;
  getValue(): T;
  setValue(value: T): void;
}

const numberContainer: Container<number> = {
  value: 42,
  getValue: function() { return this.value; },
  setValue: function(value) { this.value = value; }
};

// ============================================
// 8. COMPLEX EXAMPLES
// ============================================

// API Response interface
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
  timestamp: Date;
}

interface UserData {
  id: number;
  name: string;
  email: string;
}

const response: ApiResponse<UserData> = {
  data: {
    id: 1,
    name: "John",
    email: "john@example.com"
  },
  status: 200,
  message: "Success",
  timestamp: new Date()
};

// ============================================
// SUMMARY
// ============================================

/**
 * KEY POINTS:
 * 
 * Interfaces:
 * - Use for object shapes
 * - Can be extended
 * - Declaration merging
 * - Implemented by classes
 * 
 * Types:
 * - More flexible
 * - Unions, intersections
 * - Primitives
 * - Cannot merge
 * 
 * When to use:
 * - Interface: Object shapes, classes
 * - Type: Unions, intersections, primitives
 */

export {};
