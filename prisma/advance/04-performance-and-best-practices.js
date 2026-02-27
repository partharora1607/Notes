/**
 * ============================================
 * PRISMA PERFORMANCE & BEST PRACTICES
 * ============================================
 * 
 * 1. Performance Optimization
 * 2. Connection Pooling
 * 3. Query Optimization
 * 4. Best Practices
 * 5. Common Patterns
 */

const { PrismaClient } = require('@prisma/client');

// ============================================
// 1. PERFORMANCE OPTIMIZATION
// ============================================

/**
 * PERFORMANCE TIPS:
 * 
 * 1. Use select() to limit fields
 * 2. Use indexes
 * 3. Use connection pooling
 * 4. Batch operations
 * 5. Use raw queries for complex operations
 */

// Select Specific Fields
const selectFields = async () => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true
    }
  });
  return users;
};

// ============================================
// 2. CONNECTION POOLING
// ============================================

/**
 * CONNECTION POOLING:
 */

// Configure Pool
const prisma = new PrismaClient({
  log: ['query', 'error', 'warn'],
  datasources: {
    db: {
      url: process.env.DATABASE_URL
    }
  }
});

// ============================================
// 3. BEST PRACTICES
// ============================================

/**
 * BEST PRACTICES:
 * 
 * 1. Use select() for read operations
 * 2. Use transactions for multiple operations
 * 3. Handle errors properly
 * 4. Use indexes
 * 5. Monitor queries
 */

// ============================================
// 2. CONNECTION POOLING
// ============================================

/**
 * CONNECTION POOLING:
 */

// Configure Pool with Options
const prisma = new PrismaClient({
  log: ['query', 'error', 'warn'],
  datasources: {
    db: {
      url: process.env.DATABASE_URL
    }
  }
});

// Connection Pool in Connection String
// DATABASE_URL="postgresql://user:pass@host:5432/db?connection_limit=10"

// ============================================
// 3. QUERY OPTIMIZATION
// ============================================

/**
 * QUERY OPTIMIZATION:
 */

// Use Select Instead of Include When Possible
const optimizedQuery = async () => {
  // Instead of include (fetches all fields)
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      posts: {
        select: {
          id: true,
          title: true
        }
      }
    }
  });
  return users;
};

// Use Distinct
const distinctQuery = async () => {
  const uniqueAges = await prisma.user.findMany({
    distinct: ['age'],
    select: { age: true }
  });
  return uniqueAges;
};

// ============================================
// 4. INDEXES
// ============================================

/**
 * INDEXES:
 * 
 * Define indexes in schema.
 */

// Schema with Indexes
const schemaWithIndexes = `
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String
  age       Int
  
  @@index([email])
  @@index([name, age])
  @@unique([email, name])
}
`;

// ============================================
// 5. ERROR HANDLING
// ============================================

/**
 * ERROR HANDLING:
 * 
 * Prisma error codes:
 * - P2002: Unique constraint violation
 * - P2025: Record not found
 * - P2003: Foreign key constraint violation
 */

// Error Handling Example
const handleErrors = async () => {
  try {
    const user = await prisma.user.create({
      data: {
        email: 'existing@example.com',
        name: 'John'
      }
    });
    return { success: true, user };
  } catch (error) {
    if (error.code === 'P2002') {
      return { success: false, error: 'Email already exists' };
    }
    if (error.code === 'P2025') {
      return { success: false, error: 'Record not found' };
    }
    return { success: false, error: error.message };
  }
};

// ============================================
// 6. TYPE SAFETY
// ============================================

/**
 * TYPE SAFETY:
 * 
 * Prisma provides full type safety.
 */

// Type-Safe Queries (TypeScript)
// const user: User = await prisma.user.findUnique({
//   where: { id: 1 }
// });

// Type inference
const getUser = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id }
  });
  // user is automatically typed
  return user;
};

// ============================================
// 7. PRISMA STUDIO
// ============================================

/**
 * PRISMA STUDIO:
 * 
 * Visual database browser.
 * 
 * Command:
 * npx prisma studio
 * 
 * Features:
 * - Browse data
 * - Edit data
 * - Query builder
 * - Visual interface
 */

// ============================================
// 8. BEST PRACTICES
// ============================================

/**
 * BEST PRACTICES:
 * 
 * 1. Use select() for read operations
 * 2. Use transactions for multiple operations
 * 3. Handle errors properly
 * 4. Use indexes
 * 5. Monitor queries
 * 6. Use connection pooling
 * 7. Close connections properly
 * 8. Use type safety
 */

// Close Connection
const closeConnection = async () => {
  await prisma.$disconnect();
};

// ============================================
// SUMMARY
// ============================================

/**
 * PERFORMANCE & BEST PRACTICES SUMMARY:
 * 
 * 1. Select: Limit fields returned
 * 2. Indexes: Create indexes for frequently queried fields
 * 3. Pooling: Configure connection pool
 * 4. Monitoring: Log queries in development
 * 5. Error Handling: Handle Prisma error codes
 * 6. Type Safety: Leverage auto-generated types
 * 7. Prisma Studio: Use for database browsing
 */