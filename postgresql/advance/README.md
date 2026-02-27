# PostgreSQL - Advanced

This folder contains advanced PostgreSQL topics for production systems.

## 📚 Files Overview

### 01-indexing.js
**Indexing**
- What is indexing
- Types of indexes (B-tree, Hash, GIN, BRIN, Partial, Expression, Unique, Composite)
- Creating indexes
- Index strategies
- Performance optimization
- Checking index usage (EXPLAIN ANALYZE)
- Best practices

**Key Concepts:**
- Index = Fast data access
- B-tree = Default index type
- GIN = For arrays and full-text search
- Monitor index usage

### 02-transactions-and-acid.js
**Transactions & ACID**
- What are transactions
- ACID properties (Atomicity, Consistency, Isolation, Durability)
- Transaction syntax (BEGIN, COMMIT, ROLLBACK)
- Isolation levels (READ COMMITTED, REPEATABLE READ, SERIALIZABLE)
- Multiple examples (bank transfer, order processing)

**Key Concepts:**
- Transactions = All or nothing
- ACID = Guarantees data integrity
- Isolation levels = Control concurrency
- Use for critical operations

### 03-sql-questions.js
**SQL Questions**
10 common SQL questions with solutions:
1. Total Sales by Product
2. Sales by Month
3. Top Customers
4. Products Never Ordered
5. Customer Lifetime Value
6. Monthly Growth Rate
7. Running Total
8. Rank Customers
9. Second Highest Salary
10. Comprehensive Sales Report

**Key Concepts:**
- JOINs for related data
- Window functions for rankings
- CTEs for complex queries
- Aggregations for calculations

## 🎯 Learning Path

1. Start with **01-indexing.js** for performance
2. Master **02-transactions-and-acid.js** for data integrity
3. Practice **03-sql-questions.js** for advanced queries

## 🔑 Key Takeaways

- **Indexing** = Fast queries
- **Transactions** = Data consistency
- **ACID** = Guarantees reliability
- **Window Functions** = Advanced analytics
- **CTEs** = Complex query organization

## 📖 Related Topics

- PostgreSQL Basics (see `/basics` folder)
- Performance Optimization
- Database Design

## 🚀 Production Considerations

- **Performance**: Use indexes, optimize queries
- **Consistency**: Use transactions for critical operations
- **Monitoring**: Use EXPLAIN ANALYZE
- **Best Practices**: Index foreign keys, monitor usage