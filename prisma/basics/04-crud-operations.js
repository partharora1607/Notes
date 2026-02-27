/**
 * ============================================
 * PRISMA CRUD OPERATIONS
 * ============================================
 * 
 * 1. Create Operations
 * 2. Read Operations
 * 3. Update Operations
 * 4. Delete Operations
 * 5. Multiple Examples
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ============================================
// 1. CREATE OPERATIONS
// ============================================

/**
 * CREATE METHODS:
 * 
 * - create() - Create single
 * - createMany() - Create multiple
 * - upsert() - Create or update
 */

// Create Single
const createUser = async () => {
  const user = await prisma.user.create({
    data: {
      name: 'John Doe',
      email: 'john@example.com',
      age: 30
    }
  });
  return user;
};

// Create with Relations
const createUserWithPosts = async () => {
  const user = await prisma.user.create({
    data: {
      name: 'John Doe',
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

// Create Many
const createManyUsers = async () => {
  const users = await prisma.user.createMany({
    data: [
      { name: 'Alice', email: 'alice@example.com' },
      { name: 'Bob', email: 'bob@example.com' },
      { name: 'Charlie', email: 'charlie@example.com' }
    ],
    skipDuplicates: true  // Skip if email already exists
  });
  return users;
};

// Upsert (Create or Update)
const upsertUser = async () => {
  const user = await prisma.user.upsert({
    where: { email: 'john@example.com' },
    update: { name: 'John Updated' },
    create: {
      name: 'John Doe',
      email: 'john@example.com'
    }
  });
  return user;
};

// ============================================
// 2. READ OPERATIONS
// ============================================

/**
 * READ METHODS:
 * 
 * - findMany() - Find multiple
 * - findUnique() - Find unique (by unique field)
 * - findFirst() - Find first matching
 * - findUniqueOrThrow() - Find or throw error
 * - count() - Count documents
 */

// Find Many
const getAllUsers = async () => {
  const users = await prisma.user.findMany();
  return users;
};

// Find with Filter
const findActiveUsers = async () => {
  const users = await prisma.user.findMany({
    where: {
      isActive: true
    }
  });
  return users;
};

// Find Unique
const findUserByEmail = async (email) => {
  const user = await prisma.user.findUnique({
    where: { email: email }
  });
  return user;
};

// Find by ID
const findUserById = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id: id }
  });
  return user;
};

// Find with Select
const findUsersWithSelect = async () => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true
    }
  });
  return users;
};

// Find with Include (Relations)
const findUsersWithPosts = async () => {
  const users = await prisma.user.findMany({
    include: {
      posts: true
    }
  });
  return users;
};

// Find with Where and Order
const findUsersSorted = async () => {
  const users = await prisma.user.findMany({
    where: {
      isActive: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  });
  return users;
};

// Pagination
const findUsersPaginated = async (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  const users = await prisma.user.findMany({
    skip: skip,
    take: limit,
    orderBy: { createdAt: 'desc' }
  });
  return users;
};

// Count
const countUsers = async () => {
  const count = await prisma.user.count({
    where: { isActive: true }
  });
  return count;
};

// ============================================
// 3. UPDATE OPERATIONS
// ============================================

/**
 * UPDATE METHODS:
 * 
 * - update() - Update single
 * - updateMany() - Update multiple
 * - upsert() - Create or update
 */

// Update Single
const updateUser = async (id, data) => {
  const user = await prisma.user.update({
    where: { id: id },
    data: {
      name: data.name,
      email: data.email
    }
  });
  return user;
};

// Update Many
const updateManyUsers = async () => {
  const result = await prisma.user.updateMany({
    where: { isActive: false },
    data: { isActive: true }
  });
  return result;
};

// Update with Increment
const incrementAge = async (id) => {
  const user = await prisma.user.update({
    where: { id: id },
    data: {
      age: {
        increment: 1
      }
    }
  });
  return user;
};

// Update with Relations
const updateUserWithPosts = async (id) => {
  const user = await prisma.user.update({
    where: { id: id },
    data: {
      name: 'Updated Name',
      posts: {
        create: {
          title: 'New Post',
          content: 'New Content'
        }
      }
    },
    include: {
      posts: true
    }
  });
  return user;
};

// ============================================
// 4. DELETE OPERATIONS
// ============================================

/**
 * DELETE METHODS:
 * 
 * - delete() - Delete single
 * - deleteMany() - Delete multiple
 */

// Delete Single
const deleteUser = async (id) => {
  const user = await prisma.user.delete({
    where: { id: id }
  });
  return user;
};

// Delete Many
const deleteManyUsers = async () => {
  const result = await prisma.user.deleteMany({
    where: { isActive: false }
  });
  return result;
};

// Delete with Relations
const deleteUserWithPosts = async (id) => {
  // Delete related posts first
  await prisma.post.deleteMany({
    where: { authorId: id }
  });
  
  // Then delete user
  const user = await prisma.user.delete({
    where: { id: id }
  });
  return user;
};

// ============================================
// 5. COMPLETE CRUD EXAMPLES
// ============================================

/**
 * COMPLETE USER MANAGEMENT:
 */

// Create User
const createUser = async (userData) => {
  try {
    const user = await prisma.user.create({
      data: userData
    });
    return { success: true, user };
  } catch (error) {
    if (error.code === 'P2002') {  // Unique constraint violation
      return { success: false, error: 'Email already exists' };
    }
    return { success: false, error: error.message };
  }
};

// Get All Users
const getAllUsers = async (filters = {}) => {
  try {
    const users = await prisma.user.findMany({
      where: {
        isActive: filters.isActive,
        role: filters.role
      },
      orderBy: { createdAt: 'desc' }
    });
    return { success: true, users };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get User By ID
const getUserById = async (id) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: id },
      include: {
        posts: true,
        profile: true
      }
    });
    
    if (!user) {
      return { success: false, error: 'User not found' };
    }
    
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Update User
const updateUser = async (id, updateData) => {
  try {
    const user = await prisma.user.update({
      where: { id: id },
      data: updateData
    });
    return { success: true, user };
  } catch (error) {
    if (error.code === 'P2025') {  // Record not found
      return { success: false, error: 'User not found' };
    }
    return { success: false, error: error.message };
  }
};

// Delete User
const deleteUser = async (id) => {
  try {
    const user = await prisma.user.delete({
      where: { id: id }
    });
    return { success: true, user };
  } catch (error) {
    if (error.code === 'P2025') {
      return { success: false, error: 'User not found' };
    }
    return { success: false, error: error.message };
  }
};

// ============================================
// SUMMARY
// ============================================

/**
 * CRUD OPERATIONS SUMMARY:
 * 
 * CREATE:
 * - create() - Create single
 * - createMany() - Create multiple
 * - upsert() - Create or update
 * 
 * READ:
 * - findMany() - Find multiple
 * - findUnique() - Find unique
 * - findFirst() - Find first
 * 
 * UPDATE:
 * - update() - Update single
 * - updateMany() - Update multiple
 * 
 * DELETE:
 * - delete() - Delete single
 * - deleteMany() - Delete multiple
 */