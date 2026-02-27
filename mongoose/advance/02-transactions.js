/**
 * ============================================
 * MONGOOSE TRANSACTIONS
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
 * Note: Transactions require replica set
 */

// ============================================
// 2. BASIC TRANSACTION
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
// 3. TRANSACTION WITH MULTIPLE OPERATIONS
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