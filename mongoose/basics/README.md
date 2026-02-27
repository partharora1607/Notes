# Mongoose - Basics

This folder contains fundamental Mongoose concepts and operations.

## 📚 Files Overview

### 01-what-is-mongoose.js
**What is Mongoose?**
- Mongoose definition (ODM)
- Mongoose vs Native MongoDB Driver
- Mongoose features
- Mongoose structure (Schema → Model → Document)
- When to use Mongoose

**Key Concepts:**
- Mongoose = ODM for MongoDB
- Schema-based solution
- Built on MongoDB native driver
- Makes MongoDB easier to use

### 02-installation-and-connection.js
**Installation & Connection**
- Installation (npm install mongoose)
- Basic connection
- Connection strings (local, Atlas)
- Connection options
- Environment variables
- Connection events
- Reconnection handling
- Connection pooling
- Multiple connections

**Key Concepts:**
- Connection: mongoose.connect(uri, options)
- Events: connected, error, disconnected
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
- Pre/post hooks

**Key Concepts:**
- Schema = Document structure
- Model = Schema + Collection name
- Methods = Instance and static methods
- Virtuals = Computed properties

### 04-crud-operations.js
**CRUD Operations**
- **Create**: save(), create(), insertMany()
- **Read**: find(), findOne(), findById()
- **Update**: save(), updateOne(), updateMany(), findByIdAndUpdate()
- **Delete**: deleteOne(), deleteMany(), findByIdAndDelete()
- Complete examples

**Key Concepts:**
- Create: Multiple methods available
- Read: find() for multiple, findOne() for single
- Update: Use $set operator
- Delete: Multiple delete methods

### 05-queries-and-methods.js
**Queries & Methods**
- Query basics
- Query chaining
- Query methods (select, sort, limit, skip, lean)
- Query operators
- Instance methods
- Static methods
- Query helpers

**Key Concepts:**
- Query Chaining: where(), select(), sort(), limit()
- Operators: $gt, $gte, $in, $and, $or
- Methods: Instance and static methods

### 06-middleware-and-hooks.js
**Middleware & Hooks**
- What is middleware
- Document middleware (save, remove, validate)
- Query middleware (find, update, delete)
- Aggregate middleware
- Conditional middleware
- Async middleware
- Complete examples

**Key Concepts:**
- Hooks: Pre/post operations
- Document: save, remove, validate
- Query: find, update, delete
- Use for: Validation, hashing, timestamps

## 🎯 Learning Path

1. Start with **01-what-is-mongoose.js** to understand Mongoose
2. Learn **02-installation-and-connection.js** for setup
3. Study **03-schemas-and-models.js** for data modeling
4. Master **04-crud-operations.js** for basic operations
5. Practice **05-queries-and-methods.js** for querying
6. Understand **06-middleware-and-hooks.js** for middleware

## 🔑 Key Takeaways

- **Mongoose** = ODM for MongoDB
- **Schema** = Defines document structure
- **Model** = Schema + Collection name
- **CRUD** = Create, Read, Update, Delete
- **Middleware** = Hooks for operations
- **Methods** = Instance and static methods

## 📖 Related Topics

- MongoDB (see `/mongodb` folder)
- Population (see `/advance/01-population-and-references.js`)
- Transactions (see `/advance/02-transactions.js`)

## 🚀 Next Steps

After mastering the basics, proceed to the **advance** folder for:
- Population and references
- Transactions
- Validation
- Plugins and performance