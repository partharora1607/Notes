/**
 * ============================================
 * MONGODB INSTALLATION & CONNECTION
 * ============================================
 * 
 * 1. Installation
 * 2. MongoDB Connection
 * 3. Mongoose Connection
 * 4. Connection Options
 * 5. Error Handling
 */

const mongoose = require('mongoose');

// ============================================
// 1. INSTALLATION
// ============================================

/**
 * INSTALLATION:
 * 
 * npm install mongoose
 * 
 * MongoDB Server:
 * - Download from mongodb.com
 * - Or use MongoDB Atlas (cloud)
 * 
 * Mongoose:
 * - ODM (Object Document Mapper)
 * - Makes MongoDB easier to use
 */

// ============================================
// 2. MONGODB CONNECTION (NATIVE)
// ============================================

/**
 * MONGODB NATIVE DRIVER:
 * 
 * const { MongoClient } = require('mongodb');
 * 
 * const uri = 'mongodb://localhost:27017';
 * const client = new MongoClient(uri);
 * 
 * async function connect() {
 *   try {
 *     await client.connect();
 *     console.log('Connected to MongoDB');
 *   } catch (error) {
 *     console.error('Connection error:', error);
 *   }
 * }
 */

// ============================================
// 3. MONGOOSE CONNECTION
// ============================================

/**
 * MONGOOSE CONNECTION:
 * 
 * Mongoose is the most popular MongoDB ODM.
 */

// Basic Connection
mongoose.connect('mongodb://localhost:27017/myapp')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Connection error:', err));

// Connection with Options
mongoose.connect('mongodb://localhost:27017/myapp', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('Connected'))
  .catch(err => console.error('Error:', err));

// ============================================
// 4. CONNECTION STRINGS
// ============================================

/**
 * CONNECTION STRINGS:
 * 
 * Local MongoDB:
 * mongodb://localhost:27017/database-name
 * 
 * MongoDB Atlas (Cloud):
 * mongodb+srv://username:password@cluster.mongodb.net/database-name
 * 
 * With Authentication:
 * mongodb://username:password@host:port/database-name
 * 
 * Replica Set:
 * mongodb://host1:port1,host2:port2/database-name?replicaSet=rs0
 */

// Local Connection
const localConnection = 'mongodb://localhost:27017/myapp';

// MongoDB Atlas Connection
const atlasConnection = 'mongodb+srv://username:password@cluster.mongodb.net/myapp?retryWrites=true&w=majority';

// Connection with Authentication
const authConnection = 'mongodb://admin:password@localhost:27017/myapp?authSource=admin';

// ============================================
// 5. CONNECTION OPTIONS
// ============================================

/**
 * CONNECTION OPTIONS:
 * 
 * Common options:
 * - useNewUrlParser: Use new URL parser
 * - useUnifiedTopology: Use unified topology
 * - maxPoolSize: Maximum connection pool size
 * - serverSelectionTimeoutMS: Server selection timeout
 * - socketTimeoutMS: Socket timeout
 */

// Connection with All Options
mongoose.connect('mongodb://localhost:27017/myapp', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  maxPoolSize: 10,                    // Maximum connections
  serverSelectionTimeoutMS: 5000,   // 5 seconds
  socketTimeoutMS: 45000,            // 45 seconds
  family: 4                           // Use IPv4
})
  .then(() => console.log('Connected'))
  .catch(err => console.error('Error:', err));

// ============================================
// 6. ENVIRONMENT VARIABLES
// ============================================

/**
 * USING ENVIRONMENT VARIABLES:
 * 
 * Store connection string in .env file
 */

require('dotenv').config();

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/myapp';

mongoose.connect(connectionString, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Connection error:', err));

// .env file:
// MONGODB_URI=mongodb://localhost:27017/myapp
// or
// MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/myapp

// ============================================
// 7. CONNECTION EVENTS
// ============================================

/**
 * CONNECTION EVENTS:
 * 
 * Mongoose emits events for connection state.
 */

mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('Mongoose connection closed');
  process.exit(0);
});

// ============================================
// 8. RECONNECTION HANDLING
// ============================================

/**
 * RECONNECTION:
 * 
 * Mongoose automatically reconnects.
 */

mongoose.connection.on('reconnected', () => {
  console.log('Mongoose reconnected');
});

// Manual reconnection
const reconnect = async () => {
  try {
    await mongoose.connect(connectionString);
    console.log('Reconnected');
  } catch (error) {
    console.error('Reconnection failed:', error);
    setTimeout(reconnect, 5000); // Retry after 5 seconds
  }
};

// ============================================
// 9. CONNECTION POOLING
// ============================================

/**
 * CONNECTION POOLING:
 * 
 * Mongoose uses connection pooling by default.
 * Multiple operations share connections.
 */

// Connection Pool Configuration
mongoose.connect('mongodb://localhost:27017/myapp', {
  maxPoolSize: 10,        // Maximum 10 connections
  minPoolSize: 2,        // Minimum 2 connections
  maxIdleTimeMS: 30000   // Close idle connections after 30s
});

// ============================================
// 10. MULTIPLE DATABASES
// ============================================

/**
 * MULTIPLE DATABASES:
 * 
 * Connect to multiple databases.
 */

// Primary Connection
const primaryConnection = mongoose.createConnection('mongodb://localhost:27017/primary');

// Secondary Connection
const secondaryConnection = mongoose.createConnection('mongodb://localhost:27017/secondary');

// Use different connections for different models
const User = primaryConnection.model('User', userSchema);
const Log = secondaryConnection.model('Log', logSchema);

// ============================================
// 11. COMPLETE CONNECTION EXAMPLE
// ============================================

/**
 * COMPLETE CONNECTION SETUP:
 */

require('dotenv').config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 10
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
    // Connection events
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected');
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('MongoDB connection closed');
      process.exit(0);
    });

    return conn;
  } catch (error) {
    console.error('Connection error:', error);
    process.exit(1);
  }
};

// Export connection function
module.exports = connectDB;

// Usage in app.js:
// const connectDB = require('./config/database');
// connectDB();

// ============================================
// SUMMARY
// ============================================

/**
 * INSTALLATION & CONNECTION SUMMARY:
 * 
 * 1. Installation: npm install mongoose
 * 2. Connection: mongoose.connect(uri, options)
 * 3. Connection String: mongodb://host:port/database
 * 4. Options: useNewUrlParser, useUnifiedTopology, maxPoolSize
 * 5. Events: connected, error, disconnected
 * 6. Environment Variables: Store connection string in .env
 * 7. Error Handling: Try-catch, connection events
 * 8. Multiple Databases: createConnection()
 */