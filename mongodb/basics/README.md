# MongoDB - Basics

This folder contains fundamental MongoDB concepts and operations.

## 📚 Files Overview

### 01-what-is-mongodb.js
**What is MongoDB?**
- MongoDB definition and history
- NoSQL vs SQL comparison
- MongoDB features
- MongoDB structure (Database → Collection → Document)
- When to use MongoDB
- Data types

**Key Concepts:**
- MongoDB = NoSQL document database
- Documents stored as BSON (Binary JSON)
- Flexible schema
- Horizontal scaling

### 02-installation-and-connection.js
**Installation & Connection**
- Installation (npm install mongoose)
- MongoDB connection (native and Mongoose)
- Connection strings (local, Atlas, authenticated)
- Connection options
- Environment variables
- Connection events
- Reconnection handling
- Connection pooling
- Multiple databases

**Key Concepts:**
- Mongoose = ODM for MongoDB
- Connection string format
- Connection events: connected, error, disconnected
- Use environment variables for connection strings

### 03-schemas-and-models.js
**Schemas & Models**
- What is a schema
- Creating schemas
- Schema types (String, Number, Date, Array, Object, etc.)
- Schema options (required, default, unique, validate, enum)
- Models
- Instance methods
- Static methods
- Virtuals
- Pre/post hooks (middleware)

**Key Concepts:**
- Schema = Document structure
- Model = Schema + Collection name
- Methods = Instance and static methods
- Virtuals = Computed properties
- Hooks = Pre/post middleware

### 04-crud-operations.js
**CRUD Operations**
- **Create**: save(), create(), insertMany()
- **Read**: find(), findOne(), findById()
- **Update**: save(), updateOne(), updateMany(), findByIdAndUpdate()
- **Delete**: deleteOne(), deleteMany(), findByIdAndDelete()
- Bulk operations
- Complete examples

**Key Concepts:**
- Create: Multiple methods available
- Read: find() for multiple, findOne() for single
- Update: Use $set operator
- Delete: Multiple delete methods

### 05-queries-and-operators.js
**Queries & Operators**
- Query basics
- Comparison operators ($eq, $ne, $gt, $gte, $lt, $lte, $in, $nin)
- Logical operators ($and, $or, $nor, $not)
- Array operators ($all, $elemMatch, $size)
- Element operators ($exists, $type)
- Evaluation operators ($regex, $expr)
- Nested field queries
- Sorting, limiting, skipping
- Multiple examples

**Key Concepts:**
- Comparison: $gt, $gte, $lt, $lte, $in
- Logical: $and, $or, $nor
- Array: $all, $elemMatch, $size
- Use dot notation for nested fields

## 🎯 Learning Path

1. Start with **01-what-is-mongodb.js** to understand MongoDB basics
2. Learn **02-installation-and-connection.js** for setup
3. Study **03-schemas-and-models.js** for data modeling
4. Master **04-crud-operations.js** for basic operations
5. Practice **05-queries-and-operators.js** for querying

## 🔑 Key Takeaways

- **MongoDB** = NoSQL document database
- **Schema** = Defines document structure
- **Model** = Schema + Collection name
- **CRUD** = Create, Read, Update, Delete
- **Operators** = $gt, $gte, $in, $and, $or, etc.
- **Queries** = Use operators for filtering

## 📖 Related Topics

- Aggregation (see `/advance/01-aggregation-pipeline.js`)
- Indexing (see `/advance/02-indexing.js`)
- Transactions (see `/advance/03-transactions.js`)

## 🚀 Next Steps

After mastering the basics, proceed to the **advance** folder for:
- Aggregation pipeline
- Indexing strategies
- Transactions
- Performance optimization