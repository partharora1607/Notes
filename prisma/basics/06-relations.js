/**
 * ============================================
 * PRISMA RELATIONS
 * ============================================
 * 
 * 1. What are Relations
 * 2. One-to-Many
 * 3. Many-to-Many
 * 4. One-to-One
 * 5. Nested Operations
 * 6. Multiple Examples
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ============================================
// 1. WHAT ARE RELATIONS
// ============================================

/**
 * RELATIONS:
 * 
 * Relations connect models together.
 * 
 * Types:
 * - One-to-Many
 * - Many-to-Many
 * - One-to-One
 */

// ============================================
// 2. ONE-TO-MANY
// ============================================

/**
 * ONE-TO-MANY:
 * 
 * One user has many posts.
 */

// Schema
const oneToManySchema = `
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

// Query with Relations
const getUserWithPosts = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      posts: true
    }
  });
  return user;
};

// Create with Relations
const createUserWithPosts = async () => {
  const user = await prisma.user.create({
    data: {
      name: 'John',
      email: 'john@example.com',
      posts: {
        create: [
          { title: 'Post 1', content: 'Content 1' },
          { title: 'Post 2', content: 'Content 2' }
        ]
      }
    },
    include: {
      posts: true
    }
  });
  return user;
};

// ============================================
// 3. MANY-TO-MANY
// ============================================

/**
 * MANY-TO-MANY:
 * 
 * Posts have many tags, tags have many posts.
 */

// Schema
const manyToManySchema = `
model Post {
  id    Int   @id @default(autoincrement())
  title String
  tags  Tag[]
}

model Tag {
  id    Int    @id @default(autoincrement())
  name  String @unique
  posts Post[]
}
`;

// Query with Many-to-Many
const getPostWithTags = async (postId) => {
  const post = await prisma.post.findUnique({
    where: { id: postId },
    include: {
      tags: true
    }
  });
  return post;
};

// Create with Many-to-Many
const createPostWithTags = async () => {
  const post = await prisma.post.create({
    data: {
      title: 'New Post',
      tags: {
        connect: [
          { id: 1 },
          { id: 2 }
        ]
      }
    },
    include: {
      tags: true
    }
  });
  return post;
};

// ============================================
// 4. ONE-TO-ONE
// ============================================

/**
 * ONE-TO-ONE:
 * 
 * User has one profile.
 */

// Schema
const oneToOneSchema = `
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

// Query with One-to-One
const getUserWithProfile = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      profile: true
    }
  });
  return user;
};

// ============================================
// 5. NESTED OPERATIONS
// ============================================

/**
 * NESTED OPERATIONS:
 * 
 * - create
 * - connect
 * - connectOrCreate
 * - update
 * - upsert
 * - delete
 * - set
 */

// Create Nested
const createNested = async () => {
  const user = await prisma.user.create({
    data: {
      name: 'John',
      posts: {
        create: {
          title: 'New Post'
        }
      }
    }
  });
  return user;
};

// Connect Nested
const connectNested = async () => {
  const user = await prisma.user.create({
    data: {
      name: 'John',
      posts: {
        connect: [{ id: 1 }, { id: 2 }]
      }
    }
  });
  return user;
};

// Update Nested
const updateNested = async (userId) => {
  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      posts: {
        update: {
          where: { id: 1 },
          data: { title: 'Updated Title' }
        }
      }
    }
  });
  return user;
};

// ============================================
// SUMMARY
// ============================================

/**
 * RELATIONS SUMMARY:
 * 
 * 1. One-to-Many: User has many Posts
 * 2. Many-to-Many: Posts have many Tags
 * 3. One-to-One: User has one Profile
 * 4. Nested: create, connect, update, delete
 * 5. Include: Fetch related data
 */