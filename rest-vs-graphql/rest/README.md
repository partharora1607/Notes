# REST API - Complete Guide

This folder contains comprehensive REST API concepts and best practices.

## 📚 Files Overview

### 01-what-is-rest.js
**What is REST?**
- REST definition and history
- REST vs RESTful
- REST principles (6 constraints)
- REST architecture
- REST characteristics
- REST vs other architectures (SOAP, RPC)

**Key Concepts:**
- REST = Architectural style
- RESTful = API following REST principles
- Resource-based, stateless, HTTP methods

### 02-restful-principles.js
**RESTful Principles**
- Six REST constraints in detail:
  1. Client-Server Architecture
  2. Stateless
  3. Cacheable
  4. Uniform Interface
  5. Layered System
  6. Code on Demand (Optional)
- Resource identification
- HTTP methods usage
- Stateless communication
- Cacheability

**Key Concepts:**
- Stateless = No server-side sessions
- Cacheable = Responses can be cached
- Uniform Interface = Consistent interaction

### 03-http-methods-and-status-codes.js
**HTTP Methods & Status Codes**
- HTTP Methods: GET, POST, PUT, PATCH, DELETE
- Method semantics (safe, idempotent)
- Status codes (2xx, 4xx, 5xx)
- Complete CRUD operations
- Proper status code usage

**Key Concepts:**
- GET: Safe, idempotent, cacheable
- POST: Create, not idempotent
- PUT: Replace, idempotent
- PATCH: Partial update, idempotent
- DELETE: Delete, idempotent

### 04-rest-api-design.js
**REST API Design**
- URL design principles
- Resource naming conventions
- API versioning strategies
- Pagination (offset & cursor-based)
- Filtering & sorting
- Error handling format
- Response format standards
- Complete API design example

**Key Concepts:**
- URLs: Nouns, plural, hierarchical
- Versioning: URL versioning recommended
- Pagination: Offset or cursor-based
- Consistent error format

### 05-rest-best-practices.js
**REST Best Practices**
- URL design rules
- HTTP method usage
- Status code best practices
- Error handling patterns
- Security (authentication, authorization, validation)
- Performance (caching, pagination, compression)

**Key Concepts:**
- Security: Auth, validation, rate limiting
- Performance: Caching, pagination
- Consistency: Follow conventions

## 🎯 Learning Path

1. Start with **01-what-is-rest.js** to understand REST basics
2. Learn **02-restful-principles.js** for REST constraints
3. Study **03-http-methods-and-status-codes.js** for HTTP usage
4. Master **04-rest-api-design.js** for API design
5. Follow **05-rest-best-practices.js** for best practices

## 🔑 Key Takeaways

- **REST** = Architectural style for web services
- **RESTful** = API following REST principles
- **Stateless** = No server-side sessions
- **Resource-based** = Everything is a resource
- **HTTP Methods** = Semantic meaning (GET, POST, etc.)
- **Status Codes** = Indicate success/failure
- **URLs** = Nouns, plural, hierarchical

## 📖 Related Topics

- GraphQL (see `/graphql` folder)
- Express.js (see `/expressjs` folder)
- HTTP Protocol (see `/http-deep-dive.js`)

## 🚀 Next Steps

After mastering REST, explore:
- GraphQL for flexible queries
- Advanced REST patterns
- API versioning strategies
- Performance optimization