/**
 * ============================================
 * GRAPHQL SCHEMA & TYPES
 * ============================================
 * 
 * 1. Schema Definition
 * 2. Type System
 * 3. Scalar Types
 * 4. Object Types
 * 5. Lists & Non-Null
 * 6. Input Types
 * 7. Enums
 */

const { 
  GraphQLSchema, 
  GraphQLObjectType, 
  GraphQLString, 
  GraphQLInt,
  GraphQLBoolean,
  GraphQLID,
  GraphQLList,
  GraphQLNonNull,
  GraphQLInputObjectType,
  GraphQLEnumType
} = require('graphql');

// ============================================
// 1. SCHEMA DEFINITION
// ============================================

/**
 * GRAPHQL SCHEMA:
 * 
 * Schema defines the structure of your API.
 * It's the contract between client and server.
 */

// Basic Schema
const schema = new GraphQLSchema({
  query: QueryType,
  mutation: MutationType
});

// ============================================
// 2. TYPE SYSTEM
// ============================================

/**
 * GRAPHQL TYPE SYSTEM:
 * 
 * - Strong typing
 * - Type validation
 * - Self-documenting
 */

// ============================================
// 3. SCALAR TYPES
// ============================================

/**
 * SCALAR TYPES:
 * 
 * Built-in types:
 * - String
 * - Int
 * - Float
 * - Boolean
 * - ID
 */

// Scalar Types Example
const UserType = new GraphQLObjectType({
  name: 'User',
  fields: {
    id: { type: GraphQLID },           // ID type
    name: { type: GraphQLString },     // String type
    age: { type: GraphQLInt },         // Int type
    isActive: { type: GraphQLBoolean } // Boolean type
  }
});

// ============================================
// 4. OBJECT TYPES
// ============================================

/**
 * OBJECT TYPES:
 * 
 * Define custom types with fields.
 */

// User Type
const UserType = new GraphQLObjectType({
  name: 'User',
  fields: () => ({
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    email: { type: GraphQLString },
    posts: {
      type: new GraphQLList(PostType),
      resolve: (user) => {
        return getPostsByUserId(user.id);
      }
    }
  })
});

// Post Type
const PostType = new GraphQLObjectType({
  name: 'Post',
  fields: () => ({
    id: { type: GraphQLID },
    title: { type: GraphQLString },
    content: { type: GraphQLString },
    author: {
      type: UserType,
      resolve: (post) => {
        return getUserById(post.authorId);
      }
    }
  })
});

// ============================================
// 5. LISTS & NON-NULL
// ============================================

/**
 * LISTS & NON-NULL:
 * 
 * - List: [Type] - Array of type
 * - Non-Null: Type! - Required field
 */

// Lists
const UserType = new GraphQLObjectType({
  name: 'User',
  fields: {
    posts: {
      type: new GraphQLList(PostType)  // Array of posts
    }
  }
});

// Non-Null
const UserType = new GraphQLObjectType({
  name: 'User',
  fields: {
    id: { type: new GraphQLNonNull(GraphQLID) },      // Required
    name: { type: new GraphQLNonNull(GraphQLString) }, // Required
    email: { type: GraphQLString }                     // Optional
  }
});

// Combined
const UserType = new GraphQLObjectType({
  name: 'User',
  fields: {
    posts: {
      type: new GraphQLNonNull(new GraphQLList(PostType))  // Required array
    }
  }
});

// ============================================
// 6. INPUT TYPES
// ============================================

/**
 * INPUT TYPES:
 * 
 * Used for mutations (creating/updating).
 */

// Input Type
const CreateUserInput = new GraphQLInputObjectType({
  name: 'CreateUserInput',
  fields: {
    name: { type: new GraphQLNonNull(GraphQLString) },
    email: { type: new GraphQLNonNull(GraphQLString) },
    age: { type: GraphQLInt }
  }
});

// Mutation with Input
const MutationType = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    createUser: {
      type: UserType,
      args: {
        input: { type: new GraphQLNonNull(CreateUserInput) }
      },
      resolve: (parent, args) => {
        return createUser(args.input);
      }
    }
  }
});

// ============================================
// 7. ENUMS
// ============================================

/**
 * ENUMS:
 * 
 * Define a set of allowed values.
 */

// Enum Type
const UserRoleEnum = new GraphQLEnumType({
  name: 'UserRole',
  values: {
    ADMIN: { value: 'admin' },
    USER: { value: 'user' },
    MODERATOR: { value: 'moderator' }
  }
});

// Use Enum
const UserType = new GraphQLObjectType({
  name: 'User',
  fields: {
    role: { type: UserRoleEnum }
  }
});

// ============================================
// 8. COMPLETE SCHEMA EXAMPLE
// ============================================

// Types
const UserType = new GraphQLObjectType({
  name: 'User',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    email: { type: new GraphQLNonNull(GraphQLString) },
    posts: {
      type: new GraphQLList(PostType),
      resolve: (user) => getPostsByUserId(user.id)
    }
  })
});

const PostType = new GraphQLObjectType({
  name: 'Post',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    title: { type: new GraphQLNonNull(GraphQLString) },
    content: { type: GraphQLString },
    author: {
      type: UserType,
      resolve: (post) => getUserById(post.authorId)
    }
  })
});

// Query
const QueryType = new GraphQLObjectType({
  name: 'Query',
  fields: {
    user: {
      type: UserType,
      args: {
        id: { type: new GraphQLNonNull(GraphQLID) }
      },
      resolve: (parent, args) => getUserById(args.id)
    },
    users: {
      type: new GraphQLList(UserType),
      resolve: () => getAllUsers()
    }
  }
});

// Mutation
const CreateUserInput = new GraphQLInputObjectType({
  name: 'CreateUserInput',
  fields: {
    name: { type: new GraphQLNonNull(GraphQLString) },
    email: { type: new GraphQLNonNull(GraphQLString) }
  }
});

const MutationType = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    createUser: {
      type: UserType,
      args: {
        input: { type: new GraphQLNonNull(CreateUserInput) }
      },
      resolve: (parent, args) => createUser(args.input)
    }
  }
});

// Schema
const schema = new GraphQLSchema({
  query: QueryType,
  mutation: MutationType
});

// ============================================
// SUMMARY
// ============================================

/**
 * SCHEMA & TYPES SUMMARY:
 * 
 * 1. Schema: Defines API structure
 * 2. Scalar Types: String, Int, Float, Boolean, ID
 * 3. Object Types: Custom types with fields
 * 4. Lists: [Type] for arrays
 * 5. Non-Null: Type! for required fields
 * 6. Input Types: For mutations
 * 7. Enums: Set of allowed values
 */