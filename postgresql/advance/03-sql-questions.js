/**
 * ============================================
 * POSTGRESQL SQL QUESTIONS
 * ============================================
 * 
 * Common SQL questions and solutions
 * with detailed explanations
 */

const { pool } = require('../basics/connection');

// ============================================
// QUESTION 1: Total Sales by Product
// ============================================

/**
 * QUESTION:
 * Find total sales (revenue) for each product
 */

const totalSalesByProduct = async () => {
  const result = await pool.query(`
    SELECT 
      p.id,
      p.name,
      p.category,
      SUM(oi.quantity) as total_quantity,
      SUM(oi.quantity * oi.price) as total_revenue,
      COUNT(DISTINCT o.id) as order_count,
      AVG(oi.quantity * oi.price) as avg_order_value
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
// QUESTION 2: Sales by Month
// ============================================

/**
 * QUESTION:
 * Get monthly sales report
 */

const salesByMonth = async () => {
  const result = await pool.query(`
    SELECT 
      DATE_TRUNC('month', created_at) as month,
      COUNT(*) as order_count,
      SUM(total) as total_revenue,
      AVG(total) as avg_order_value,
      MIN(total) as min_order,
      MAX(total) as max_order
    FROM orders
    WHERE status = 'completed'
    GROUP BY DATE_TRUNC('month', created_at)
    ORDER BY month
  `);
  
  return result.rows;
};

// ============================================
// QUESTION 3: Top Customers
// ============================================

/**
 * QUESTION:
 * Find top 10 customers by total spending
 */

const topCustomers = async () => {
  const result = await pool.query(`
    SELECT 
      u.id,
      u.name,
      u.email,
      COUNT(o.id) as order_count,
      SUM(o.total) as total_spent,
      AVG(o.total) as avg_order_value,
      MIN(o.created_at) as first_order,
      MAX(o.created_at) as last_order
    FROM users u
    INNER JOIN orders o ON u.id = o.user_id
    WHERE o.status = 'completed'
    GROUP BY u.id, u.name, u.email
    ORDER BY total_spent DESC
    LIMIT 10
  `);
  
  return result.rows;
};

// ============================================
// QUESTION 4: Products Never Ordered
// ============================================

/**
 * QUESTION:
 * Find products that have never been ordered
 */

const productsNeverOrdered = async () => {
  const result = await pool.query(`
    SELECT 
      p.id,
      p.name,
      p.category,
      p.price
    FROM products p
    LEFT JOIN order_items oi ON p.id = oi.product_id
    WHERE oi.product_id IS NULL
  `);
  
  return result.rows;
};

// ============================================
// QUESTION 5: Customer Lifetime Value
// ============================================

/**
 * QUESTION:
 * Calculate customer lifetime value with segmentation
 */

const customerLifetimeValue = async () => {
  const result = await pool.query(`
    SELECT 
      u.id,
      u.name,
      u.email,
      COUNT(o.id) as order_count,
      SUM(o.total) as total_spent,
      AVG(o.total) as avg_order_value,
      MIN(o.created_at) as first_order,
      MAX(o.created_at) as last_order,
      EXTRACT(EPOCH FROM (MAX(o.created_at) - MIN(o.created_at))) / 86400 as customer_lifetime_days,
      CASE
        WHEN SUM(o.total) >= 10000 THEN 'VIP'
        WHEN SUM(o.total) >= 5000 THEN 'Premium'
        WHEN SUM(o.total) >= 1000 THEN 'Regular'
        ELSE 'New'
      END as segment
    FROM users u
    INNER JOIN orders o ON u.id = o.user_id
    WHERE o.status = 'completed'
    GROUP BY u.id, u.name, u.email
    ORDER BY total_spent DESC
  `);
  
  return result.rows;
};

// ============================================
// QUESTION 6: Monthly Growth Rate
// ============================================

/**
 * QUESTION:
 * Calculate month-over-month growth rate
 */

const monthlyGrowthRate = async () => {
  const result = await pool.query(`
    WITH monthly_sales AS (
      SELECT 
        DATE_TRUNC('month', created_at) as month,
        SUM(total) as revenue
      FROM orders
      WHERE status = 'completed'
      GROUP BY DATE_TRUNC('month', created_at)
    )
    SELECT 
      month,
      revenue,
      LAG(revenue) OVER (ORDER BY month) as previous_revenue,
      CASE
        WHEN LAG(revenue) OVER (ORDER BY month) IS NULL THEN NULL
        ELSE ROUND(
          ((revenue - LAG(revenue) OVER (ORDER BY month)) / 
           LAG(revenue) OVER (ORDER BY month)) * 100, 
          2
        )
      END as growth_rate
    FROM monthly_sales
    ORDER BY month
  `);
  
  return result.rows;
};

// ============================================
// QUESTION 7: Running Total
// ============================================

/**
 * QUESTION:
 * Calculate running total of sales
 */

const runningTotal = async () => {
  const result = await pool.query(`
    SELECT 
      DATE(created_at) as date,
      SUM(total) as daily_revenue,
      SUM(SUM(total)) OVER (ORDER BY DATE(created_at)) as running_total
    FROM orders
    WHERE status = 'completed'
    GROUP BY DATE(created_at)
    ORDER BY date
  `);
  
  return result.rows;
};

// ============================================
// QUESTION 8: Rank Customers
// ============================================

/**
 * QUESTION:
 * Rank customers by total spending
 */

const rankCustomers = async () => {
  const result = await pool.query(`
    SELECT 
      u.id,
      u.name,
      SUM(o.total) as total_spent,
      RANK() OVER (ORDER BY SUM(o.total) DESC) as rank,
      DENSE_RANK() OVER (ORDER BY SUM(o.total) DESC) as dense_rank,
      ROW_NUMBER() OVER (ORDER BY SUM(o.total) DESC) as row_number
    FROM users u
    INNER JOIN orders o ON u.id = o.user_id
    WHERE o.status = 'completed'
    GROUP BY u.id, u.name
    ORDER BY total_spent DESC
  `);
  
  return result.rows;
};

// ============================================
// QUESTION 9: Second Highest Salary
// ============================================

/**
 * QUESTION:
 * Find second highest salary
 */

const secondHighestSalary = async () => {
  const result = await pool.query(`
    SELECT DISTINCT salary
    FROM employees
    ORDER BY salary DESC
    LIMIT 1 OFFSET 1
  `);
  
  return result.rows[0];
};

// Alternative using subquery
const secondHighestSalarySubquery = async () => {
  const result = await pool.query(`
    SELECT MAX(salary) as second_highest
    FROM employees
    WHERE salary < (SELECT MAX(salary) FROM employees)
  `);
  
  return result.rows[0];
};

// ============================================
// QUESTION 10: Complex Sales Report
// ============================================

/**
 * QUESTION:
 * Comprehensive sales report with multiple metrics
 */

const comprehensiveSalesReport = async () => {
  const result = await pool.query(`
    WITH 
    overall_stats AS (
      SELECT 
        COUNT(*) as total_orders,
        SUM(total) as total_revenue,
        AVG(total) as avg_order_value
      FROM orders
      WHERE status = 'completed'
    ),
    top_products AS (
      SELECT 
        p.name,
        SUM(oi.quantity * oi.price) as revenue
      FROM products p
      INNER JOIN order_items oi ON p.id = oi.product_id
      INNER JOIN orders o ON oi.order_id = o.id
      WHERE o.status = 'completed'
      GROUP BY p.id, p.name
      ORDER BY revenue DESC
      LIMIT 10
    ),
    top_customers AS (
      SELECT 
        u.name,
        SUM(o.total) as total_spent
      FROM users u
      INNER JOIN orders o ON u.id = o.user_id
      WHERE o.status = 'completed'
      GROUP BY u.id, u.name
      ORDER BY total_spent DESC
      LIMIT 10
    )
    SELECT 
      (SELECT * FROM overall_stats) as overall,
      (SELECT json_agg(row_to_json(top_products)) FROM top_products) as top_products,
      (SELECT json_agg(row_to_json(top_customers)) FROM top_customers) as top_customers
  `);
  
  return result.rows[0];
};

// ============================================
// SUMMARY
// ============================================

/**
 * SQL QUESTIONS SUMMARY:
 * 
 * Common Patterns:
 * 1. JOINs for related data
 * 2. GROUP BY for aggregations
 * 3. Window functions for rankings
 * 4. CTEs for complex queries
 * 5. Subqueries for filtering
 * 
 * Key Functions:
 * - Aggregates: SUM, AVG, COUNT, MIN, MAX
 * - Window: RANK, DENSE_RANK, ROW_NUMBER, LAG, LEAD
 * - Date: DATE_TRUNC, EXTRACT
 * - String: CONCAT, LOWER, UPPER
 */