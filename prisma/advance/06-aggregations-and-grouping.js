/**
 * ============================================
 * PRISMA AGGREGATIONS & GROUPING
 * ============================================
 * 
 * 1. Aggregations
 * 2. Group By
 * 3. Count
 * 4. Sum, Avg, Min, Max
 * 5. Multiple Examples
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ============================================
// 1. COUNT
// ============================================

/**
 * COUNT:
 */

// Count All
const countAll = async () => {
  const count = await prisma.user.count();
  return count;
};

// Count with Filter
const countWithFilter = async () => {
  const count = await prisma.user.count({
    where: { isActive: true }
  });
  return count;
};

// ============================================
// 2. AGGREGATE
// ============================================

/**
 * AGGREGATE:
 * 
 * - _count
 * - _avg
 * - _sum
 * - _min
 * - _max
 */

// Aggregate Example
const aggregateExample = async () => {
  const result = await prisma.user.aggregate({
    _count: {
      id: true
    },
    _avg: {
      age: true
    },
    _sum: {
      age: true
    },
    _min: {
      age: true
    },
    _max: {
      age: true
    },
    where: {
      isActive: true
    }
  });
  
  return result;
};

// ============================================
// 3. GROUP BY
// ============================================

/**
 * GROUP BY:
 * 
 * Group and aggregate data.
 */

// Group By Example
const groupByExample = async () => {
  const result = await prisma.user.groupBy({
    by: ['role'],
    _count: {
      id: true
    },
    _avg: {
      age: true
    },
    where: {
      isActive: true
    }
  });
  
  return result;
};

// Group By Multiple Fields
const groupByMultiple = async () => {
  const result = await prisma.order.groupBy({
    by: ['userId', 'status'],
    _count: {
      id: true
    },
    _sum: {
      total: true
    },
    having: {
      total: {
        _sum: {
          gt: 1000
        }
      }
    }
  });
  
  return result;
};

// ============================================
// 4. COMPLETE AGGREGATION EXAMPLES
// ============================================

/**
 * EXAMPLE: Sales Report
 */

const salesReport = async () => {
  const result = await prisma.order.groupBy({
    by: ['status'],
    _count: {
      id: true
    },
    _sum: {
      total: true
    },
    _avg: {
      total: true
    },
    where: {
      createdAt: {
        gte: new Date('2024-01-01')
      }
    }
  });
  
  return result;
};

// ============================================
// SUMMARY
// ============================================

/**
 * AGGREGATIONS SUMMARY:
 * 
 * 1. Count: count()
 * 2. Aggregate: aggregate({ _count, _avg, _sum, _min, _max })
 * 3. Group By: groupBy({ by: [...], _count, _sum, etc. })
 * 4. Having: Filter grouped results
 */