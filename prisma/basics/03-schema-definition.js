/**
 * ============================================
 * PRISMA SCHEMA DEFINITION
 * ============================================
 * 
 * 1. Schema Structure
 * 2. Models
 * 3. Fields and Types
 * 4. Attributes
 * 5. Relations
 * 6. Multiple Examples
 */

// ============================================
// 1. SCHEMA STRUCTURE
// ============================================

/**
 * SCHEMA STRUCTURE:
 * 
 * schema.prisma contains:
 * - Generator
 * - Datasource
 * - Models
 */

// Complete Schema Example
const completeSchema = `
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
`;

// ============================================
// 2. MODELS
// ============================================

/**
 * MODELS:
 * 
 * Models represent database tables.
 */

// Basic Model
const basicModel = `
model User {
  id    Int    @id @default(autoincrement())
  name  String
  email String
}
`;

// ============================================
// 3. FIELDS AND TYPES
// ============================================

/**
 * FIELD TYPES:
 * 
 * Scalar Types:
 * - String
 * - Int
 * - Float
 * - Boolean
 * - DateTime
 * - Json
 * - Bytes
 * 
 * Optional: String?
 * Array: String[]
 */

// Model with All Types
const modelWithTypes = `
model Product {
  id          Int       @id @default(autoincrement())
  name        String
  description String?
  price       Float
  quantity    Int
  inStock     Boolean   @default(true)
  tags        String[]
  metadata    Json?
  image       Bytes?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}
`;

// ============================================
// 4. ATTRIBUTES
// ============================================

/**
 * FIELD ATTRIBUTES:
 * 
 * - @id - Primary key
 * - @default() - Default value
 * - @unique - Unique constraint
 * - @updatedAt - Auto-update timestamp
 * - @map() - Map to different column name
 * - @relation() - Define relation
 */

// Model with Attributes
const modelWithAttributes = `
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  role      String   @default("user")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  @@map("users")  // Table name mapping
  @@index([email])  // Index
}
`;

// ============================================
// 5. RELATIONS
// ============================================

/**
 * RELATION TYPES:
 * 
 * - One-to-One
 * - One-to-Many
 * - Many-to-Many
 */

// One-to-Many
const oneToMany = `
model User {
  id    Int    @id @default(autoincrement())
  name  String
  posts Post[]
}

model Post {
  id       Int  @id @default(autoincrement())
  title    String
  authorId Int
  author   User @relation(fields: [authorId], references: [id])
}
`;

// Many-to-Many
const manyToMany = `
model Post {
  id     Int    @id @default(autoincrement())
  title  String
  tags   Tag[]
}

model Tag {
  id    Int    @id @default(autoincrement())
  name  String @unique
  posts Post[]
}
`;

// One-to-One
const oneToOne = `
model User {
  id      Int     @id @default(autoincrement())
  name    String
  profile Profile?
}

model Profile {
  id     Int    @id @default(autoincrement())
  bio    String?
  userId Int    @unique
  user   User   @relation(fields: [userId], references: [id])
}
`;

// ============================================
// 6. COMPLETE SCHEMA EXAMPLE
// ============================================

/**
 * COMPLETE SCHEMA:
 */

const completeExample = `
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
  password  String
  role      Role     @default(USER)
  posts     Post[]
  profile   Profile?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([email])
  @@map("users")
}

model Post {
  id        Int      @id @default(autoincrement())
  title     String
  content   String?
  published Boolean  @default(false)
  authorId  Int
  author    User     @relation(fields: [authorId], references: [id])
  tags      Tag[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([authorId])
  @@map("posts")
}

model Profile {
  id     Int    @id @default(autoincrement())
  bio    String?
  avatar String?
  userId Int    @unique
  user   User   @relation(fields: [userId], references: [id])

  @@map("profiles")
}

model Tag {
  id    Int    @id @default(autoincrement())
  name  String @unique
  posts Post[]

  @@map("tags")
}

enum Role {
  USER
  ADMIN
  MODERATOR
}
`;

// ============================================
// SUMMARY
// ============================================

/**
 * SCHEMA DEFINITION SUMMARY:
 * 
 * 1. Structure: Generator, Datasource, Models
 * 2. Models: Represent database tables
 * 3. Types: String, Int, Float, Boolean, DateTime, Json
 * 4. Attributes: @id, @default, @unique, @updatedAt
 * 5. Relations: One-to-One, One-to-Many, Many-to-Many
 */