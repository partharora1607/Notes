# PostgreSQL - Complete Guide

Comprehensive PostgreSQL guide from basics to advanced topics.

## 📁 Folder Structure

```
postgresql/
├── basics/
│   ├── 01-what-is-postgresql.js
│   ├── 02-installation-and-connection.js
│   ├── 03-schemas-and-tables.js
│   ├── 04-crud-operations.js
│   ├── 05-queries-and-joins.js
│   └── README.md
├── advance/
│   ├── 01-indexing.js
│   ├── 02-transactions-and-acid.js
│   ├── 03-sql-questions.js
│   └── README.md
└── README.md (this file)
```

## 🎯 Quick Start

### Installation
```bash
npm install pg
```

### Connection
```javascript
const { Pool } = require('pg');
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});
```

### Basic Usage
```javascript
const result = await pool.query('SELECT * FROM users WHERE id = $1', [1]);
console.log(result.rows);
```

## 📚 Basics Topics

1. **What is PostgreSQL** - Definition, SQL vs NoSQL, features
2. **Installation & Connection** - Setup, connection pooling
3. **Schemas & Tables** - Data modeling, constraints, indexes
4. **CRUD Operations** - Create, Read, Update, Delete
5. **Queries & Joins** - WHERE, JOINs, subqueries, aggregations

## 📚 Advanced Topics

1. **Indexing** - Performance optimization, index types, strategies
2. **Transactions & ACID** - ACID properties, isolation levels
3. **SQL Questions** - Advanced queries, window functions, CTEs

## 🔑 Key Concepts

### PostgreSQL Structure
- **Database** → **Schema** → **Table** → **Row** → **Column**
- Relational database (SQL)
- ACID compliant

### CRUD Operations
- **Create**: `INSERT INTO ... VALUES`
- **Read**: `SELECT ... FROM ... WHERE`
- **Update**: `UPDATE ... SET ... WHERE`
- **Delete**: `DELETE FROM ... WHERE`

### Queries
- **WHERE**: Filter rows
- **JOIN**: Combine tables (INNER, LEFT, RIGHT, FULL OUTER)
- **Aggregations**: COUNT, SUM, AVG, MIN, MAX, GROUP BY

### Indexing
- **B-tree**: Default index type
- **GIN**: Arrays and full-text search
- **BRIN**: Large tables with natural ordering

### Transactions
- **ACID**: Atomicity, Consistency, Isolation, Durability
- **Isolation Levels**: READ COMMITTED, REPEATABLE READ, SERIALIZABLE

## 🚀 Best Practices

1. **Connection Pooling**: Use Pool, not Client
2. **Parameterized Queries**: Prevent SQL injection
3. **Indexing**: Index frequently queried columns
4. **Transactions**: Use for critical operations
5. **Error Handling**: Always handle errors
6. **Environment Variables**: Store credentials securely

## 📖 Related Topics

- MongoDB (see `/mongodb` folder)
- Express.js (see `/expressjs` folder)
- REST API (see `/rest-vs-graphql/rest` folder)

## 💡 Learning Path

1. **Basics**: Start with PostgreSQL fundamentals
2. **CRUD**: Master create, read, update, delete
3. **Queries**: Learn JOINs and aggregations
4. **Advanced**: Indexing, transactions, advanced queries
5. **Production**: Performance optimization, best practices