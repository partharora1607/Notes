/**
 * ============================================
 * WHAT IS MONGOOSE?
 * ============================================
 * 
 * 1. Mongoose Definition
 * 2. Mongoose vs Native MongoDB Driver
 * 3. Mongoose Features
 * 4. Mongoose Structure
 * 5. When to Use Mongoose
 */

const mongoose = require('mongoose');

// ============================================
// 1. MONGOOSE DEFINITION
// ============================================

/**
 * MONGOOSE:
 * 
 * Mongoose is an Object Document Mapper (ODM)
 * for MongoDB and Node.js.
 * 
 * Key Points:
 * - ODM (Object Document Mapper)
 * - Built on top of MongoDB native driver
 * - Schema-based solution
 * - Provides validation, middleware, etc.
 * - Makes MongoDB easier to use
 * 
 * Created by: LearnBoost (2010)
 */

/**
 * MONGOOSE IN SIMPLE TERMS:
 * 
 * Mongoose provides a schema-based solution to model
 * your application data. It includes built-in type casting,
 * validation, query building, business logic hooks, and more.
 * 
 * Native MongoDB:
 * db.users.insertOne({ name: "John", email: "john@example.com" });
 * 
 * Mongoose:
 * const user = new User({ name: "John", email: "john@example.com" });
 * await user.save();
 */

// ============================================
// 2. MONGOOSE vs NATIVE DRIVER
// ============================================

/**
 * MONGOOSE vs NATIVE DRIVER:
 * 
 * ┌──────────────────┬──────────────────┬──────────────────┐
 * │ Aspect           │ Mongoose         │ Native Driver    │
 * ├──────────────────┼──────────────────┼──────────────────┤
 * │ Schema           │ Yes              │ No               │
 * │ Validation       │ Built-in         │ Manual           │
 * │ Middleware       │ Yes              │ No               │
 * │ Type Casting     │ Automatic        │ Manual           │
 * │ Query Builder    │ Chainable        │ Callback/Promise │
 * │ Population       │ Easy             │ Manual           │
 * │ Performance      │ Slightly slower  │ Faster           │
 * │ Learning Curve   │ Easier           │ Steeper          │
 * └──────────────────┴──────────────────┴──────────────────┘
 */

/**
 * NATIVE DRIVER EXAMPLE:
 * 
 * const { MongoClient } = require('mongodb');
 * const client = new MongoClient(uri);
 * await client.connect();
 * const db = client.db('myapp');
 * await db.collection('users').insertOne({ name: 'John' });
 */

/**
 * MONGOOSE EXAMPLE:
 * 
 * await mongoose.connect(uri);
 * const user = await User.create({ name: 'John' });
 */

// ============================================
// 3. MONGOOSE FEATURES
// ============================================

/**
 * MONGOOSE FEATURES:
 * 
 * 1. Schema Definition
 *    - Define document structure
 *    - Data types
 *    - Default values
 *    - Validation rules
 * 
 * 2. Models
 *    - Compile schemas into models
 *    - Provide database interface
 * 
 * 3. Validation
 *    - Built-in validators
 *    - Custom validators
 *    - Async validators
 * 
 * 4. Middleware (Hooks)
 *    - Pre/post hooks
 *    - Document middleware
 *    - Query middleware
 *    - Aggregate middleware
 * 
 * 5. Type Casting
 *    - Automatic type conversion
 *    - Custom types
 * 
 * 6. Query Building
 *    - Chainable queries
 *    - Query helpers
 *    - Instance methods
 *    - Static methods
 * 
 * 7. Population
 *    - Easy references
 *    - Automatic population
 * 
 * 8. Plugins
 *    - Reusable functionality
 *    - Community plugins
 */

// ============================================
// 4. MONGOOSE STRUCTURE
// ============================================

/**
 * MONGOOSE HIERARCHY:
 * 
 * Connection
 *   └── Database
 *         └── Model (compiled from Schema)
 *               └── Document (instance of Model)
 * 
 * Flow:
 * Schema → Model → Document
 * 
 * Example:
 * 
 * const userSchema = new mongoose.Schema({ ... });  // Schema
 * const User = mongoose.model('User', userSchema);  // Model
 * const user = new User({ ... });                   // Document
 * await user.save();                                 // Save to database
 */

/**
 * SCHEMA:
 * 
 * Defines the structure of documents.
 */

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number
});

/**
 * MODEL:
 * 
 * Compiled schema. Used to create documents.
 */

const User = mongoose.model('User', userSchema);

/**
 * DOCUMENT:
 * 
 * Instance of a model. Represents a single document.
 */

const user = new User({
  name: 'John',
  email: 'john@example.com',
  age: 30
});

// ============================================
// 5. WHEN TO USE MONGOOSE
// ============================================

/**
 * WHEN TO USE MONGOOSE:
 * 
 * ✅ Use Mongoose when:
 * 
 * 1. Need Schema Validation
 *    - Enforce data structure
 *    - Validate data types
 * 
 * 2. Need Middleware
 *    - Pre/post hooks
 *    - Business logic
 * 
 * 3. Need Type Casting
 *    - Automatic conversion
 *    - Custom types
 * 
 * 4. Need Population
 *    - Easy references
 *    - Automatic population
 * 
 * 5. Team Prefers ODM
 *    - Easier for developers
 *    - More structure
 * 
 * ❌ Don't Use Mongoose when:
 * 
 * 1. Need Maximum Performance
 *    - Native driver is faster
 * 
 * 2. Very Simple Operations
 *    - Overhead not worth it
 * 
 * 3. Dynamic Schema
 *    - Schema-less operations
 */

// ============================================
// 6. MONGOOSE vs OTHER ODMs
// ============================================

/**
 * MONGOOSE vs TYPEORM:
 * 
 * Mongoose:
 * - MongoDB only
 * - Schema-based
 * - JavaScript/TypeScript
 * 
 * TypeORM:
 * - Multiple databases
 * - Class-based
 * - TypeScript-first
 */

/**
 * MONGOOSE vs PRISMA:
 * 
 * Mongoose:
 * - MongoDB only
 * - Schema-based
 * - More flexible
 * 
 * Prisma:
 * - Multiple databases
 * - Type-safe
 * - Code generation
 */

// ============================================
// 7. MONGOOSE ADVANTAGES
// ============================================

/**
 * ADVANTAGES:
 * 
 * 1. Schema Validation
 *    - Enforce structure
 *    - Validate data
 * 
 * 2. Middleware
 *    - Hooks for operations
 *    - Business logic
 * 
 * 3. Type Casting
 *    - Automatic conversion
 *    - Less errors
 * 
 * 4. Query Building
 *    - Chainable queries
 *    - Easy to use
 * 
 * 5. Population
 *    - Easy references
 *    - Automatic population
 * 
 * 6. Community
 *    - Large community
 *    - Many plugins
 *    - Good documentation
 */

// ============================================
// SUMMARY
// ============================================

/**
 * MONGOOSE SUMMARY:
 * 
 * 1. Definition: ODM for MongoDB and Node.js
 * 2. vs Native: Schema, validation, middleware
 * 3. Features: Schema, models, validation, hooks
 * 4. Structure: Schema → Model → Document
 * 5. Use Cases: Schema validation, middleware, type casting
 * 6. Advantages: Validation, middleware, easy to use
 */