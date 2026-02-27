# MongoDB - Advanced

This folder contains advanced MongoDB topics for production systems.

## 📚 Files Overview

### 01-aggregation-pipeline.js
**Aggregation Pipeline**
- What is aggregation
- Pipeline stages ($match, $group, $project, $sort, $limit, $skip, $unwind, $lookup, $facet)
- Aggregation operators
- Accumulator operators ($sum, $avg, $min, $max, $first, $last, $push, $addToSet)
- Arithmetic operators ($add, $subtract, $multiply, $divide)
- Date operators ($year, $month, $dayOfMonth)
- String operators ($concat, $toLower, $toUpper)
- Conditional operators ($cond, $ifNull, $switch)
- Advanced examples (sales reports, user analytics)
- Facet stage for multiple pipelines

**Key Concepts:**
- Pipeline = Documents pass through stages
- Stages transform documents
- Operators perform calculations
- Use for complex data processing

### 02-indexing.js
**Indexing**
- What is indexing
- Types of indexes (Single, Compound, Multikey, Text, Geospatial, TTL, Sparse, Unique)
- Creating indexes (Schema, createIndex(), ensureIndex())
- Index strategies
- Performance optimization
- Checking index usage (explain())
- Best practices
- Complete indexing examples

**Key Concepts:**
- Index = Fast data access
- Single field = One field
- Compound = Multiple fields (order matters)
- Text = Full-text search
- TTL = Auto-delete after time
- Monitor index usage

### 03-transactions.js
**Transactions**
- What are transactions
- When to use transactions
- Transaction syntax
- Multiple operation examples
- Error handling
- Retry logic
- Money transfer example
- Order processing example

**Key Concepts:**
- Transactions = All or nothing
- ACID properties
- Requires replica set
- Use for multiple document operations
- Always handle errors

## 🎯 Learning Path

1. Start with **01-aggregation-pipeline.js** for data processing
2. Master **02-indexing.js** for performance
3. Study **03-transactions.js** for data consistency

## 🔑 Key Takeaways

- **Aggregation** = Complex data processing
- **Indexing** = Fast queries
- **Transactions** = Data consistency
- **Performance** = Indexes + efficient queries
- **Best Practices** = Monitor and optimize

## 📖 Related Topics

- MongoDB Basics (see `/basics` folder)
- Express.js (see `/expressjs` folder)
- Performance Optimization

## 🚀 Production Considerations

- **Performance**: Use indexes, optimize queries
- **Scalability**: Sharding, replication
- **Consistency**: Transactions for critical operations
- **Monitoring**: Use explain() to analyze queries
- **Best Practices**: Index frequently queried fields