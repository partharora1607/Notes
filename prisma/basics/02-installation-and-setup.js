/**
 * ============================================
 * PRISMA INSTALLATION & SETUP
 * ============================================
 * 
 * 1. Installation
 * 2. Initial Setup
 * 3. Schema Definition
 * 4. Generate Client
 * 5. Database Connection
 */

const { PrismaClient } = require('@prisma/client');

// ============================================
// 1. INSTALLATION
// ============================================

/**
 * INSTALLATION:
 * 
 * npm install prisma @prisma/client
 * 
 * Or with TypeScript:
 * npm install prisma @prisma/client
 * npm install -D @types/node
 * 
 * Initialize Prisma:
 * npx prisma init
 */

// ============================================
// 2. INITIAL SETUP
// ============================================

/**
 * PRISMA INIT:
 * 
 * Creates:
 * - prisma/schema.prisma (schema file)
 * - .env (environment variables)
 */

// After: npx prisma init

// ============================================
// 3. SCHEMA DEFINITION
// ============================================

/**
 * SCHEMA.PRISMA:
 * 
 * Defines database schema.
 */

// Example schema.prisma
const schemaExample = `
// This is your Prisma schema file

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  posts     Post[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Post {
  id        Int      @id @default(autoincrement())
  title     String
  content   String?
  published Boolean  @default(false)
  authorId  Int
  author    User     @relation(fields: [authorId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
`;

// ============================================
// 4. GENERATE CLIENT
// ============================================

/**
 * GENERATE CLIENT:
 * 
 * npx prisma generate
 * 
 * Generates Prisma Client based on schema.
 * Must run after schema changes.
 */

// ============================================
// 5. DATABASE CONNECTION
// ============================================

/**
 * CONNECTION STRING:
 * 
 * In .env file:
 * DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
 * 
 * For PostgreSQL:
 * DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"
 * 
 * For MySQL:
 * DATABASE_URL="mysql://user:password@localhost:3306/mydb"
 * 
 * For SQLite:
 * DATABASE_URL="file:./dev.db"
 * 
 * For MongoDB:
 * DATABASE_URL="mongodb://user:password@localhost:27017/mydb"
 */

// ============================================
// 6. USING PRISMA CLIENT
// ============================================

/**
 * BASIC USAGE:
 */

// Create Prisma Client instance
const prisma = new PrismaClient();

// Use Client
const getAllUsers = async () => {
  const users = await prisma.user.findMany();
  return users;
};

// Close connection (important!)
const closeConnection = async () => {
  await prisma.$disconnect();
};

// ============================================
// 7. COMPLETE SETUP EXAMPLE
// ============================================

/**
 * COMPLETE SETUP:
 */

// 1. Install: npm install prisma @prisma/client

// 2. Initialize: npx prisma init

// 3. Configure schema.prisma

// 4. Set DATABASE_URL in .env

// 5. Generate client: npx prisma generate

// 6. Run migrations: npx prisma migrate dev

// 7. Use in code
const prisma = new PrismaClient();

// ============================================
// SUMMARY
// ============================================

/**
 * INSTALLATION & SETUP SUMMARY:
 * 
 * 1. Installation: npm install prisma @prisma/client
 * 2. Initialize: npx prisma init
 * 3. Schema: Define in schema.prisma
 * 4. Connection: Set DATABASE_URL in .env
 * 5. Generate: npx prisma generate
 * 6. Migrate: npx prisma migrate dev
 * 7. Use: new PrismaClient()
 */