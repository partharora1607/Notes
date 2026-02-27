# TypeScript Complete Guide

A comprehensive guide to TypeScript covering history, fundamentals, types, advanced features, and real-world examples.

## 📚 Table of Contents

### Basics
1. [What is TypeScript](./basics/01-what-is-typescript.ts) - History, who created it, when, why, differences from JavaScript, which is better

### Types
1. [Basic Types](./types/01-basic-types.ts) - Primitives, arrays, tuples, enums, any, unknown, void, never
2. [Interfaces and Types](./types/02-interfaces-types.ts) - Interfaces, type aliases, differences, extending
3. [Functions](./types/03-functions.ts) - Function types, optional parameters, overloads, generics
4. [Classes](./types/04-classes.ts) - Class syntax, access modifiers, inheritance, abstract classes

### Advanced
1. [Generics](./advanced/01-generics.ts) - Generic functions, interfaces, classes, constraints, utility types
2. [Union and Intersection](./advanced/02-union-intersection.ts) - Union types, intersection types, type guards, narrowing

### Patterns
1. [Best Practices](./patterns/01-best-practices.ts) - Best practices, common patterns, anti-patterns, code organization

### Configuration
1. [tsconfig.json](./config/01-tsconfig.json.ts) - Configuration options, compiler settings, path mapping

### Examples
1. [Real-World Examples](./examples/01-real-world-examples.ts) - API clients, React components, Express routes, database models

---

## 🎯 Key Topics Covered

### History & Fundamentals
- **Who**: Microsoft (Anders Hejlsberg)
- **When**: October 2012 (TypeScript 0.8)
- **Why**: Type safety, maintainability, tooling for large codebases
- **How**: Compiles to JavaScript, types removed at compile time

### TypeScript vs JavaScript
- **TypeScript**: Static typing, compile-time errors, better tooling
- **JavaScript**: Dynamic typing, no compilation, simpler
- **Verdict**: TypeScript for production, large projects, teams

### Core Concepts
- **Types**: Primitives, arrays, tuples, enums
- **Interfaces**: Object shapes, optional properties, readonly
- **Classes**: Access modifiers, inheritance, abstract classes
- **Generics**: Reusable type-safe code
- **Unions & Intersections**: Combining types

---

## 🚀 Getting Started

### Installation

```bash
# Global installation
npm install -g typescript

# Local installation
npm install --save-dev typescript

# Check version
tsc --version
```

### Create TypeScript Project

```bash
# Initialize project
npm init -y

# Install TypeScript
npm install --save-dev typescript

# Create tsconfig.json
npx tsc --init

# Compile TypeScript
npx tsc

# Watch mode
npx tsc --watch
```

### Basic Example

```typescript
// hello.ts
function greet(name: string): string {
  return `Hello, ${name}!`;
}

console.log(greet("World"));
```

```bash
# Compile
tsc hello.ts

# Run
node hello.js
```

---

## 📖 Key Features

### 1. Static Typing
```typescript
let name: string = "John";
let age: number = 30;
```

### 2. Type Inference
```typescript
let name = "John";  // TypeScript infers string
```

### 3. Interfaces
```typescript
interface User {
  name: string;
  age: number;
}
```

### 4. Classes
```typescript
class Person {
  constructor(public name: string, private age: number) {}
}
```

### 5. Generics
```typescript
function identity<T>(arg: T): T {
  return arg;
}
```

---

## 🔑 TypeScript Advantages

✅ **Type Safety**
- Catch errors at compile time
- Prevent bugs before runtime

✅ **Better IDE Support**
- Autocomplete
- Refactoring
- Navigation

✅ **Self-Documenting Code**
- Types serve as documentation
- Easier to understand

✅ **Better for Large Projects**
- Easier to maintain
- Easier to refactor
- Team collaboration

✅ **Modern Features**
- Generics
- Decorators
- Advanced types

---

## 📝 Best Practices

1. **Use strict mode** in tsconfig.json
2. **Prefer interfaces** for object shapes
3. **Use type inference** when types are obvious
4. **Avoid `any`** - use `unknown` instead
5. **Use generics** for reusable code
6. **Enable strict null checks**
7. **Use path mapping** for cleaner imports

---

## 🎓 Learning Path

1. **Start with basics**: Types, interfaces, functions
2. **Learn classes**: OOP concepts in TypeScript
3. **Master generics**: Reusable type-safe code
4. **Advanced types**: Union, intersection, conditional types
5. **Real-world**: API clients, React, Express

---

## 🔗 Additional Resources

- [TypeScript Official Docs](https://www.typescriptlang.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript Playground](https://www.typescriptlang.org/play)

---

**Happy Learning! 🚀**
