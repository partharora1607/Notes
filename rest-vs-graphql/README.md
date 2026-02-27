# REST vs GraphQL - Complete Guide

Comprehensive comparison and guide for REST and GraphQL APIs.

## 📁 Folder Structure

```
rest-vs-graphql/
├── rest/
│   ├── 01-what-is-rest.js
│   ├── 02-restful-principles.js
│   ├── 03-http-methods-and-status-codes.js
│   ├── 04-rest-api-design.js
│   ├── 05-rest-best-practices.js
│   └── README.md
├── graphql/
│   ├── 01-what-is-graphql.js
│   ├── 02-graphql-problems-solved.js
│   ├── 03-graphql-schema-and-types.js
│   └── README.md
└── README.md (this file)
```

## 🎯 Quick Comparison

### REST
- ✅ Simple and familiar
- ✅ Easy caching
- ✅ Multiple endpoints
- ✅ Standard HTTP
- ❌ Over-fetching
- ❌ Under-fetching
- ❌ Versioning needed

### GraphQL
- ✅ Single endpoint
- ✅ No over-fetching
- ✅ No under-fetching
- ✅ Type system
- ✅ Self-documenting
- ❌ Complex caching
- ❌ Steeper learning curve

## 📚 REST Topics Covered

1. **What is REST** - Definition, principles, architecture
2. **RESTful Principles** - Six constraints, stateless, cacheable
3. **HTTP Methods & Status Codes** - GET, POST, PUT, PATCH, DELETE
4. **REST API Design** - URLs, versioning, pagination, filtering
5. **Best Practices** - Security, performance, error handling

## 📚 GraphQL Topics Covered

1. **What is GraphQL** - Definition, problems solved, architecture
2. **Problems Solved** - Over-fetching, under-fetching, versioning
3. **Schema & Types** - Type system, scalars, objects, inputs

## 🔄 When to Use REST

- Simple CRUD operations
- Caching is important
- File uploads
- Well-defined resources
- Team familiar with REST

## 🔄 When to Use GraphQL

- Complex data requirements
- Multiple clients (web, mobile)
- Rapid frontend iteration
- Need to reduce over-fetching
- Type safety important

## 🚀 Getting Started

1. **For REST**: Start with `rest/01-what-is-rest.js`
2. **For GraphQL**: Start with `graphql/01-what-is-graphql.js`
3. **Compare**: Read both to understand differences

## 📖 Additional Resources

- Express.js (see `/expressjs` folder)
- HTTP Deep Dive (see `/http-deep-dive.js`)
- Authentication (see `/authentication` folder)
- Authorization (see `/authorization` folder)

## 💡 Key Takeaways

- **REST** = Simple, standard, cacheable
- **GraphQL** = Flexible, efficient, type-safe
- **Choose** based on your needs
- **Both** have their place in modern development