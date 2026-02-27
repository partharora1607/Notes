# MongoDB - Complete Guide

Comprehensive MongoDB guide from basics to advanced topics.

## 📁 Folder Structure

```
mongodb/
├── basics/
│   ├── 01-what-is-mongodb.js
│   ├── 02-installation-and-connection.js
│   ├── 03-schemas-and-models.js
│   ├── 04-crud-operations.js
│   ├── 05-queries-and-operators.js
│   └── README.md
├── advance/
│   ├── 01-aggregation-pipeline.js
│   ├── 02-indexing.js
│   ├── 03-transactions.js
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

1. **What is MongoDB** - Definition, NoSQL vs SQL, features
2. **Installation & Connection** - Setup, connection strings, events
3. **Schemas & Models** - Data modeling, types, methods, hooks
4. **CRUD Operations** - Create, Read, Update, Delete
5. **Queries & Operators** - Filtering, comparison, logical operators

## 📚 Advanced Topics

1. **Aggregation Pipeline** - Complex data processing, stages, operators
2. **Indexing** - Performance optimization, index types, strategies
3. **Transactions** - ACID properties, multi-document operations

## 🔑 Key Concepts

### MongoDB Structure
- **Database** → **Collection** → **Document** → **Field**
- Documents stored as BSON (Binary JSON)
- Flexible schema

### CRUD Operations
- **Create**: `create()`, `save()`, `insertMany()`
- **Read**: `find()`, `findOne()`, `findById()`
- **Update**: `updateOne()`, `updateMany()`, `findByIdAndUpdate()`
- **Delete**: `deleteOne()`, `deleteMany()`, `findByIdAndDelete()`

### Queries
- Comparison: `$gt`, `$gte`, `$lt`, `$lte`, `$in`, `$nin`
- Logical: `$and`, `$or`, `$nor`, `$not`
- Array: `$all`, `$elemMatch`, `$size`

### Aggregation
- Stages: `$match`, `$group`, `$project`, `$sort`, `$unwind`, `$lookup`
- Operators: `$sum`, `$avg`, `$min`, `$max`, `$add`, `$multiply`

### Indexing
- Types: Single, Compound, Text, Geospatial, TTL
- Strategy: Index frequently queried fields
- Performance: Use `explain()` to verify

## 🚀 Best Practices

1. **Schema Design**: Use appropriate data types
2. **Indexing**: Index frequently queried fields
3. **Queries**: Use operators efficiently
4. **Performance**: Monitor slow queries
5. **Transactions**: Use for critical operations
6. **Error Handling**: Always handle errors

## 📖 Related Topics

- Express.js (see `/expressjs` folder)
- Authentication (see `/authentication` folder)
- REST API (see `/rest-vs-graphql/rest` folder)

## 💡 Learning Path

1. **Basics**: Start with MongoDB fundamentals
2. **CRUD**: Master create, read, update, delete
3. **Queries**: Learn operators and filtering
4. **Advanced**: Aggregation, indexing, transactions
5. **Production**: Performance optimization, best practices