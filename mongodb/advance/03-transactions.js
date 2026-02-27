/**
 * ============================================
 * MONGODB TRANSACTIONS
 * ============================================
 * 
 * 1. What are Transactions
 * 2. When to Use Transactions
 * 3. Transaction Syntax
 * 4. Multiple Examples
 * 5. Error Handling
 */

const mongoose = require('mongoose');

// ============================================
// 1. WHAT ARE TRANSACTIONS
// ============================================

/**
 * TRANSACTIONS:
 * 
 * Transactions ensure multiple operations
 * either all succeed or all fail (ACID).
 * 
 * ACID Properties:
 * - Atomicity: All or nothing
 * - Consistency: Valid state
 * - Isolation: Concurrent operations
 * - Durability: Committed changes persist
 * 
 * Note: Transactions require replica set
 */

// ============================================
// 2. WHEN TO USE TRANSACTIONS
// ============================================

/**
 * USE TRANSACTIONS WHEN:
 * 
 * ✅ Multiple documents need to be updated
 * ✅ Need all-or-nothing guarantee
 * ✅ Financial operations
 * ✅ Inventory management
 * ✅ Order processing
 * 
 * ❌ DON'T USE FOR:
 * - Single document operations
 * - Read-only operations
 * - Simple CRUD
 */

// ============================================
// 3. BASIC TRANSACTION
// ============================================

/**
 * BASIC TRANSACTION SYNTAX:
 */

const basicTransaction = async () => {
  const session = await mongoose.startSession();
  
  try {
    session.startTransaction();
    
    // Operations
    await User.create([{ name: 'John', email: 'john@example.com' }], { session });
    await Order.create([{ userId: userId, total: 100 }], { session });
    
    // Commit transaction
    await session.commitTransaction();
    console.log('Transaction committed');
  } catch (error) {
    // Rollback on error
    await session.abortTransaction();
    console.error('Transaction aborted:', error);
    throw error;
  } finally {
    session.endSession();
  }
};

// ============================================
// 4. TRANSACTION WITH MULTIPLE OPERATIONS
// ============================================

/**
 * EXAMPLE: Transfer Money
 */

const transferMoney = async (fromUserId, toUserId, amount) => {
  const session = await mongoose.startSession();
  
  try {
    session.startTransaction();
    
    // Deduct from sender
    const fromUser = await User.findByIdAndUpdate(
      fromUserId,
      { $inc: { balance: -amount } },
      { session, new: true }
    );
    
    if (fromUser.balance < 0) {
      throw new Error('Insufficient balance');
    }
    
    // Add to receiver
    await User.findByIdAndUpdate(
      toUserId,
      { $inc: { balance: amount } },
      { session }
    );
    
    // Create transaction record
    await Transaction.create([{
      fromUserId,
      toUserId,
      amount,
      type: 'transfer',
      status: 'completed'
    }], { session });
    
    await session.commitTransaction();
    return { success: true };
  } catch (error) {
    await session.abortTransaction();
    return { success: false, error: error.message };
  } finally {
    session.endSession();
  }
};

// ============================================
// 5. ORDER PROCESSING TRANSACTION
// ============================================

/**
 * EXAMPLE: Process Order
 */

const processOrder = async (orderData) => {
  const session = await mongoose.startSession();
  
  try {
    session.startTransaction();
    
    // Create order
    const order = await Order.create([orderData], { session });
    
    // Update inventory for each item
    for (const item of orderData.items) {
      const product = await Product.findByIdAndUpdate(
        item.productId,
        { $inc: { quantity: -item.quantity } },
        { session, new: true }
      );
      
      if (product.quantity < 0) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }
    }
    
    // Update user's order count
    await User.findByIdAndUpdate(
      orderData.userId,
      { $inc: { totalOrders: 1 } },
      { session }
    );
    
    await session.commitTransaction();
    return { success: true, orderId: order[0]._id };
  } catch (error) {
    await session.abortTransaction();
    return { success: false, error: error.message };
  } finally {
    session.endSession();
  }
};

// ============================================
// 6. TRANSACTION WITH RETRY
// ============================================

/**
 * RETRY LOGIC:
 */

const transactionWithRetry = async (operation, maxRetries = 3) => {
  for (let i = 0; i < maxRetries; i++) {
    const session = await mongoose.startSession();
    
    try {
      session.startTransaction();
      const result = await operation(session);
      await session.commitTransaction();
      return result;
    } catch (error) {
      await session.abortTransaction();
      
      if (i === maxRetries - 1) {
        throw error;
      }
      
      // Wait before retry
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    } finally {
      session.endSession();
    }
  }
};

// ============================================
// SUMMARY
// ============================================

/**
 * TRANSACTIONS SUMMARY:
 * 
 * 1. Use for: Multiple document operations
 * 2. Syntax: startSession(), startTransaction(), commit/abort
 * 3. Error Handling: Always abort on error
 * 4. Best Practice: Use try-catch-finally
 * 5. Note: Requires replica set
 */