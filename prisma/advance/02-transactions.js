/**
 * ============================================
 * PRISMA TRANSACTIONS
 * ============================================
 * 
 * 1. What are Transactions
 * 2. Interactive Transactions
 * 3. Batch Transactions
 * 4. Multiple Examples
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ============================================
// 1. WHAT ARE TRANSACTIONS
// ============================================

/**
 * TRANSACTIONS:
 * 
 * Transactions ensure multiple operations
 * either all succeed or all fail (ACID).
 */

// ============================================
// 2. INTERACTIVE TRANSACTIONS
// ============================================

/**
 * INTERACTIVE TRANSACTIONS:
 * 
 * Execute multiple operations in a transaction.
 */

// Basic Transaction
const basicTransaction = async () => {
  const result = await prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        name: 'John',
        email: 'john@example.com'
      }
    });
    
    const post = await tx.post.create({
      data: {
        title: 'New Post',
        authorId: user.id
      }
    });
    
    return { user, post };
  });
  
  return result;
};

// ============================================
// 3. TRANSACTION EXAMPLES
// ============================================

/**
 * EXAMPLE: Bank Transfer
 */

const bankTransfer = async (fromUserId, toUserId, amount) => {
  try {
    const result = await prisma.$transaction(async (tx) => {
      // Deduct from sender
      const fromUser = await tx.user.update({
        where: { id: fromUserId },
        data: {
          balance: { decrement: amount }
        }
      });
      
      if (fromUser.balance < 0) {
        throw new Error('Insufficient balance');
      }
      
      // Add to receiver
      await tx.user.update({
        where: { id: toUserId },
        data: {
          balance: { increment: amount }
        }
      });
      
      // Create transaction record
      await tx.transaction.create({
        data: {
          fromUserId,
          toUserId,
          amount,
          type: 'transfer'
        }
      });
      
      return { success: true };
    });
    
    return result;
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ============================================
// 3. BATCH TRANSACTIONS
// ============================================

/**
 * BATCH TRANSACTIONS:
 * 
 * Execute multiple operations in parallel.
 */

// Batch Transaction
const batchTransaction = async () => {
  const result = await prisma.$transaction([
    prisma.user.create({ data: { name: 'User 1', email: 'user1@example.com' } }),
    prisma.user.create({ data: { name: 'User 2', email: 'user2@example.com' } }),
    prisma.user.create({ data: { name: 'User 3', email: 'user3@example.com' } })
  ]);
  
  return result;
};

// ============================================
// 4. TRANSACTION OPTIONS
// ============================================

/**
 * TRANSACTION OPTIONS:
 * 
 * - maxWait: Maximum time to wait for transaction
 * - timeout: Maximum time for transaction
 * - isolationLevel: Transaction isolation level
 */

// Transaction with Options
const transactionWithOptions = async () => {
  const result = await prisma.$transaction(
    async (tx) => {
      // Operations
    },
    {
      maxWait: 5000,  // 5 seconds
      timeout: 10000,  // 10 seconds
      isolationLevel: 'ReadCommitted'  // PostgreSQL only
    }
  );
  
  return result;
};

// ============================================
// 5. MORE TRANSACTION EXAMPLES
// ============================================

/**
 * EXAMPLE: Order Processing
 */

const processOrder = async (orderData) => {
  try {
    const result = await prisma.$transaction(async (tx) => {
      // Create order
      const order = await tx.order.create({
        data: {
          userId: orderData.userId,
          total: orderData.total,
          items: {
            create: orderData.items
          }
        }
      });
      
      // Update inventory
      for (const item of orderData.items) {
        await tx.product.update({
          where: { id: item.productId },
          data: {
            quantity: { decrement: item.quantity }
          }
        });
      }
      
      // Update user stats
      await tx.user.update({
        where: { id: orderData.userId },
        data: {
          totalOrders: { increment: 1 },
          totalSpent: { increment: orderData.total }
        }
      });
      
      return order;
    });
    
    return { success: true, order: result };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ============================================
// SUMMARY
// ============================================

/**
 * TRANSACTIONS SUMMARY:
 * 
 * 1. Interactive: $transaction(async (tx) => { ... })
 * 2. Batch: $transaction([...operations])
 * 3. Options: maxWait, timeout, isolationLevel
 * 4. Use for: Multiple operations that must succeed together
 * 5. Error Handling: Automatic rollback on error
 */