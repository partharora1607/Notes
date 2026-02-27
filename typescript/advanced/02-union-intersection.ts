/**
 * ============================================
 * UNION AND INTERSECTION TYPES
 * ============================================
 * 
 * This file covers:
 * - Union types (|)
 * - Intersection types (&)
 * - Discriminated unions
 * - Type guards
 * - Narrowing
 */

// ============================================
// 1. UNION TYPES
// ============================================

// Union: Value can be one of several types
type StringOrNumber = string | number;

let value: StringOrNumber = "hello";
value = 42;  // Also valid

// Union with multiple types
type ID = string | number | null;

// Union in function parameters
function formatValue(value: string | number): string {
  if (typeof value === "string") {
    return value.toUpperCase();
  }
  return value.toString();
}

// ============================================
// 2. INTERSECTION TYPES
// ============================================

// Intersection: Must have all properties
type Employee = {
  name: string;
  age: number;
};

type Manager = {
  department: string;
  teamSize: number;
};

type ManagerEmployee = Employee & Manager;

const manager: ManagerEmployee = {
  name: "Alice",
  age: 35,
  department: "Engineering",
  teamSize: 5
};

// ============================================
// 3. DISCRIMINATED UNIONS
// ============================================

// Discriminated union: Union with common property
type Success = {
  status: "success";
  data: string;
};

type Error = {
  status: "error";
  message: string;
};

type Result = Success | Error;

function handleResult(result: Result): string {
  // TypeScript narrows based on status
  if (result.status === "success") {
    return result.data;  // TypeScript knows result is Success
  } else {
    return result.message;  // TypeScript knows result is Error
  }
}

// ============================================
// 4. TYPE GUARDS
// ============================================

// Type guard function
function isString(value: unknown): value is string {
  return typeof value === "string";
}

function processValue(value: string | number) {
  if (isString(value)) {
    // TypeScript knows value is string here
    console.log(value.toUpperCase());
  } else {
    // TypeScript knows value is number here
    console.log(value.toFixed(2));
  }
}

// Custom type guard
interface Dog {
  type: "dog";
  bark(): void;
}

interface Cat {
  type: "cat";
  meow(): void;
}

type Pet = Dog | Cat;

function isDog(pet: Pet): pet is Dog {
  return pet.type === "dog";
}

function makeSound(pet: Pet): void {
  if (isDog(pet)) {
    pet.bark();  // TypeScript knows pet is Dog
  } else {
    pet.meow();  // TypeScript knows pet is Cat
  }
}

// ============================================
// 5. TYPE NARROWING
// ============================================

// typeof narrowing
function process(input: string | number) {
  if (typeof input === "string") {
    // input is string
    return input.length;
  }
  // input is number
  return input * 2;
}

// instanceof narrowing
class Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
}

class Dog extends Animal {
  breed: string;
  constructor(name: string, breed: string) {
    super(name);
    this.breed = breed;
  }
}

function getInfo(animal: Animal) {
  if (animal instanceof Dog) {
    // TypeScript knows animal is Dog
    return animal.breed;
  }
  return animal.name;
}

// in operator narrowing
interface Bird {
  fly(): void;
}

interface Fish {
  swim(): void;
}

function move(animal: Bird | Fish) {
  if ("fly" in animal) {
    // TypeScript knows animal is Bird
    animal.fly();
  } else {
    // TypeScript knows animal is Fish
    animal.swim();
  }
}

// ============================================
// 6. NULL AND UNDEFINED
// ============================================

// Union with null/undefined
type MaybeString = string | null | undefined;

function getLength(value: MaybeString): number {
  if (value === null || value === undefined) {
    return 0;
  }
  // TypeScript knows value is string here
  return value.length;
}

// Non-null assertion (use carefully!)
function getLengthUnsafe(value: MaybeString): number {
  return value!.length;  // ! tells TypeScript value is not null/undefined
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY POINTS:
 * 
 * - Union (|): One of several types
 * - Intersection (&): All types combined
 * - Discriminated unions: Union with common property
 * - Type guards: Functions that narrow types
 * - Narrowing: TypeScript automatically narrows types
 */

export {};
