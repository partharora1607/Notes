/**
 * ============================================
 * GRAPHQL DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - GraphQL resolvers
 * - GraphQL subscriptions
 * - Apollo Server
 * - GraphQL with Express
 * - Schema design
 * - Error handling
 * - Performance optimization
 */

// ============================================
// 1. GRAPHQL RESOLVERS
// ============================================

/**
 * INSTALLATION:
 * npm install graphql apollo-server-express
 */

class GraphQLResolvers {
  // Basic resolver
  static basicResolver() {
    return {
      example: `
const { GraphQLSchema, GraphQLObjectType, GraphQLString } = require('graphql');

const UserType = new GraphQLObjectType({
  name: 'User',
  fields: {
    id: { type: GraphQLString },
    name: { type: GraphQLString },
    email: { type: GraphQLString }
  }
});

const QueryType = new GraphQLObjectType({
  name: 'Query',
  fields: {
    user: {
      type: UserType,
      args: {
        id: { type: GraphQLString }
      },
      resolve: async (parent, args) => {
        return await User.findById(args.id);
      }
    }
  }
});

const schema = new GraphQLSchema({
  query: QueryType
});`
    };
  }

  // Nested resolvers
  static nestedResolvers() {
    return {
      example: `
const UserType = new GraphQLObjectType({
  name: 'User',
  fields: {
    id: { type: GraphQLString },
    name: { type: GraphQLString },
    posts: {
      type: new GraphQLList(PostType),
      resolve: async (parent) => {
        return await Post.find({ userId: parent.id });
      }
    }
  }
});`
    };
  }
}

// ============================================
// 2. APOLLO SERVER
// ============================================

class ApolloServer {
  static setup() {
    const { ApolloServer } = require('apollo-server-express');
    
    return {
      setup: `
const { ApolloServer } = require('apollo-server-express');
const typeDefs = require('./schema');
const resolvers = require('./resolvers');

const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: ({ req }) => {
    // Get user from token
    const token = req.headers.authorization || '';
    const user = getUserFromToken(token);
    return { user };
  }
});

await server.start();
server.applyMiddleware({ app, path: '/graphql' });`
    };
  }
}

// ============================================
// 3. GRAPHQL SUBSCRIPTIONS
// ============================================

class GraphQLSubscriptions {
  static setup() {
    return {
      example: `
// Schema
type Subscription {
  messageAdded(roomId: ID!): Message
}

// Resolver
const Subscription = {
  messageAdded: {
    subscribe: (parent, { roomId }, { pubsub }) => {
      return pubsub.asyncIterator(\`MESSAGE_ADDED_\${roomId}\`);
    }
  }
};

// Publish event
pubsub.publish(\`MESSAGE_ADDED_\${roomId}\`, {
  messageAdded: newMessage
});`
    };
  }
}

module.exports = {
  GraphQLResolvers,
  ApolloServer,
  GraphQLSubscriptions
};
