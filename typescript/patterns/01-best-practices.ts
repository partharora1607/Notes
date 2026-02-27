/**
 * ============================================
 * TYPESCRIPT BEST PRACTICES & PATTERNS
 * ============================================
 * 
 * This file covers:
 * - Best practices
 * - Common patterns
 * - Anti-patterns to avoid
 * - Code organization
 * - Naming conventions
 */

// ============================================
// 1. TYPE SAFETY BEST PRACTICES
// ============================================

// ✅ DO: Use specific types
function processUser(user: { id: number; name: string }): void {
  console.log(user.name);
}

// ❌ DON'T: Use any
function processUserBad(user: any): void {
  console.log(user.name);  // No type safety
}

// ✅ DO: Use unknown instead of any
function processUnknown(value: unknown): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase());  // Type-safe
  }
}

// ✅ DO: Use type guards
function isUser(obj: unknown): obj is { id: number; name: string } {
  return (
    typeof obj === "object" &&
    obj !== null &&
    "id" in obj &&
    "name" in obj &&
    typeof (obj as { id: unknown }).id === "number" &&
    typeof (obj as { name: unknown }).name === "string"
  );
}

// ============================================
// 2. INTERFACE vs TYPE
// ============================================

// ✅ DO: Use interface for object shapes
interface User {
  id: number;
  name: string;
  email: string;
}

// ✅ DO: Use type for unions, intersections, primitives
type Status = "pending" | "approved" | "rejected";
type ID = string | number;

// ✅ DO: Use type for complex types
type UserWithStatus = User & { status: Status };

// ============================================
// 3. OPTIONAL PROPERTIES
// ============================================

// ✅ DO: Make properties optional when appropriate
interface Config {
  apiUrl: string;
  timeout?: number;  // Optional
  retries?: number;  // Optional
}

// ✅ DO: Use default parameters
function createConfig(apiUrl: string, timeout: number = 5000): Config {
  return { apiUrl, timeout };
}

// ============================================
// 4. NULL AND UNDEFINED
// ============================================

// ✅ DO: Handle null/undefined explicitly
function getLength(value: string | null | undefined): number {
  if (value == null) {  // Checks both null and undefined
    return 0;
  }
  return value.length;
}

// ✅ DO: Use optional chaining
interface User {
  address?: {
    street?: string;
    city?: string;
  };
}

function getCity(user: User): string | undefined {
  return user.address?.city;
}

// ✅ DO: Use nullish coalescing
function getDisplayName(user: User | null): string {
  return user?.name ?? "Anonymous";
}

// ============================================
// 5. GENERICS
// ============================================

// ✅ DO: Use generics for reusable code
function getFirst<T>(items: T[]): T | undefined {
  return items[0];
}

// ✅ DO: Use constraints when needed
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// ❌ DON'T: Use any in generics
function badGeneric<T = any>(arg: T): T {
  return arg;
}

// ============================================
// 6. FUNCTION TYPES
// ============================================

// ✅ DO: Use function types for callbacks
type Callback = (error: Error | null, data?: string) => void;

function fetchData(callback: Callback): void {
  // Implementation
}

// ✅ DO: Use function overloads when needed
function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string {
  return String(value);
}

// ============================================
// 7. CLASS DESIGN
// ============================================

// ✅ DO: Use access modifiers
class BankAccount {
  private balance: number = 0;  // Private
  public accountNumber: string;  // Public

  constructor(accountNumber: string) {
    this.accountNumber = accountNumber;
  }

  public getBalance(): number {
    return this.balance;
  }
}

// ✅ DO: Use readonly for immutable properties
class Point {
  readonly x: number;
  readonly y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

// ============================================
// 8. ERROR HANDLING
// ============================================

// ✅ DO: Create custom error classes
class ValidationError extends Error {
  constructor(
    public field: string,
    public message: string
  ) {
    super(message);
    this.name = "ValidationError";
  }
}

// ✅ DO: Use discriminated unions for results
type Result<T> =
  | { success: true; data: T }
  | { success: false; error: string };

function processData(): Result<string> {
  try {
    const data = "processed";
    return { success: true, data };
  } catch (error) {
    return { success: false, error: String(error) };
  }
}

// ============================================
// 9. CODE ORGANIZATION
// ============================================

// ✅ DO: Use namespaces for organization
namespace Utils {
  export function formatDate(date: Date): string {
    return date.toISOString();
  }

  export function formatCurrency(amount: number): string {
    return `$${amount.toFixed(2)}`;
  }
}

// ✅ DO: Use modules (preferred over namespaces)
// utils.ts
export function formatDate(date: Date): string {
  return date.toISOString();
}

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

// ============================================
// 10. NAMING CONVENTIONS
// ============================================

// ✅ DO: Use PascalCase for types, interfaces, classes
interface UserData {}
type ApiResponse = {};
class ApiClient {}

// ✅ DO: Use camelCase for variables, functions
const userName = "John";
function getUserData() {}

// ✅ DO: Use UPPER_CASE for constants
const MAX_RETRIES = 3;
const API_BASE_URL = "https://api.example.com";

// ✅ DO: Use descriptive names
interface User {}  // Good
interface U {}     // Bad

// ============================================
// 11. AVOID COMMON MISTAKES
// ============================================

// ❌ DON'T: Use any
function badFunction(param: any): any {
  return param;
}

// ❌ DON'T: Ignore type errors with @ts-ignore
// @ts-ignore
const bad = undefined.something;

// ❌ DON'T: Use type assertions unnecessarily
const value = "hello" as number;  // Wrong!

// ✅ DO: Use type guards instead
function isNumber(value: unknown): value is number {
  return typeof value === "number";
}

// ❌ DON'T: Use empty interfaces
interface Empty {}  // Pointless

// ✅ DO: Use type aliases for unions
type Status = "pending" | "approved";

// ============================================
// 12. UTILITY TYPES
// ============================================

// ✅ DO: Use built-in utility types
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

// Partial: Make all properties optional
type PartialUser = Partial<User>;

// Required: Make all properties required
type RequiredUser = Required<PartialUser>;

// Pick: Select specific properties
type UserName = Pick<User, "name">;

// Omit: Exclude specific properties
type UserWithoutEmail = Omit<User, "email">;

// Record: Create object type
type UserMap = Record<string, User>;

// ============================================
// SUMMARY
// ============================================

/**
 * BEST PRACTICES:
 * 
 * 1. Use strict mode
 * 2. Avoid any, use unknown
 * 3. Use interfaces for objects, types for unions
 * 4. Handle null/undefined explicitly
 * 5. Use generics for reusable code
 * 6. Use proper access modifiers
 * 7. Create custom error classes
 * 8. Use utility types
 * 9. Follow naming conventions
 * 10. Organize code properly
 */

export {};
