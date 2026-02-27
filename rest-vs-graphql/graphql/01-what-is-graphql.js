/**
 * ============================================
 * WHAT IS GRAPHQL?
 * ============================================
 * 
 * 1. GraphQL Definition
 * 2. What Problems It Solves
 * 3. GraphQL vs REST
 * 4. GraphQL Architecture
 * 5. Key Concepts
 */

const { GraphQLSchema, GraphQLObjectType, GraphQLString, GraphQLList } = require('graphql');
const express = require('express');
const { graphqlHTTP } = require('express-graphql');

// ============================================
// 1. GRAPHQL DEFINITION
// ============================================

/**
 * GRAPHQL:
 * 
 * GraphQL is a query language and runtime
 * for APIs, developed by Facebook in 2012.
 * 
 * Key Points:
 * - Query language for APIs
 * - Runtime for executing queries
 * - Type system
 * - Single endpoint
 * - Client specifies what data it needs
 */

/**
 * GRAPHQL IN SIMPLE TERMS:
 * 
 * GraphQL allows clients to request exactly
 * the data they need, nothing more, nothing less.
 * 
 * Instead of multiple REST endpoints, GraphQL
 * has a single endpoint that accepts queries.
 */

// ============================================
// 2. WHAT PROBLEMS IT SOLVES
// ============================================

/**
 * PROBLEM 1: OVER-FETCHING
 * 
 * REST: Get entire resource even if you need one field
 * GraphQL: Request only the fields you need
 */

// REST Example - Over-fetching
// GET /api/users/123
// Returns: { id, name, email, phone, address, bio, avatar, ... }
// But you only need: { id, name }

// GraphQL Example - No over-fetching
// query {
//   user(id: 123) {
//     id
//     name
//   }
// }
// Returns: { id, name } - Only what you asked for

/**
 * PROBLEM 2: UNDER-FETCHING
 * 
 * REST: Need multiple requests to get related data
 * GraphQL: Get all related data in one request
 */

// REST Example - Under-fetching
// GET /api/users/123
// GET /api/users/123/posts
// GET /api/users/123/posts/456/comments
// 3 requests needed!

// GraphQL Example - One request
// query {
//   user(id: 123) {
//     name
//     posts {
//       title
//       comments {
//         text
//       }
//     }
//   }
// }
// All data in one request!

/**
 * PROBLEM 3: MULTIPLE ENDPOINTS
 * 
 * REST: Different endpoints for different resources
 * GraphQL: Single endpoint for all queries
 */

// REST: Multiple endpoints
// GET /api/users
// GET /api/posts
// GET /api/comments

// GraphQL: Single endpoint
// POST /graphql
// All queries go to same endpoint

/**
 * PROBLEM 4: VERSIONING
 * 
 * REST: Need to version APIs (/api/v1, /api/v2)
 * GraphQL: Add new fields without breaking existing queries
 */

// REST: Versioning required
// /api/v1/users
// /api/v2/users

// GraphQL: No versioning needed
// Just add new fields to schema

/**
 * PROBLEM 5: RAPID FRONTEND ITERATION
 * 
 * REST: Backend changes required for new frontend needs
 * GraphQL: Frontend can request new data without backend changes
 */

// ============================================
// 3. GRAPHQL vs REST
// ============================================

/**
 * GRAPHQL vs REST COMPARISON:
 * 
 * ┌──────────────────┬──────────────────┬──────────────────┐
 * │ Aspect          │ REST             │ GraphQL          │
 * ├──────────────────┼──────────────────┼──────────────────┤
 * │ Endpoints       │ Multiple         │ Single           │
 * │ Data Fetching   │ Fixed            │ Flexible         │
 * │ Over-fetching   │ Common           │ Rare             │
 * │ Under-fetching  │ Common           │ Rare             │
 * │ Versioning      │ Required         │ Not needed       │
 * │ Learning Curve   │ Easy             │ Moderate         │
 * │ Caching         │ Easy             │ Complex          │
 * │ File Uploads     │ Easy             │ Complex          │
 * └──────────────────┴──────────────────┴──────────────────┘
 */

// REST Example
app.get('/api/users', (req, res) => {
  // Fixed response structure
  res.json({
    users: [
      { id: 1, name: 'John', email: 'john@example.com', phone: '123', ... }
    ]
  });
});

// GraphQL Example
const UserType = new GraphQLObjectType({
  name: 'User',
  fields: {
    id: { type: GraphQLString },
    name: { type: GraphQLString },
    email: { type: GraphQLString }
    // Client can request only what it needs
  }
});

// ============================================
// 4. GRAPHQL ARCHITECTURE
// ============================================

/**
 * GRAPHQL ARCHITECTURE:
 * 
 * Client
 *   ↓ (Query)
 * GraphQL Server
 *   ↓ (Resolvers)
 * Data Sources (Database, APIs, etc.)
 *   ↓ (Data)
 * GraphQL Server
 *   ↓ (Response)
 * Client
 * 
 * Components:
 * 1. Schema: Defines data structure
 * 2. Resolvers: Fetch data
 * 3. Query: Client request
 * 4. Response: Formatted data
 */

// ============================================
// 5. KEY CONCEPTS
// ============================================

/**
 * GRAPHQL KEY CONCEPTS:
 * 
 * 1. Schema
 *    - Defines data structure
 *    - Types and fields
 * 
 * 2. Query
 *    - Read data
 *    - Similar to GET in REST
 * 
 * 3. Mutation
 *    - Modify data
 *    - Similar to POST/PUT/DELETE in REST
 * 
 * 4. Subscription
 *    - Real-time updates
 *    - WebSocket connection
 * 
 * 5. Resolver
 *    - Functions that fetch data
 *    - One per field
 * 
 * 6. Type System
 *    - Strong typing
 *    - Validation
 */

// ============================================
// 6. GRAPHQL EXAMPLE
// ============================================

/**
 * BASIC GRAPHQL SETUP:
 */

// Define Types
const UserType = new GraphQLObjectType({
  name: 'User',
  fields: () => ({
    id: { type: GraphQLString },
    name: { type: GraphQLString },
    email: { type: GraphQLString }
  })
});

// Define Query
const QueryType = new GraphQLObjectType({
  name: 'Query',
  fields: {
    user: {
      type: UserType,
      args: {
        id: { type: GraphQLString }
      },
      resolve: (parent, args) => {
        return getUserById(args.id);
      }
    },
    users: {
      type: new GraphQLList(UserType),
      resolve: () => {
        return getAllUsers();
      }
    }
  }
});

// Create Schema
const schema = new GraphQLSchema({
  query: QueryType
});

// GraphQL Endpoint
app.use('/graphql', graphqlHTTP({
  schema: schema,
  graphiql: true  // GraphQL IDE
}));

// ============================================
// 7. GRAPHQL QUERY EXAMPLE
// ============================================

/**
 * CLIENT QUERY:
 * 
 * query {
 *   user(id: "123") {
 *     id
 *     name
 *     email
 *   }
 * }
 * 
 * RESPONSE:
 * 
 * {
 *   "data": {
 *     "user": {
 *       "id": "123",
 *       "name": "John",
 *       "email": "john@example.com"
 *     }
 *   }
 * }
 */

// ============================================
// 8. GRAPHQL BENEFITS
// ============================================

/**
 * GRAPHQL BENEFITS:
 * 
 * 1. Efficient Data Fetching
 *    - No over-fetching
 *    - No under-fetching
 * 
 * 2. Single Endpoint
 *    - Simpler API
 *    - No versioning needed
 * 
 * 3. Strong Typing
 *    - Type safety
 *    - Validation
 * 
 * 4. Developer Experience
 *    - GraphiQL IDE
 *    - Self-documenting
 * 
 * 5. Rapid Development
 *    - Frontend flexibility
 *    - Less backend changes
 */

// ============================================
// 9. GRAPHQL DRAWBACKS
// ============================================

/**
 * GRAPHQL DRAWBACKS:
 * 
 * 1. Complexity
 *    - Steeper learning curve
 *    - More complex setup
 * 
 * 2. Caching
 *    - HTTP caching doesn't work well
 *    - Need custom caching
 * 
 * 3. File Uploads
 *    - Not built-in
 *    - Need additional libraries
 * 
 * 4. Over-engineering
 *    - May be overkill for simple APIs
 * 
 * 5. Performance
 *    - Complex queries can be slow
 *    - N+1 query problem
 */

// ============================================
// SUMMARY
// ============================================

/**
 * GRAPHQL SUMMARY:
 * 
 * 1. Definition: Query language for APIs
 * 2. Problems Solved: Over-fetching, under-fetching, versioning
 * 3. vs REST: Single endpoint, flexible queries
 * 4. Architecture: Schema, Resolvers, Queries
 * 5. Key Concepts: Query, Mutation, Subscription, Types
 * 6. Benefits: Efficient, flexible, type-safe
 * 7. Drawbacks: Complexity, caching, file uploads
 */