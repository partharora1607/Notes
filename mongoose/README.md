# Mongoose - Complete Guide

Comprehensive Mongoose guide from basics to advanced topics.

## 📁 Folder Structure

```
mongoose/
├── basics/
│   ├── 01-what-is-mongoose.js
│   ├── 02-installation-and-connection.js
│   ├── 03-schemas-and-models.js
│   ├── 04-crud-operations.js
│   ├── 05-queries-and-methods.js
│   ├── 06-middleware-and-hooks.js
│   └── README.md
├── advance/
│   ├── 01-population-and-references.js
│   ├── 02-transactions.js
│   ├── 03-validation.js
│   ├── 04-plugins-and-performance.js
│   └── README.md
└── README.md (this file)
```

## 🎯 Quick Start

### Installation
```bash
npm install mongoose
```

### Connection
```javascript
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/myapp');
```

### Basic Usage
```javascript
const userSchema = new mongoose.Schema({
  name: String,
  email: String
});

const User = mongoose.model('User', userSchema);

const user = await User.create({
  name: 'John',
  email: 'john@example.com'
});
```

## 📚 Basics Topics

1. **What is Mongoose** - ODM, vs native driver, features
2. **Installation & Connection** - Setup, connection strings, events
3. **Schemas & Models** - Data modeling, types, methods, virtuals
4. **CRUD Operations** - Create, Read, Update, Delete
5. **Queries & Methods** - Query chaining, operators, methods
6. **Middleware & Hooks** - Pre/post hooks, document/query middleware

## 📚 Advanced Topics

1. **Population & References** - Automatic reference fetching
2. **Transactions** - ACID properties, multi-document operations
3. **Validation** - Built-in, custom, async validators
4. **Plugins & Performance** - Reusable functionality, optimization

## 🔑 Key Concepts

### Mongoose Structure
- **Schema** → **Model** → **Document**
- Schema defines structure
- Model creates documents
- Document is instance

### CRUD Operations
- **Create**: `create()`, `save()`, `insertMany()`
- **Read**: `find()`, `findOne()`, `findById()`
- **Update**: `updateOne()`, `updateMany()`, `findByIdAndUpdate()`
- **Delete**: `deleteOne()`, `deleteMany()`, `findByIdAndDelete()`

### Queries
- **Chaining**: `where()`, `select()`, `sort()`, `limit()`
- **Operators**: `$gt`, `$gte`, `$in`, `$and`, `$or`
- **Methods**: Instance and static methods

### Middleware
- **Document**: `save`, `remove`, `validate`
- **Query**: `find`, `update`, `delete`
- **Use for**: Validation, hashing, timestamps

### Population
- **References**: Store ObjectId
- **Populate**: Automatically fetch documents
- **Nested**: Multiple levels

## 🚀 Best Practices

1. **Schema Design**: Use appropriate types and options
2. **Validation**: Validate all inputs
3. **Middleware**: Use hooks for business logic
4. **Performance**: Use lean(), select(), indexes
5. **Transactions**: Use for critical operations
6. **Error Handling**: Always handle errors

## 📖 Related Topics

- MongoDB (see `/mongodb` folder)
- Express.js (see `/expressjs` folder)
- Node.js (see `/nodejs-complete-guide.js`)

## 💡 Learning Path

1. **Basics**: Start with Mongoose fundamentals
2. **CRUD**: Master create, read, update, delete
3. **Queries**: Learn query chaining and operators
4. **Middleware**: Understand hooks and middleware
5. **Advanced**: Population, transactions, validation
6. **Production**: Performance optimization, best practices