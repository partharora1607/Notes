# PostgreSQL - Basics

This folder contains fundamental PostgreSQL concepts and operations.

## 📚 Files Overview

### 01-what-is-postgresql.js
**What is PostgreSQL?**
- PostgreSQL definition and history
- SQL vs NoSQL comparison
- PostgreSQL features
- PostgreSQL structure (Database → Schema → Table → Row)
- When to use PostgreSQL
- Data types

**Key Concepts:**
- PostgreSQL = Open-source relational database
- ACID compliant
- Uses SQL (Structured Query Language)
- Fixed schema

### 02-installation-and-connection.js
**Installation & Connection**
- Installation (npm install pg)
- PostgreSQL connection (Client and Pool)
- Connection strings
- Environment variables
- Connection options
- Error handling
- Connection pooling best practices
- Transactions

**Key Concepts:**
- Pool = Connection pool (recommended)
- Client = Single connection
- Connection string format
- Use environment variables for credentials

### 03-schemas-and-tables.js
**Schemas & Tables**
- What is a schema
- Creating tables
- Data types (Numeric, Character, Date/Time, JSON, Arrays, UUID)
- Constraints (Primary key, Foreign key, Unique, Check, Not null)
- Indexes
- Altering tables

**Key Concepts:**
- Schema = Namespace for database objects
- Table = Stores data in rows and columns
- Constraints = Data integrity rules
- Indexes = Improve query performance

### 04-crud-operations.js
**CRUD Operations**
- **Create**: INSERT INTO ... VALUES, INSERT ... RETURNING
- **Read**: SELECT with WHERE, ORDER BY, LIMIT, OFFSET
- **Update**: UPDATE ... SET ... WHERE, UPDATE ... RETURNING
- **Delete**: DELETE FROM ... WHERE, DELETE ... RETURNING
- Complete examples

**Key Concepts:**
- INSERT: Create new rows
- SELECT: Read data
- UPDATE: Modify existing rows
- DELETE: Remove rows
- Use parameterized queries ($1, $2, ...)

### 05-queries-and-joins.js
**Queries & Joins**
- WHERE clauses and operators
- JOIN types (INNER, LEFT, RIGHT, FULL OUTER)
- Subqueries (Scalar, EXISTS, IN)
- Aggregations (COUNT, SUM, AVG, MIN, MAX, GROUP BY, HAVING)
- Multiple examples

**Key Concepts:**
- WHERE: Filter rows
- JOIN: Combine tables
- Subqueries: Nested queries
- Aggregations: Group and calculate

## 🎯 Learning Path

1. Start with **01-what-is-postgresql.js** to understand PostgreSQL basics
2. Learn **02-installation-and-connection.js** for setup
3. Study **03-schemas-and-tables.js** for data modeling
4. Master **04-crud-operations.js** for basic operations
5. Practice **05-queries-and-joins.js** for querying

## 🔑 Key Takeaways

- **PostgreSQL** = Open-source relational database
- **SQL** = Structured Query Language
- **Schema** = Namespace for database objects
- **CRUD** = Create, Read, Update, Delete
- **JOINs** = Combine data from multiple tables
- **Transactions** = ACID compliant operations

## 📖 Related Topics

- Indexing (see `/advance/01-indexing.js`)
- Transactions & ACID (see `/advance/02-transactions-and-acid.js`)
- SQL Questions (see `/advance/03-sql-questions.js`)

## 🚀 Next Steps

After mastering the basics, proceed to the **advance** folder for:
- Indexing strategies
- Transactions and ACID properties
- Advanced SQL queries
- Performance optimization