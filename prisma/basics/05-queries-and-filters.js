/**
 * ============================================
 * PRISMA QUERIES & FILTERS
 * ============================================
 * 
 * 1. Query Basics
 * 2. Where Clauses
 * 3. Filter Operators
 * 4. Sorting
 * 5. Pagination
 * 6. Multiple Examples
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ============================================
// 1. WHERE CLAUSES
// ============================================

/**
 * WHERE OPERATORS:
 * 
 * - equals
 * - not
 * - in
 * - notIn
 * - lt, lte, gt, gte
 * - contains, startsWith, endsWith
 * - AND, OR, NOT
 */

// Basic Where
const basicWhere = async () => {
  const users = await prisma.user.findMany({
    where: {
      isActive: true
    }
  });
  return users;
};

// Multiple Conditions (AND)
const multipleConditions = async () => {
  const users = await prisma.user.findMany({
    where: {
      isActive: true,
      age: { gte: 18 }
    }
  });
  return users;
};

// ============================================
// 2. FILTER OPERATORS
// ============================================

/**
 * COMPARISON OPERATORS:
 */

// Equals
const equalsQuery = async () => {
  const users = await prisma.user.findMany({
    where: {
      age: 30
    }
  });
  return users;
};

// Not Equals
const notEqualsQuery = async () => {
  const users = await prisma.user.findMany({
    where: {
      age: { not: 30 }
    }
  });
  return users;
};

// Greater Than
const greaterThanQuery = async () => {
  const users = await prisma.user.findMany({
    where: {
      age: { gt: 25 }
    }
  });
  return users;
};

// Greater Than or Equal
const greaterThanEqualQuery = async () => {
  const users = await prisma.user.findMany({
    where: {
      age: { gte: 18 }
    }
  });
  return users;
};

// Less Than
const lessThanQuery = async () => {
  const users = await prisma.user.findMany({
    where: {
      age: { lt: 65 }
    }
  });
  return users;
};

// Range
const rangeQuery = async () => {
  const users = await prisma.user.findMany({
    where: {
      age: {
        gte: 18,
        lte: 65
      }
    }
  });
  return users;
};

// In
const inQuery = async () => {
  const users = await prisma.user.findMany({
    where: {
      age: { in: [25, 30, 35] }
    }
  });
  return users;
};

// Not In
const notInQuery = async () => {
  const users = await prisma.user.findMany({
    where: {
      age: { notIn: [25, 30, 35] }
    }
  });
  return users;
};

// ============================================
// 3. STRING OPERATORS
// ============================================

/**
 * STRING OPERATORS:
 */

// Contains
const containsQuery = async () => {
  const users = await prisma.user.findMany({
    where: {
      name: { contains: 'John' }
    }
  });
  return users;
};

// Starts With
const startsWithQuery = async () => {
  const users = await prisma.user.findMany({
    where: {
      email: { startsWith: 'john' }
    }
  });
  return users;
};

// Ends With
const endsWithQuery = async () => {
  const users = await prisma.user.findMany({
    where: {
      email: { endsWith: '@gmail.com' }
    }
  });
  return users;
};

// Case Insensitive (PostgreSQL)
const caseInsensitiveQuery = async () => {
  const users = await prisma.user.findMany({
    where: {
      name: {
        contains: 'john',
        mode: 'insensitive'  // PostgreSQL only
      }
    }
  });
  return users;
};

// ============================================
// 4. LOGICAL OPERATORS
// ============================================

/**
 * LOGICAL OPERATORS:
 */

// AND
const andQuery = async () => {
  const users = await prisma.user.findMany({
    where: {
      AND: [
        { age: { gte: 18 } },
        { age: { lte: 65 } },
        { isActive: true }
      ]
    }
  });
  return users;
};

// OR
const orQuery = async () => {
  const users = await prisma.user.findMany({
    where: {
      OR: [
        { age: { lt: 18 } },
        { age: { gt: 65 } }
      ]
    }
  });
  return users;
};

// NOT
const notQuery = async () => {
  const users = await prisma.user.findMany({
    where: {
      NOT: {
        isActive: false
      }
    }
  });
  return users;
};

// ============================================
// 5. SORTING
// ============================================

/**
 * SORTING:
 */

// Sort Single Field
const sortSingle = async () => {
  const users = await prisma.user.findMany({
    orderBy: {
      age: 'desc'
    }
  });
  return users;
};

// Sort Multiple Fields
const sortMultiple = async () => {
  const users = await prisma.user.findMany({
    orderBy: [
      { age: 'desc' },
      { name: 'asc' }
    ]
  });
  return users;
};

// ============================================
// 6. PAGINATION
// ============================================

/**
 * PAGINATION:
 */

// Basic Pagination
const paginate = async (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  const users = await prisma.user.findMany({
    skip: skip,
    take: limit,
    orderBy: { createdAt: 'desc' }
  });
  return users;
};

// Pagination with Count
const paginateWithCount = async (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  
  const [users, total] = await Promise.all([
    prisma.user.findMany({
      skip: skip,
      take: limit,
      orderBy: { createdAt: 'desc' }
    }),
    prisma.user.count()
  ]);
  
  return {
    users,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
};

// ============================================
// 7. COMPLETE QUERY EXAMPLES
// ============================================

/**
 * REAL-WORLD QUERY EXAMPLES:
 */

// Search Users
const searchUsers = async (searchTerm) => {
  const users = await prisma.user.findMany({
    where: {
      OR: [
        { name: { contains: searchTerm, mode: 'insensitive' } },
        { email: { contains: searchTerm, mode: 'insensitive' } }
      ],
      isActive: true
    },
    orderBy: { createdAt: 'desc' },
    take: 50
  });
  return users;
};

// Filter by Multiple Criteria
const filterUsers = async (filters) => {
  const users = await prisma.user.findMany({
    where: {
      isActive: filters.isActive,
      age: filters.minAge ? { gte: filters.minAge } : undefined,
      role: filters.role,
      createdAt: filters.startDate ? {
        gte: new Date(filters.startDate)
      } : undefined
    },
    orderBy: { createdAt: 'desc' }
  });
  return users;
};

// ============================================
// SUMMARY
// ============================================

/**
 * QUERIES & FILTERS SUMMARY:
 * 
 * Where: equals, not, in, notIn, gt, gte, lt, lte
 * String: contains, startsWith, endsWith
 * Logical: AND, OR, NOT
 * Sorting: orderBy
 * Pagination: skip, take
 */