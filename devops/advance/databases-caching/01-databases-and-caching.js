/**
 * ============================================
 * DATABASES & CACHING
 * ============================================
 * 
 * 1. SQL vs NoSQL
 * 2. Database Replication
 * 3. Backups
 * 4. Migrations
 * 5. Redis / Memcached
 * 6. Connection Pooling
 * 7. Multiple Examples
 */

// ============================================
// 1. SQL vs NOSQL
// ============================================

/**
 * SQL DATABASES:
 * 
 * Relational databases.
 * Structured data.
 * ACID properties.
 * 
 * Examples:
 * - PostgreSQL
 * - MySQL
 * - SQL Server
 * 
 * Use Cases:
 * - Structured data
 * - Complex queries
 * - Transactions
 */

/**
 * NOSQL DATABASES:
 * 
 * Non-relational databases.
 * Flexible schema.
 * Horizontal scaling.
 * 
 * Types:
 * - Document (MongoDB)
 * - Key-Value (Redis)
 * - Column (Cassandra)
 * - Graph (Neo4j)
 * 
 * Use Cases:
 * - Unstructured data
 * - High scalability
 * - Fast reads
 */

// ============================================
// 2. DATABASE REPLICATION
// ============================================

/**
 * REPLICATION:
 * 
 * Copy data to multiple servers.
 * 
 * Types:
 * - Master-Slave (Read replicas)
 * - Master-Master (Multi-master)
 * - Sharding (Horizontal partitioning)
 */

// PostgreSQL Replication Setup
const postgresReplication = `
# Master Configuration (postgresql.conf)
wal_level = replica
max_wal_senders = 3
max_replication_slots = 3

# Master Configuration (pg_hba.conf)
host replication replicator 192.168.1.0/24 md5

# Create replication user
CREATE USER replicator WITH REPLICATION PASSWORD 'password';

# On Slave
# Create base backup
pg_basebackup -h master -D /var/lib/postgresql/data -U replicator -P -W

# Configure recovery (recovery.conf)
standby_mode = 'on'
primary_conninfo = 'host=master port=5432 user=replicator password=password'
`;

// MongoDB Replication
const mongoReplication = `
# Initialize Replica Set
rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "mongodb1:27017" },
    { _id: 1, host: "mongodb2:27017" },
    { _id: 2, host: "mongodb3:27017" }
  ]
});

# Check status
rs.status()
`;

// ============================================
// 3. BACKUPS
// ============================================

/**
 * DATABASE BACKUPS:
 * 
 * Regular backups essential.
 * Multiple backup strategies.
 * Test restore process.
 */

// PostgreSQL Backup Script
const postgresBackup = `#!/bin/bash

# Backup script
BACKUP_DIR="/var/backups/postgres"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
DB_NAME="mydb"

# Create backup directory
mkdir -p "$BACKUP_DIR"

# Full backup
pg_dump -U postgres -F c -f "$BACKUP_DIR/backup_$TIMESTAMP.dump" "$DB_NAME"

# Compress backup
gzip "$BACKUP_DIR/backup_$TIMESTAMP.dump"

# Remove backups older than 7 days
find "$BACKUP_DIR" -name "*.dump.gz" -mtime +7 -delete

echo "Backup completed: backup_$TIMESTAMP.dump.gz"
`;

// MongoDB Backup Script
const mongoBackup = `#!/bin/bash

BACKUP_DIR="/var/backups/mongodb"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
DB_NAME="mydb"

mkdir -p "$BACKUP_DIR"

# Full backup
mongodump --db "$DB_NAME" --out "$BACKUP_DIR/backup_$TIMESTAMP"

# Compress backup
tar -czf "$BACKUP_DIR/backup_$TIMESTAMP.tar.gz" "$BACKUP_DIR/backup_$TIMESTAMP"

# Remove old backups
find "$BACKUP_DIR" -name "*.tar.gz" -mtime +7 -delete

echo "Backup completed: backup_$TIMESTAMP.tar.gz"
`;

// Automated Backup with Cron
const backupCron = `
# Daily backup at 2 AM
0 2 * * * /usr/local/bin/db-backup.sh >> /var/log/backup.log 2>&1

# Weekly full backup on Sunday
0 3 * * 0 /usr/local/bin/db-backup-full.sh >> /var/log/backup.log 2>&1
`;

// ============================================
// 4. MIGRATIONS
// ============================================

/**
 * DATABASE MIGRATIONS:
 * 
 * Version control for schema.
 * Track changes.
 * Rollback capability.
 */

// Migration Example (Node.js)
const migrationExample = `
// migrations/001_create_users.js
exports.up = function(knex) {
  return knex.schema.createTable('users', function(table) {
    table.increments('id');
    table.string('name').notNullable();
    table.string('email').unique().notNullable();
    table.timestamps(true, true);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('users');
};

// Run migrations
// knex migrate:latest
// knex migrate:rollback
`;

// ============================================
// 5. REDIS / MEMCACHED
// ============================================

/**
 * CACHING:
 * 
 * Redis:
 * - In-memory data store
 * - Rich data types
 * - Persistence
 * - Pub/Sub
 * 
 * Memcached:
 * - Simple key-value store
 * - Faster for simple caching
 * - No persistence
 */

// Redis Caching Example
const redisCaching = `
const redis = require('redis');
const client = redis.createClient();

// Cache function
async function getCachedUser(userId) {
  const cacheKey = \`user:\${userId}\`;
  
  // Try cache
  const cached = await client.get(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }
  
  // Cache miss - fetch from DB
  const user = await User.findById(userId);
  
  // Store in cache (1 hour TTL)
  await client.setEx(cacheKey, 3600, JSON.stringify(user));
  
  return user;
}

// Cache invalidation
async function invalidateUserCache(userId) {
  await client.del(\`user:\${userId}\`);
}
`;

// Memcached Example
const memcachedExample = `
const Memcached = require('memcached');
const memcached = new Memcached('localhost:11211');

// Cache function
function getCached(key, fetchFunction, ttl = 3600) {
  return new Promise((resolve, reject) => {
    memcached.get(key, (err, data) => {
      if (data) {
        return resolve(data);
      }
      
      fetchFunction().then(result => {
        memcached.set(key, result, ttl, (err) => {
          if (err) reject(err);
          resolve(result);
        });
      });
    });
  });
}
`;

// ============================================
// 6. CONNECTION POOLING
// ============================================

/**
 * CONNECTION POOLING:
 * 
 * Reuse database connections.
 * Improve performance.
 * Manage connection limits.
 */

// PostgreSQL Connection Pool
const postgresPool = `
const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'mydb',
  user: 'user',
  password: 'password',
  max: 20, // Maximum pool size
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Use pool
async function query(text, params) {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  console.log('Executed query', { text, duration, rows: res.rowCount });
  return res;
}
`;

// MongoDB Connection Pool
const mongoPool = `
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/mydb', {
  maxPoolSize: 10,
  minPoolSize: 5,
  socketTimeoutMS: 45000,
});

// Connection events
mongoose.connection.on('connected', () => {
  console.log('MongoDB connected');
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});
`;

// ============================================
// SUMMARY
// ============================================

/**
 * DATABASES & CACHING SUMMARY:
 * 
 * 1. SQL vs NoSQL: Relational vs non-relational
 * 2. Replication: Master-slave, master-master, sharding
 * 3. Backups: Regular backups, automated scripts
 * 4. Migrations: Version control for schema
 * 5. Caching: Redis, Memcached for performance
 * 6. Connection Pooling: Reuse connections, improve performance
 */