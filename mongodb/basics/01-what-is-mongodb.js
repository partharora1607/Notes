/**
 * ============================================
 * WHAT IS MONGODB?
 * ============================================
 * 
 * 1. MongoDB Definition
 * 2. NoSQL vs SQL
 * 3. MongoDB Features
 * 4. MongoDB Structure
 * 5. When to Use MongoDB
 */

const mongoose = require('mongoose');

// ============================================
// 1. MONGODB DEFINITION
// ============================================

/**
 * MONGODB:
 * 
 * MongoDB is a NoSQL document database.
 * 
 * Key Points:
 * - Document-oriented database
 * - Stores data in BSON (Binary JSON)
 * - Schema-less (flexible schema)
 * - Horizontal scaling
 * - Open source
 * 
 * Created by: MongoDB Inc. (2009)
 */

/**
 * MONGODB IN SIMPLE TERMS:
 * 
 * MongoDB stores data as documents (like JSON objects)
 * instead of rows and columns like SQL databases.
 * 
 * SQL Database:
 * ┌────┬──────────┬─────────┐
 * │ ID │ Name     │ Email   │
 * ├────┼──────────┼─────────┤
 * │ 1  │ John     │ j@e.com │
 * └────┴──────────┴─────────┘
 * 
 * MongoDB:
 * {
 *   _id: 1,
 *   name: "John",
 *   email: "j@e.com"
 * }
 */

// ============================================
// 2. NOSQL vs SQL
// ============================================

/**
 * NOSQL vs SQL:
 * 
 * ┌──────────────────┬──────────────────┬──────────────────┐
 * │ Aspect           │ SQL              │ NoSQL (MongoDB)  │
 * ├──────────────────┼──────────────────┼──────────────────┤
 * │ Data Model      │ Tables/Rows      │ Documents        │
 * │ Schema           │ Fixed            │ Flexible         │
 * │ Query Language   │ SQL              │ MongoDB Query    │
 * │ Scalability      │ Vertical         │ Horizontal       │
 * │ ACID             │ Full support     │ Limited          │
 * │ Relationships    │ Joins            │ Embedding/Refs   │
 * └──────────────────┴──────────────────┴──────────────────┘
 */

/**
 * SQL EXAMPLE:
 * 
 * CREATE TABLE users (
 *   id INT PRIMARY KEY,
 *   name VARCHAR(100),
 *   email VARCHAR(100)
 * );
 * 
 * SELECT * FROM users WHERE id = 1;
 */

/**
 * MONGODB EXAMPLE:
 * 
 * db.users.insertOne({
 *   name: "John",
 *   email: "john@example.com"
 * });
 * 
 * db.users.findOne({ _id: 1 });
 */

// ============================================
// 3. MONGODB FEATURES
// ============================================

/**
 * MONGODB FEATURES:
 * 
 * 1. Document Model
 *    - JSON-like documents
 *    - Flexible schema
 *    - Rich data types
 * 
 * 2. Indexing
 *    - Fast queries
 *    - Multiple index types
 *    - Text search
 * 
 * 3. Aggregation
 *    - Powerful data processing
 *    - Pipeline framework
 *    - Complex queries
 * 
 * 4. Replication
 *    - High availability
 *    - Data redundancy
 *    - Automatic failover
 * 
 * 5. Sharding
 *    - Horizontal scaling
 *    - Distribute data
 *    - Handle large datasets
 * 
 * 6. Ad-hoc Queries
 *    - Flexible queries
 *    - Range queries
 *    - Regular expressions
 */

// ============================================
// 4. MONGODB STRUCTURE
// ============================================

/**
 * MONGODB HIERARCHY:
 * 
 * Database
 *   └── Collection (like table)
 *         └── Document (like row)
 *               └── Field (like column)
 * 
 * Example:
 * 
 * myapp (Database)
 *   └── users (Collection)
 *         └── { _id: 1, name: "John" } (Document)
 *               └── name: "John" (Field)
 */

/**
 * DOCUMENT STRUCTURE:
 * 
 * {
 *   _id: ObjectId("..."),  // Primary key (auto-generated)
 *   name: "John",
 *   age: 30,
 *   email: "john@example.com",
 *   address: {
 *     street: "123 Main St",
 *     city: "New York"
 *   },
 *   hobbies: ["reading", "coding"]
 * }
 */

// ============================================
// 5. WHEN TO USE MONGODB
// ============================================

/**
 * WHEN TO USE MONGODB:
 * 
 * ✅ Use MongoDB when:
 * 
 * 1. Flexible Schema Needed
 *    - Schema changes frequently
 *    - Different document structures
 * 
 * 2. Large Scale Applications
 *    - Need horizontal scaling
 *    - Handle millions of documents
 * 
 * 3. Real-time Analytics
 *    - Fast read operations
 *    - Aggregation pipelines
 * 
 * 4. Content Management
 *    - Blog posts, articles
 *    - User-generated content
 * 
 * 5. IoT Applications
 *    - Time-series data
 *    - Sensor data
 * 
 * ❌ Don't Use MongoDB when:
 * 
 * 1. Complex Transactions
 *    - Need ACID guarantees
 *    - Financial transactions
 * 
 * 2. Complex Joins
 *    - Many relationships
 *    - Complex queries
 * 
 * 3. Fixed Schema
 *    - Schema rarely changes
 *    - Structured data
 */

// ============================================
// 6. MONGODB DATA TYPES
// ============================================

/**
 * MONGODB DATA TYPES:
 * 
 * - String
 * - Integer (32-bit, 64-bit)
 * - Double
 * - Boolean
 * - Date
 * - ObjectId
 * - Array
 * - Object (Embedded Document)
 * - Null
 * - Binary Data
 * - Regular Expression
 */

// Example Document with Various Types
const exampleDocument = {
  _id: new mongoose.Types.ObjectId(),
  name: "John",                    // String
  age: 30,                          // Integer
  salary: 50000.50,                 // Double
  isActive: true,                   // Boolean
  createdAt: new Date(),            // Date
  tags: ["developer", "nodejs"],    // Array
  address: {                        // Object
    street: "123 Main St",
    city: "New York"
  },
  metadata: null                     // Null
};

// ============================================
// 7. MONGODB vs OTHER DATABASES
// ============================================

/**
 * MONGODB vs MYSQL:
 * 
 * MongoDB:
 * - Document-based
 * - Flexible schema
 * - Horizontal scaling
 * - JSON-like queries
 * 
 * MySQL:
 * - Table-based
 * - Fixed schema
 * - Vertical scaling
 * - SQL queries
 */

/**
 * MONGODB vs REDIS:
 * 
 * MongoDB:
 * - Persistent storage
 * - Complex queries
 * - Full database features
 * 
 * Redis:
 * - In-memory
 * - Simple key-value
 * - Caching
 */

// ============================================
// SUMMARY
// ============================================

/**
 * MONGODB SUMMARY:
 * 
 * 1. Definition: NoSQL document database
 * 2. Structure: Database → Collection → Document → Field
 * 3. Features: Flexible schema, indexing, aggregation
 * 4. Use Cases: Flexible schema, large scale, real-time
 * 5. Data Types: String, Number, Boolean, Date, Array, Object
 * 6. Advantages: Flexibility, scalability, performance
 */