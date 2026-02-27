/**
 * ============================================
 * POSTGRESQL QUERIES & JOINS
 * ============================================
 * 
 * 1. Query Basics
 * 2. WHERE Clauses
 * 3. JOIN Types
 * 4. Subqueries
 * 5. Aggregations
 * 6. Multiple Examples
 */

const { pool } = require('./connection');

// ============================================
// 1. WHERE CLAUSES
// ============================================

/**
 * WHERE OPERATORS:
 * 
 * - =, !=, <>, <, >, <=, >=
 * - BETWEEN, NOT BETWEEN
 * - IN, NOT IN
 * - LIKE, ILIKE, NOT LIKE
 * - IS NULL, IS NOT NULL
 * - AND, OR, NOT
 */

// Comparison Operators
const comparisonQueries = async () => {
  // Equal
  await pool.query('SELECT * FROM users WHERE age = 30');
  
  // Not equal
  await pool.query('SELECT * FROM users WHERE age != 30');
  
  // Greater than
  await pool.query('SELECT * FROM users WHERE age > 25');
  
  // Less than or equal
  await pool.query('SELECT * FROM users WHERE age <= 65');
};

// BETWEEN
const betweenQuery = async () => {
  const result = await pool.query(
    'SELECT * FROM users WHERE age BETWEEN $1 AND $2',
    [18, 65]
  );
  return result.rows;
};

// IN
const inQuery = async () => {
  const result = await pool.query(
    'SELECT * FROM users WHERE role IN ($1, $2, $3)',
    ['admin', 'user', 'moderator']
  );
  return result.rows;
};

// LIKE (Pattern Matching)
const likeQuery = async () => {
  // Starts with
  await pool.query("SELECT * FROM users WHERE name LIKE 'John%'");
  
  // Contains
  await pool.query("SELECT * FROM users WHERE email LIKE '%@gmail.com'");
  
  // Case-insensitive (ILIKE)
  await pool.query("SELECT * FROM users WHERE name ILIKE 'john%'");
};

// NULL Checks
const nullQuery = async () => {
  await pool.query('SELECT * FROM users WHERE email IS NULL');
  await pool.query('SELECT * FROM users WHERE email IS NOT NULL');
};

// ============================================
// 2. JOIN TYPES
// ============================================

/**
 * JOIN TYPES:
 * 
 * - INNER JOIN
 * - LEFT JOIN (LEFT OUTER JOIN)
 * - RIGHT JOIN (RIGHT OUTER JOIN)
 * - FULL OUTER JOIN
 * - CROSS JOIN
 */

// INNER JOIN
const innerJoin = async () => {
  const result = await pool.query(`
    SELECT u.id, u.name, u.email, o.id as order_id, o.total
    FROM users u
    INNER JOIN orders o ON u.id = o.user_id
  `);
  return result.rows;
};

// LEFT JOIN
const leftJoin = async () => {
  const result = await pool.query(`
    SELECT u.id, u.name, u.email, o.id as order_id, o.total
    FROM users u
    LEFT JOIN orders o ON u.id = o.user_id
  `);
  return result.rows;
};

// RIGHT JOIN
const rightJoin = async () => {
  const result = await pool.query(`
    SELECT u.id, u.name, o.id as order_id, o.total
    FROM users u
    RIGHT JOIN orders o ON u.id = o.user_id
  `);
  return result.rows;
};

// FULL OUTER JOIN
const fullOuterJoin = async () => {
  const result = await pool.query(`
    SELECT u.id, u.name, o.id as order_id, o.total
    FROM users u
    FULL OUTER JOIN orders o ON u.id = o.user_id
  `);
  return result.rows;
};

// Multiple Joins
const multipleJoins = async () => {
  const result = await pool.query(`
    SELECT 
      u.name as user_name,
      o.id as order_id,
      o.total,
      p.name as product_name,
      oi.quantity
    FROM users u
    INNER JOIN orders o ON u.id = o.user_id
    INNER JOIN order_items oi ON o.id = oi.order_id
    INNER JOIN products p ON oi.product_id = p.id
  `);
  return result.rows;
};

// ============================================
// 3. SUBQUERIES
// ============================================

/**
 * SUBQUERY TYPES:
 * 
 * - Scalar subquery
 * - Row subquery
 * - Table subquery
 * - EXISTS subquery
 */

// Scalar Subquery
const scalarSubquery = async () => {
  const result = await pool.query(`
    SELECT 
      name,
      email,
      (SELECT COUNT(*) FROM orders WHERE user_id = users.id) as order_count
    FROM users
  `);
  return result.rows;
};

// Subquery in WHERE
const subqueryInWhere = async () => {
  const result = await pool.query(`
    SELECT * FROM users
    WHERE id IN (
      SELECT user_id FROM orders WHERE total > 1000
    )
  `);
  return result.rows;
};

// EXISTS Subquery
const existsSubquery = async () => {
  const result = await pool.query(`
    SELECT * FROM users u
    WHERE EXISTS (
      SELECT 1 FROM orders o WHERE o.user_id = u.id
    )
  `);
  return result.rows;
};

// ============================================
// 4. AGGREGATIONS
// ============================================

/**
 * AGGREGATE FUNCTIONS:
 * 
 * - COUNT
 * - SUM
 * - AVG
 * - MIN
 * - MAX
 * - GROUP BY
 * - HAVING
 */

// COUNT
const countUsers = async () => {
  const result = await pool.query('SELECT COUNT(*) FROM users');
  return parseInt(result.rows[0].count);
};

// SUM
const totalRevenue = async () => {
  const result = await pool.query('SELECT SUM(total) FROM orders WHERE status = $1', ['completed']);
  return parseFloat(result.rows[0].sum);
};

// AVG
const averageOrderValue = async () => {
  const result = await pool.query('SELECT AVG(total) FROM orders WHERE status = $1', ['completed']);
  return parseFloat(result.rows[0].avg);
};

// GROUP BY
const groupByExample = async () => {
  const result = await pool.query(`
    SELECT role, COUNT(*) as count, AVG(age) as avg_age
    FROM users
    GROUP BY role
  `);
  return result.rows;
};

// HAVING
const havingExample = async () => {
  const result = await pool.query(`
    SELECT user_id, SUM(total) as total_spent
    FROM orders
    GROUP BY user_id
    HAVING SUM(total) > 1000
  `);
  return result.rows;
};

// ============================================
// 5. COMPLETE QUERY EXAMPLES
// ============================================

/**
 * EXAMPLE: User Orders Report
 */

const userOrdersReport = async () => {
  const result = await pool.query(`
    SELECT 
      u.id,
      u.name,
      u.email,
      COUNT(o.id) as order_count,
      SUM(o.total) as total_spent,
      AVG(o.total) as avg_order_value,
      MAX(o.created_at) as last_order_date
    FROM users u
    LEFT JOIN orders o ON u.id = o.user_id
    WHERE u.is_active = true
    GROUP BY u.id, u.name, u.email
    HAVING COUNT(o.id) > 0
    ORDER BY total_spent DESC
  `);
  return result.rows;
};

/**
 * EXAMPLE: Product Sales Report
 */

const productSalesReport = async () => {
  const result = await pool.query(`
    SELECT 
      p.id,
      p.name,
      p.category,
      SUM(oi.quantity) as total_quantity,
      SUM(oi.quantity * oi.price) as total_revenue,
      COUNT(DISTINCT o.user_id) as unique_customers
    FROM products p
    INNER JOIN order_items oi ON p.id = oi.product_id
    INNER JOIN orders o ON oi.order_id = o.id
    WHERE o.status = 'completed'
    GROUP BY p.id, p.name, p.category
    ORDER BY total_revenue DESC
  `);
  return result.rows;
};

// ============================================
// SUMMARY
// ============================================

/**
 * QUERIES & JOINS SUMMARY:
 * 
 * WHERE: =, !=, <, >, BETWEEN, IN, LIKE, IS NULL
 * JOIN: INNER, LEFT, RIGHT, FULL OUTER
 * Subqueries: Scalar, EXISTS, IN
 * Aggregations: COUNT, SUM, AVG, MIN, MAX, GROUP BY, HAVING
 */