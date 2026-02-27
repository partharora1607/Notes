# Prisma - Advanced

This folder contains advanced Prisma topics for production systems.

## 📚 Files Overview

### 01-migrations.js
**Migrations**
- What are migrations
- Creating migrations (npx prisma migrate dev)
- Applying migrations (npx prisma migrate deploy)
- Migration commands (dev, deploy, reset, status)
- Migration workflow
- Custom migrations
- Migration best practices

**Key Concepts:**
- Migrations = Version control for schema
- Create: npx prisma migrate dev --name name
- Apply: npx prisma migrate deploy
- Status: npx prisma migrate status
- Best Practice: Review and test migrations

### 02-transactions.js
**Transactions**
- What are transactions
- Interactive transactions ($transaction)
- Batch transactions
- Transaction options (maxWait, timeout, isolationLevel)
- Multiple examples (bank transfer, order processing)
- Error handling

**Key Concepts:**
- Transactions = All or nothing
- Interactive: $transaction(async (tx) => { ... })
- Batch: $transaction([...operations])
- Options: maxWait, timeout, isolationLevel
- Use for: Multiple operations that must succeed together
- Error Handling: Automatic rollback

### 03-raw-queries.js
**Raw Queries**
- What are raw queries
- $queryRaw (SELECT queries)
- $executeRaw (INSERT, UPDATE, DELETE)
- Prisma.sql syntax
- Complex join queries
- Aggregation queries
- When to use raw queries
- Parameterized queries

**Key Concepts:**
- Raw Queries = Execute SQL directly
- $queryRaw: SELECT queries
- $executeRaw: INSERT, UPDATE, DELETE
- Prisma.sql: Alternative syntax
- Use when: Complex queries or performance critical
- Security: Always use parameterized queries

### 04-performance-and-best-practices.js
**Performance & Best Practices**
- Performance optimization
- Connection pooling
- Query optimization (select, indexes, distinct)
- Error handling (Prisma error codes)
- Type safety
- Prisma Studio
- Best practices
- Common patterns

**Key Concepts:**
- Performance: Use select(), indexes, pooling
- Error Codes: P2002 (unique), P2025 (not found), P2003 (foreign key)
- Type Safety: Auto-generated types
- Prisma Studio: Visual database browser
- Best Practices: Optimize queries, handle errors

### 05-advanced-schema-features.js
**Advanced Schema Features**
- Enums
- Composite types (MongoDB)
- Indexes (single, composite, unique)
- Constraints
- Default values
- Multiple examples

**Key Concepts:**
- Enums: Define allowed values
- Composite Types: Nested objects (MongoDB)
- Indexes: Improve query performance
- Constraints: @id, @unique, @default

### 06-aggregations-and-grouping.js
**Aggregations & Grouping**
- Count operations
- Aggregate functions (_count, _avg, _sum, _min, _max)
- Group By
- Group By multiple fields
- Having clause
- Complete examples (sales reports)

**Key Concepts:**
- Count: count()
- Aggregate: aggregate({ _count, _avg, _sum, _min, _max })
- Group By: groupBy({ by: [...], _count, _sum, etc. })
- Having: Filter grouped results

## 🎯 Learning Path

1. Start with **01-migrations.js** for schema management
2. Master **02-transactions.js** for data consistency
3. Study **03-raw-queries.js** for complex queries
4. Learn **04-performance-and-best-practices.js** for optimization

## 🔑 Key Takeaways

- **Migrations** = Schema version control
- **Transactions** = Data consistency
- **Raw Queries** = Complex SQL operations
- **Performance** = Optimize queries and connections
- **Best Practices** = Select fields, use indexes, monitor

## 📖 Related Topics

- Prisma Basics (see `/basics` folder)
- PostgreSQL (see `/postgresql` folder)
- Performance Optimization

## 🚀 Production Considerations

- **Migrations**: Review and test before production
- **Transactions**: Use for critical operations
- **Performance**: Use select(), indexes, pooling
- **Monitoring**: Log queries, monitor performance
- **Best Practices**: Handle errors, optimize queries