/**
 * ============================================
 * PRISMA RAW QUERIES
 * ============================================
 * 
 * 1. What are Raw Queries
 * 2. $queryRaw
 * 3. $executeRaw
 * 4. When to Use Raw Queries
 * 5. Multiple Examples
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ============================================
// 1. WHAT ARE RAW QUERIES
// ============================================

/**
 * RAW QUERIES:
 * 
 * Execute raw SQL queries.
 * 
 * Use when:
 * - Complex queries
 * - Performance critical
 * - Prisma doesn't support feature
 */

// ============================================
// 2. $queryRaw
// ============================================

/**
 * $queryRaw:
 * 
 * Execute SELECT queries.
 */

// Basic Raw Query
const rawQuery = async () => {
  const users = await prisma.$queryRaw`
    SELECT * FROM "User" WHERE age > 25
  `;
  return users;
};

// Parameterized Query
const parameterizedQuery = async (minAge) => {
  const users = await prisma.$queryRaw`
    SELECT * FROM "User" WHERE age > ${minAge}
  `;
  return users;
};

// ============================================
// 3. $executeRaw
// ============================================

/**
 * $executeRaw:
 * 
 * Execute INSERT, UPDATE, DELETE queries.
 */

// Execute Raw
const executeRaw = async () => {
  const result = await prisma.$executeRaw`
    UPDATE "User" SET is_active = true WHERE age > 18
  `;
  return result;
};

// ============================================
// 4. RAW QUERY EXAMPLES
// ============================================

/**
 * MORE RAW QUERY EXAMPLES:
 */

// Complex Join Query
const complexJoinQuery = async () => {
  const results = await prisma.$queryRaw`
    SELECT 
      u.id,
      u.name,
      COUNT(o.id) as order_count,
      SUM(o.total) as total_spent
    FROM "User" u
    LEFT JOIN "Order" o ON u.id = o."userId"
    WHERE u."isActive" = true
    GROUP BY u.id, u.name
    HAVING COUNT(o.id) > 0
    ORDER BY total_spent DESC
  `;
  return results;
};

// Aggregation Query
const aggregationQuery = async () => {
  const result = await prisma.$queryRaw`
    SELECT 
      DATE_TRUNC('month', "createdAt") as month,
      COUNT(*) as order_count,
      SUM(total) as total_revenue
    FROM "Order"
    WHERE status = 'completed'
    GROUP BY DATE_TRUNC('month', "createdAt")
    ORDER BY month
  `;
  return result;
};

// ============================================
// 5. PRISMA.RAW
// ============================================

/**
 * PRISMA.RAW:
 * 
 * Alternative syntax for raw queries.
 */

// Using Prisma.raw
const rawWithPrismaRaw = async () => {
  const users = await prisma.$queryRaw(
    Prisma.sql`SELECT * FROM "User" WHERE age > ${25}`
  );
  return users;
};

// ============================================
// SUMMARY
// ============================================

/**
 * RAW QUERIES SUMMARY:
 * 
 * 1. $queryRaw: SELECT queries
 * 2. $executeRaw: INSERT, UPDATE, DELETE
 * 3. Prisma.sql: Alternative syntax
 * 4. Use when: Complex queries or performance critical
 * 5. Security: Always use parameterized queries
 */