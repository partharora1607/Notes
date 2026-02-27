/**
 * ============================================
 * GRAPHQL PROBLEMS SOLVED
 * ============================================
 * 
 * Detailed explanation of problems GraphQL solves
 * with examples and comparisons
 */

// ============================================
// PROBLEM 1: OVER-FETCHING
// ============================================

/**
 * OVER-FETCHING:
 * 
 * Getting more data than you need.
 * Wastes bandwidth and processing.
 */

// REST Example - Over-fetching
// GET /api/users/123
// Response:
{
  "id": 123,
  "name": "John",
  "email": "john@example.com",
  "phone": "123-456-7890",
  "address": "123 Main St",
  "bio": "Long bio text...",
  "avatar": "https://...",
  "createdAt": "2023-01-01",
  "updatedAt": "2023-01-02",
  "lastLogin": "2023-01-15",
  "preferences": { ... },
  "settings": { ... }
  // But you only need: id and name
}

// GraphQL Solution - No over-fetching
// Query:
query {
  user(id: 123) {
    id
    name
  }
}

// Response:
{
  "data": {
    "user": {
      "id": 123,
      "name": "John"
    }
  }
}
// Only what you asked for!

// ============================================
// PROBLEM 2: UNDER-FETCHING
// ============================================

/**
 * UNDER-FETCHING:
 * 
 * Not getting enough data in one request.
 * Requires multiple API calls.
 */

// REST Example - Under-fetching
// Need to make multiple requests:

// Request 1: Get user
// GET /api/users/123
{
  "id": 123,
  "name": "John"
}

// Request 2: Get user's posts
// GET /api/users/123/posts
{
  "posts": [
    { "id": 1, "title": "Post 1" },
    { "id": 2, "title": "Post 2" }
  ]
}

// Request 3: Get comments for each post
// GET /api/posts/1/comments
// GET /api/posts/2/comments

// Total: 3+ requests needed!

// GraphQL Solution - One request
// Query:
query {
  user(id: 123) {
    name
    posts {
      title
      comments {
        text
        author {
          name
        }
      }
    }
  }
}

// Response: All data in one request!
{
  "data": {
    "user": {
      "name": "John",
      "posts": [
        {
          "title": "Post 1",
          "comments": [
            {
              "text": "Great post!",
              "author": { "name": "Jane" }
            }
          ]
        }
      ]
    }
  }
}

// ============================================
// PROBLEM 3: MULTIPLE ENDPOINTS
// ============================================

/**
 * MULTIPLE ENDPOINTS:
 * 
 * REST requires different endpoints for different resources.
 * GraphQL uses a single endpoint.
 */

// REST: Multiple Endpoints
// GET /api/users
// GET /api/posts
// GET /api/comments
// GET /api/categories
// GET /api/tags
// ... many more

// GraphQL: Single Endpoint
// POST /graphql
// All queries go to the same endpoint!

// Example:
// Query 1:
query {
  users {
    name
  }
}

// Query 2:
query {
  posts {
    title
  }
}

// Both go to: POST /graphql

// ============================================
// PROBLEM 4: API VERSIONING
// ============================================

/**
 * VERSIONING:
 * 
 * REST APIs need versioning when structure changes.
 * GraphQL can evolve without breaking changes.
 */

// REST: Versioning Required
// GET /api/v1/users
// GET /api/v2/users  // Different structure
// GET /api/v3/users  // Another version

// Problems:
// - Multiple versions to maintain
// - Clients need to update
// - Breaking changes

// GraphQL: No Versioning Needed
// Just add new fields to schema
// Old queries still work
// New fields are optional

// Old Query (still works):
query {
  user(id: 123) {
    id
    name
  }
}

// New Query (with new fields):
query {
  user(id: 123) {
    id
    name
    email      // New field
    avatar     // New field
  }
}

// Both work! No versioning needed.

// ============================================
// PROBLEM 5: RAPID FRONTEND ITERATION
// ============================================

/**
 * RAPID ITERATION:
 * 
 * Frontend needs change frequently.
 * REST requires backend changes.
 * GraphQL allows frontend flexibility.
 */

// REST: Backend Changes Required
// Frontend needs: user name and avatar
// Backend must: Create new endpoint or modify existing

// GET /api/users/123/summary
// Backend developer must:
// 1. Create new endpoint
// 2. Deploy backend
// 3. Wait for deployment

// GraphQL: Frontend Flexibility
// Frontend can request new fields immediately
// No backend changes needed (if fields exist in schema)

query {
  user(id: 123) {
    name
    avatar
  }
}

// If fields exist in schema, it works immediately!

// ============================================
// PROBLEM 6: MOBILE DATA EFFICIENCY
// ============================================

/**
 * MOBILE EFFICIENCY:
 * 
 * Mobile apps need to minimize data transfer.
 * GraphQL is perfect for mobile.
 */

// REST: Fixed Response Size
// GET /api/users/123
// Always returns full user object
// Mobile app wastes bandwidth

// GraphQL: Minimal Data
// Mobile app requests only what it needs
query {
  user(id: 123) {
    id
    name
    avatar
  }
}
// Minimal data transfer!

// ============================================
// PROBLEM 7: DOCUMENTATION
// ============================================

/**
 * DOCUMENTATION:
 * 
 * REST APIs need separate documentation.
 * GraphQL is self-documenting.
 */

// REST: Separate Documentation
// Need to maintain:
// - API documentation
// - Endpoint descriptions
// - Request/response examples
// - Keep docs in sync with code

// GraphQL: Self-Documenting
// Schema is the documentation
// GraphiQL provides interactive docs
// Always in sync with code

// Schema:
type User {
  id: ID!
  name: String!
  email: String!
  posts: [Post!]!
}

// This IS the documentation!
// No separate docs needed.

// ============================================
// PROBLEM 8: TYPE SAFETY
// ============================================

/**
 * TYPE SAFETY:
 * 
 * REST: No type checking
 * GraphQL: Strong type system
 */

// REST: No Type Safety
// GET /api/users/123
// Response could be anything
// No validation at API level

// GraphQL: Type Safety
type User {
  id: ID!           // Required ID
  name: String!     // Required String
  age: Int          // Optional Int
  email: String!    // Required String
}

// Invalid queries are rejected:
query {
  user(id: 123) {
    name
    invalidField  // ❌ Error: Field doesn't exist
  }
}

// ============================================
// PROBLEM 9: COMPLEX FILTERING
// ============================================

/**
 * COMPLEX FILTERING:
 * 
 * REST: Limited filtering options
 * GraphQL: Flexible filtering
 */

// REST: Limited Filtering
// GET /api/users?status=active&role=admin
// Limited to query parameters
// Hard to express complex filters

// GraphQL: Flexible Filtering
query {
  users(
    filter: {
      status: ACTIVE
      role: ADMIN
      age: { gte: 18, lte: 65 }
      tags: ["developer", "javascript"]
    }
  ) {
    name
    email
  }
}

// Much more expressive!

// ============================================
// PROBLEM 10: BATCHING
// ============================================

/**
 * BATCHING:
 * 
 * REST: Each resource needs separate request
 * GraphQL: Can batch multiple queries
 */

// REST: Multiple Requests
// GET /api/users/1
// GET /api/users/2
// GET /api/users/3
// 3 separate requests

// GraphQL: Batch in One Request
query {
  user1: user(id: 1) { name }
  user2: user(id: 2) { name }
  user3: user(id: 3) { name }
}

// One request, multiple queries!

// ============================================
// SUMMARY
// ============================================

/**
 * PROBLEMS SOLVED SUMMARY:
 * 
 * 1. Over-fetching: Request only needed fields
 * 2. Under-fetching: Get related data in one query
 * 3. Multiple Endpoints: Single endpoint for all
 * 4. Versioning: No versioning needed
 * 5. Rapid Iteration: Frontend flexibility
 * 6. Mobile Efficiency: Minimal data transfer
 * 7. Documentation: Self-documenting schema
 * 8. Type Safety: Strong type system
 * 9. Complex Filtering: Flexible queries
 * 10. Batching: Multiple queries in one request
 */