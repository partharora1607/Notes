/**
 * ============================================
 * POSTGRESQL INSTALLATION & CONNECTION
 * ============================================
 * 
 * 1. Installation
 * 2. PostgreSQL Connection
 * 3. Connection Pooling
 * 4. Connection Options
 * 5. Error Handling
 */

const { Pool, Client } = require('pg');

// ============================================
// 1. INSTALLATION
// ============================================

/**
 * INSTALLATION:
 * 
 * Node.js Package:
 * npm install pg
 * 
 * PostgreSQL Server:
 * - Download from postgresql.org
 * - Or use Docker: docker run -d -p 5432:5432 postgres
 * - Or use cloud: AWS RDS, Heroku Postgres, etc.
 * 
 * TypeScript:
 * npm install pg @types/pg
 */

// ============================================
// 2. BASIC CONNECTION
// ============================================

/**
 * CONNECTION METHODS:
 * 
 * 1. Client - Single connection
 * 2. Pool - Connection pool (recommended)
 */

// Method 1: Client (Single Connection)
const connectWithClient = async () => {
  const client = new Client({
    host: 'localhost',
    port: 5432,
    database: 'myapp',
    user: 'postgres',
    password: 'password'
  });

  try {
    await client.connect();
    console.log('Connected to PostgreSQL');
    
    const result = await client.query('SELECT NOW()');
    console.log(result.rows);
    
    await client.end();
  } catch (error) {
    console.error('Connection error:', error);
  }
};

// Method 2: Pool (Recommended)
const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'myapp',
  user: 'postgres',
  password: 'password',
  max: 20,                    // Maximum pool size
  idleTimeoutMillis: 30000,   // Close idle clients after 30s
  connectionTimeoutMillis: 2000 // Return error after 2s if connection cannot be established
});

// Use Pool
const queryWithPool = async () => {
  try {
    const result = await pool.query('SELECT * FROM users');
    console.log(result.rows);
  } catch (error) {
    console.error('Query error:', error);
  }
};

// ============================================
// 3. CONNECTION STRINGS
// ============================================

/**
 * CONNECTION STRING FORMAT:
 * 
 * postgresql://user:password@host:port/database
 * 
 * Examples:
 */

// Local Connection
const localConnectionString = 'postgresql://postgres:password@localhost:5432/myapp';

// With Pool
const poolWithString = new Pool({
  connectionString: localConnectionString
});

// Remote Connection
const remoteConnectionString = 'postgresql://user:password@example.com:5432/myapp';

// With SSL
const sslConnectionString = 'postgresql://user:password@example.com:5432/myapp?ssl=true';

// ============================================
// 4. ENVIRONMENT VARIABLES
// ============================================

/**
 * USING ENVIRONMENT VARIABLES:
 */

require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'myapp',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false
});

// .env file:
// DB_HOST=localhost
// DB_PORT=5432
// DB_NAME=myapp
// DB_USER=postgres
// DB_PASSWORD=password
// DB_SSL=false

// Or use connection string
const poolFromEnv = new Pool({
  connectionString: process.env.DATABASE_URL
});

// ============================================
// 5. CONNECTION OPTIONS
// ============================================

/**
 * POOL OPTIONS:
 */

const poolWithOptions = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'myapp',
  user: 'postgres',
  password: 'password',
  
  // Pool configuration
  max: 20,                          // Maximum pool size
  min: 2,                            // Minimum pool size
  idleTimeoutMillis: 30000,         // Close idle clients after 30s
  connectionTimeoutMillis: 2000,     // Connection timeout
  
  // Query timeout
  query_timeout: 5000,               // Query timeout (5s)
  
  // SSL
  ssl: {
    rejectUnauthorized: false
  },
  
  // Application name
  application_name: 'myapp'
});

// ============================================
// 6. ERROR HANDLING
// ============================================

/**
 * ERROR HANDLING:
 */

// Connection Error Handling
const connectWithErrorHandling = async () => {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL
  });

  // Pool error event
  pool.on('error', (err, client) => {
    console.error('Unexpected error on idle client', err);
    process.exit(-1);
  });

  try {
    const result = await pool.query('SELECT NOW()');
    console.log('Connected:', result.rows[0]);
  } catch (error) {
    console.error('Connection error:', error);
  }
};

// Query Error Handling
const queryWithErrorHandling = async () => {
  try {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [userId]);
    return result.rows;
  } catch (error) {
    if (error.code === '23505') {  // Unique violation
      console.error('Duplicate entry');
    } else if (error.code === '23503') {  // Foreign key violation
      console.error('Foreign key violation');
    } else {
      console.error('Query error:', error);
    }
    throw error;
  }
};

// ============================================
// 7. CONNECTION POOLING BEST PRACTICES
// ============================================

/**
 * POOLING BEST PRACTICES:
 * 
 * 1. Use Pool, not Client for applications
 * 2. Set appropriate max connections
 * 3. Handle pool errors
 * 4. Close pool on app shutdown
 * 5. Use connection string from env
 */

// Best Practice: Pool with Error Handling
class Database {
  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000
    });

    this.pool.on('error', (err, client) => {
      console.error('Unexpected error on idle client', err);
    });
  }

  async query(text, params) {
    const start = Date.now();
    try {
      const result = await this.pool.query(text, params);
      const duration = Date.now() - start;
      console.log('Executed query', { text, duration, rows: result.rowCount });
      return result;
    } catch (error) {
      console.error('Query error', { text, error });
      throw error;
    }
  }

  async getClient() {
    const client = await this.pool.connect();
    const query = client.query;
    const release = client.release;

    // Set timeout
    const timeout = setTimeout(() => {
      console.error('Client has been checked out for too long!');
    }, 5000);

    // Override release
    client.release = () => {
      clearTimeout(timeout);
      query.call(client, 'ROLLBACK');
      release.call(client);
    };

    return client;
  }

  async close() {
    await this.pool.end();
  }
}

// ============================================
// 8. TRANSACTION WITH CLIENT
// ============================================

/**
 * TRANSACTIONS:
 * 
 * Use client for transactions.
 */

const transactionExample = async () => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    await client.query('INSERT INTO users (name, email) VALUES ($1, $2)', ['John', 'john@example.com']);
    await client.query('INSERT INTO orders (user_id, total) VALUES ($1, $2)', [1, 100]);
    
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

// ============================================
// 9. COMPLETE CONNECTION SETUP
// ============================================

/**
 * COMPLETE SETUP:
 */

require('dotenv').config();

const { Pool } = require('pg');

// Create pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
});

// Error handling
pool.on('error', (err, client) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

// Test connection
const testConnection = async () => {
  try {
    const result = await pool.query('SELECT NOW()');
    console.log('Database connected:', result.rows[0].now);
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  await pool.end();
  console.log('Database pool closed');
  process.exit(0);
});

// Export pool
module.exports = {
  pool,
  query: (text, params) => pool.query(text, params),
  getClient: () => pool.connect()
};

// ============================================
// SUMMARY
// ============================================

/**
 * INSTALLATION & CONNECTION SUMMARY:
 * 
 * 1. Installation: npm install pg
 * 2. Connection: Pool (recommended) or Client
 * 3. Connection String: postgresql://user:pass@host:port/db
 * 4. Environment Variables: Store credentials in .env
 * 5. Error Handling: Handle connection and query errors
 * 6. Best Practices: Use pool, handle errors, close on shutdown
 */