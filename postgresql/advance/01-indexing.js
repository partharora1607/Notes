/**
 * ============================================
 * POSTGRESQL INDEXING
 * ============================================
 * 
 * 1. What is Indexing
 * 2. Types of Indexes
 * 3. Creating Indexes
 * 4. Index Strategies
 * 5. Performance Optimization
 * 6. Multiple Examples
 */

const { pool } = require('../basics/connection');

// ============================================
// 1. WHAT IS INDEXING
// ============================================

/**
 * INDEXING:
 * 
 * Indexes improve query performance by providing
 * fast access to data.
 * 
 * Without Index:
 * - Full table scan (sequential scan)
 * - Slow for large tables
 * 
 * With Index:
 * - Direct access to rows
 * - Fast queries
 * 
 * Trade-off:
 * - Faster reads
 * - Slower writes (index maintenance)
 * - Additional storage
 */

// ============================================
// 2. TYPES OF INDEXES
// ============================================

/**
 * INDEX TYPES:
 * 
 * 1. B-tree (Default)
 * 2. Hash
 * 3. GiST (Generalized Search Tree)
 * 4. GIN (Generalized Inverted Index)
 * 5. BRIN (Block Range Index)
 * 6. Partial Index
 * 7. Expression Index
 * 8. Unique Index
 * 9. Composite Index
 */

// ============================================
// 3. CREATING INDEXES
// ============================================

/**
 * BASIC INDEX:
 */

// Single Column Index
const createSingleIndex = async () => {
  await pool.query('CREATE INDEX idx_users_email ON users(email)');
};

// Composite Index
const createCompositeIndex = async () => {
  await pool.query('CREATE INDEX idx_users_name_age ON users(name, age)');
};

// Unique Index
const createUniqueIndex = async () => {
  await pool.query('CREATE UNIQUE INDEX idx_users_email_unique ON users(email)');
};

// Partial Index
const createPartialIndex = async () => {
  await pool.query(`
    CREATE INDEX idx_active_users ON users(email) 
    WHERE is_active = true
  `);
};

// Expression Index
const createExpressionIndex = async () => {
  await pool.query(`
    CREATE INDEX idx_users_lower_email ON users(LOWER(email))
  `);
};

// ============================================
// 4. INDEX TYPES DETAILED
// ============================================

/**
 * B-TREE INDEX (Default):
 * 
 * Most common index type.
 * Good for: =, <, >, <=, >=, BETWEEN, IN
 */

const createBtreeIndex = async () => {
  await pool.query('CREATE INDEX idx_users_age ON users USING btree(age)');
};

/**
 * HASH INDEX:
 * 
 * Only for equality (=) operations.
 * Faster than B-tree for equality.
 */

const createHashIndex = async () => {
  await pool.query('CREATE INDEX idx_users_email_hash ON users USING hash(email)');
};

/**
 * GIN INDEX:
 * 
 * For array and full-text search.
 */

const createGinIndex = async () => {
  // Array
  await pool.query('CREATE INDEX idx_users_tags_gin ON users USING gin(tags)');
  
  // Full-text search
  await pool.query(`
    CREATE INDEX idx_products_description_gin 
    ON products USING gin(to_tsvector('english', description))
  `);
};

/**
 * BRIN INDEX:
 * 
 * For large tables with natural ordering.
 * Smaller than B-tree.
 */

const createBrinIndex = async () => {
  await pool.query(`
    CREATE INDEX idx_orders_created_at_brin 
    ON orders USING brin(created_at)
  `);
};

// ============================================
// 5. INDEX STRATEGIES
// ============================================

/**
 * INDEX STRATEGY:
 * 
 * 1. Index frequently queried columns
 * 2. Index foreign keys
 * 3. Index columns in WHERE clause
 * 4. Index columns in ORDER BY
 * 5. Composite indexes: Most selective first
 */

// Foreign Key Index
const indexForeignKey = async () => {
  await pool.query('CREATE INDEX idx_orders_user_id ON orders(user_id)');
};

// WHERE Clause Index
const indexWhereClause = async () => {
  await pool.query('CREATE INDEX idx_users_active ON users(is_active) WHERE is_active = true');
};

// ORDER BY Index
const indexOrderBy = async () => {
  await pool.query('CREATE INDEX idx_users_created_at ON users(created_at DESC)');
};

// Composite Index Strategy
const compositeIndexStrategy = async () => {
  // Most selective first
  await pool.query('CREATE INDEX idx_users_country_city ON users(country, city)');
  
  // Supports:
  // - WHERE country = 'USA'
  // - WHERE country = 'USA' AND city = 'NYC'
  // - ORDER BY country, city
};

// ============================================
// 6. INDEX PERFORMANCE
// ============================================

/**
 * CHECKING INDEX USAGE:
 */

// Explain Query
const explainQuery = async () => {
  const result = await pool.query(`
    EXPLAIN ANALYZE 
    SELECT * FROM users WHERE email = 'john@example.com'
  `);
  console.log(result.rows);
  // Look for: Index Scan (good) vs Seq Scan (bad)
};

// Get Indexes
const getIndexes = async () => {
  const result = await pool.query(`
    SELECT 
      indexname,
      indexdef
    FROM pg_indexes
    WHERE tablename = 'users'
  `);
  return result.rows;
};

// Index Usage Statistics
const indexUsageStats = async () => {
  const result = await pool.query(`
    SELECT 
      schemaname,
      tablename,
      indexname,
      idx_scan as index_scans,
      idx_tup_read as tuples_read,
      idx_tup_fetch as tuples_fetched
    FROM pg_stat_user_indexes
    WHERE schemaname = 'public'
    ORDER BY idx_scan DESC
  `);
  return result.rows;
};

// Drop Index
const dropIndex = async () => {
  await pool.query('DROP INDEX IF EXISTS idx_users_email');
};

// ============================================
// 7. INDEX BEST PRACTICES
// ============================================

/**
 * BEST PRACTICES:
 * 
 * 1. Don't over-index (slows writes)
 * 2. Index foreign keys
 * 3. Use partial indexes for filtered queries
 * 4. Monitor index usage
 * 5. Drop unused indexes
 * 6. Consider index maintenance
 */

// ============================================
// SUMMARY
// ============================================

/**
 * INDEXING SUMMARY:
 * 
 * 1. Types: B-tree, Hash, GIN, BRIN
 * 2. Creation: CREATE INDEX
 * 3. Strategy: Index frequently queried columns
 * 4. Performance: Use EXPLAIN ANALYZE
 * 5. Best Practices: Don't over-index, monitor usage
 */