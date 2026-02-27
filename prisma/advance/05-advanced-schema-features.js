/**
 * ============================================
 * PRISMA ADVANCED SCHEMA FEATURES
 * ============================================
 * 
 * 1. Enums
 * 2. Composite Types
 * 3. Indexes
 * 4. Constraints
 * 5. Default Values
 * 6. Multiple Examples
 */

// ============================================
// 1. ENUMS
// ============================================

/**
 * ENUMS:
 * 
 * Define set of allowed values.
 */

// Enum Example
const enumSchema = `
enum Role {
  USER
  ADMIN
  MODERATOR
}

enum OrderStatus {
  PENDING
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
}

model User {
  id    Int  @id @default(autoincrement())
  name  String
  role  Role @default(USER)
}

model Order {
  id     Int         @id @default(autoincrement())
  status OrderStatus @default(PENDING)
}
`;

// ============================================
// 2. COMPOSITE TYPES
// ============================================

/**
 * COMPOSITE TYPES (MongoDB):
 * 
 * Define nested object types.
 */

// Composite Type Example
const compositeTypeSchema = `
model User {
  id      Int     @id @default(autoincrement())
  name    String
  address Address
}

type Address {
  street  String
  city    String
  state   String
  zipCode String
}
`;

// ============================================
// 3. INDEXES
// ============================================

/**
 * INDEXES:
 * 
 * Improve query performance.
 */

// Single Field Index
const singleIndex = `
model User {
  id    Int    @id @default(autoincrement())
  email String @unique
  
  @@index([email])
}
`;

// Composite Index
const compositeIndex = `
model User {
  id    Int    @id @default(autoincrement())
  name  String
  age   Int
  
  @@index([name, age])
}
`;

// Unique Index
const uniqueIndex = `
model User {
  id    Int    @id @default(autoincrement())
  email String
  
  @@unique([email])
}
`;

// ============================================
// 4. CONSTRAINTS
// ============================================

/**
 * CONSTRAINTS:
 * 
 * - @id - Primary key
 * - @unique - Unique constraint
 * - @default() - Default value
 * - @updatedAt - Auto-update timestamp
 */

// ============================================
// 5. DEFAULT VALUES
// ============================================

/**
 * DEFAULT VALUES:
 */

// Default Values
const defaultValues = `
model User {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  role      String   @default("user")
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
`;

// ============================================
// SUMMARY
// ============================================

/**
 * ADVANCED SCHEMA FEATURES SUMMARY:
 * 
 * 1. Enums: Define allowed values
 * 2. Composite Types: Nested objects (MongoDB)
 * 3. Indexes: Improve query performance
 * 4. Constraints: @id, @unique, @default
 * 5. Default Values: Automatic values
 */