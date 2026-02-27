/**
 * ============================================
 * MONGODB ACID PROPERTIES
 * ============================================
 * 
 * 1. What are ACID Properties
 * 2. ACID in MongoDB
 * 3. Atomicity
 * 4. Consistency
 * 5. Isolation
 * 6. Durability
 * 7. ACID vs BASE
 * 8. Examples
 */

const mongoose = require('mongoose');

// ============================================
// 1. WHAT ARE ACID PROPERTIES
// ============================================

/**
 * ACID PROPERTIES:
 * 
 * ACID is an acronym for:
 * 
 * A - Atomicity
 * C - Consistency
 * I - Isolation
 * D - Durability
 * 
 * These properties guarantee reliable database transactions.
 * 
 * Originally from SQL databases, but MongoDB also supports ACID.
 */

/**
 * ACID IN SIMPLE TERMS:
 * 
 * Atomicity: All or nothing
 * Consistency: Valid state
 * Isolation: Concurrent operations don't interfere
 * Durability: Changes persist
 */

// ============================================
// 2. ACID IN MONGODB
// ============================================

/**
 * MONGODB ACID SUPPORT:
 * 
 * MongoDB 4.0+:
 * - Full ACID transactions for multi-document operations
 * - Single-document operations are always atomic
 * - Replica sets required for transactions
 * 
 * MongoDB 4.2+:
 * - Distributed transactions across shards
 * - Full ACID compliance
 */

// ============================================
// 3. ATOMICITY
// ============================================

/**
 * ATOMICITY:
 * 
 * "All or Nothing"
 * 
 * Either all operations succeed, or all fail.
 * No partial updates.
 */

/**
 * SINGLE DOCUMENT ATOMICITY:
 * 
 * MongoDB guarantees atomicity for single-document operations.
 * No transaction needed.
 */

// Atomic Single Document Update
const atomicUpdate = async (userId) => {
  // This is atomic - either all fields update or none
  await User.findByIdAndUpdate(userId, {
    $set: {
      name: 'John',
      email: 'john@example.com',
      age: 30
    },
    $inc: { loginCount: 1 }
  });
};

// Atomic Array Operations
const atomicArrayUpdate = async (userId) => {
  // All array operations are atomic
  await User.findByIdAndUpdate(userId, {
    $push: { tags: 'new-tag' },
    $pull: { tags: 'old-tag' },
    $addToSet: { tags: 'unique-tag' }
  });
};

/**
 * MULTI-DOCUMENT ATOMICITY:
 * 
 * Use transactions for multi-document operations.
 */

// Multi-Document Transaction
const multiDocumentAtomic = async () => {
  const session = await mongoose.startSession();
  
  try {
    session.startTransaction();
    
    // All operations succeed or all fail
    await User.findByIdAndUpdate(userId1, { $inc: { balance: -100 } }, { session });
    await User.findByIdAndUpdate(userId2, { $inc: { balance: 100 } }, { session });
    await Transaction.create([{ from: userId1, to: userId2, amount: 100 }], { session });
    
    await session.commitTransaction();
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};

// ============================================
// 4. CONSISTENCY
// ============================================

/**
 * CONSISTENCY:
 * 
 * "Valid State"
 * 
 * Database remains in a valid state after transaction.
 * Data integrity is maintained.
 */

/**
 * CONSISTENCY IN MONGODB:
 * 
 * 1. Schema Validation
 * 2. Unique Indexes
 * 3. Referential Integrity (application-level)
 * 4. Constraints
 */

// Schema Validation
const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,  // Ensures consistency
    validate: {
      validator: function(v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      },
      message: 'Invalid email'
    }
  },
  age: {
    type: Number,
    min: 0,  // Consistency constraint
    max: 120
  }
});

// Consistency with Transactions
const maintainConsistency = async (orderData) => {
  const session = await mongoose.startSession();
  
  try {
    session.startTransaction();
    
    // Create order
    const order = await Order.create([orderData], { session });
    
    // Update inventory (maintain consistency)
    for (const item of orderData.items) {
      const product = await Product.findByIdAndUpdate(
        item.productId,
        { $inc: { quantity: -item.quantity } },
        { session, new: true }
      );
      
      // Consistency check
      if (product.quantity < 0) {
        throw new Error('Insufficient stock');
      }
    }
    
    // Update user's order count
    await User.findByIdAndUpdate(
      orderData.userId,
      { $inc: { totalOrders: 1, totalSpent: orderData.total } },
      { session }
    );
    
    await session.commitTransaction();
    return order;
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};

// ============================================
// 5. ISOLATION
// ============================================

/**
 * ISOLATION:
 * 
 * "Concurrent Operations Don't Interfere"
 * 
 * Transactions are isolated from each other.
 * One transaction doesn't see uncommitted changes from another.
 */

/**
 * ISOLATION LEVELS:
 * 
 * MongoDB supports:
 * - Read Uncommitted (default)
 * - Read Committed (with transactions)
 * - Snapshot Isolation (with transactions)
 */

// Isolation Example
const isolationExample = async () => {
  const session1 = await mongoose.startSession();
  const session2 = await mongoose.startSession();
  
  // Transaction 1
  session1.startTransaction();
  await User.findByIdAndUpdate(userId, { $inc: { balance: 100 } }, { session: session1 });
  // Not committed yet
  
  // Transaction 2 (can't see Transaction 1's changes)
  session2.startTransaction();
  const user = await User.findById(userId, null, { session: session2 });
  // user.balance doesn't include Transaction 1's +100
  
  await session1.commitTransaction();
  await session2.commitTransaction();
  
  session1.endSession();
  session2.endSession();
};

// Read Concern (Isolation Control)
const readConcernExample = async () => {
  // Read committed data only
  const user = await User.findById(userId, null, {
    readConcern: { level: 'majority' }
  });
  
  return user;
};

// Write Concern (Durability Control)
const writeConcernExample = async () => {
  // Wait for majority of replicas to confirm
  await User.create(userData, {
    writeConcern: { w: 'majority', wtimeout: 5000 }
  });
};

// ============================================
// 6. DURABILITY
// ============================================

/**
 * DURABILITY:
 * 
 * "Changes Persist"
 * 
 * Once a transaction is committed, changes are permanent.
 * Survives system crashes, power failures, etc.
 */

/**
 * DURABILITY IN MONGODB:
 * 
 * 1. Write-Ahead Logging (WAL)
 * 2. Journaling
 * 3. Replication
 * 4. Write Concern
 */

// Write Concern Levels
const durability = async () => {
  // Level 1: Acknowledged (default)
  await User.create(userData);
  
  // Level 2: Majority (more durable)
  await User.create(userData, {
    writeConcern: { w: 'majority' }
  });
  
  // Level 3: All replicas (most durable)
  await User.create(userData, {
    writeConcern: { w: 'all' }
  });
  
  // With timeout
  await User.create(userData, {
    writeConcern: { w: 'majority', wtimeout: 5000 }
  });
};

// Journaling (Durability)
// MongoDB uses journaling to ensure durability
// Changes written to journal before being applied to data files

// ============================================
// 7. ACID vs BASE
// ============================================

/**
 * ACID vs BASE:
 * 
 * ACID (Traditional):
 * - Atomicity
 * - Consistency
 * - Isolation
 * - Durability
 * - Strong consistency
 * - SQL databases
 * 
 * BASE (NoSQL):
 * - Basically Available
 * - Soft state
 * - Eventually consistent
 * - High availability
 * - NoSQL databases (older MongoDB)
 * 
 * Modern MongoDB:
 * - Supports both ACID and BASE
 * - ACID for transactions
 * - BASE for eventual consistency (replication)
 */

// ============================================
// 8. COMPLETE ACID EXAMPLE
// ============================================

/**
 * COMPLETE EXAMPLE: Bank Transfer
 * 
 * Demonstrates all ACID properties:
 * - Atomicity: All operations succeed or fail
 * - Consistency: Balances remain valid
 * - Isolation: Concurrent transfers don't interfere
 * - Durability: Changes persist
 */

const bankTransfer = async (fromAccountId, toAccountId, amount) => {
  const session = await mongoose.startSession();
  
  try {
    // Start transaction (Isolation)
    session.startTransaction();
    
    // Atomicity: All operations succeed or all fail
    const fromAccount = await Account.findByIdAndUpdate(
      fromAccountId,
      { $inc: { balance: -amount } },
      { session, new: true }
    );
    
    // Consistency: Check balance is valid
    if (fromAccount.balance < 0) {
      throw new Error('Insufficient funds');
    }
    
    const toAccount = await Account.findByIdAndUpdate(
      toAccountId,
      { $inc: { balance: amount } },
      { session, new: true }
    );
    
    // Consistency: Create transaction record
    await Transaction.create([{
      fromAccount: fromAccountId,
      toAccount: toAccountId,
      amount: amount,
      type: 'transfer',
      status: 'completed',
      timestamp: new Date()
    }], { session });
    
    // Durability: Commit with write concern
    await session.commitTransaction({
      writeConcern: { w: 'majority' }
    });
    
    return {
      success: true,
      fromBalance: fromAccount.balance,
      toBalance: toAccount.balance
    };
  } catch (error) {
    // Atomicity: Rollback on error
    await session.abortTransaction();
    return {
      success: false,
      error: error.message
    };
  } finally {
    session.endSession();
  }
};

// ============================================
// 9. ACID PROPERTIES SUMMARY
// ============================================

/**
 * ACID PROPERTIES SUMMARY:
 * 
 * ATOMICITY:
 * - Single document: Always atomic
 * - Multi-document: Use transactions
 * - All or nothing
 * 
 * CONSISTENCY:
 * - Schema validation
 * - Unique indexes
 * - Application-level constraints
 * - Valid state maintained
 * 
 * ISOLATION:
 * - Transactions isolated
 * - Read/write concerns
 * - Concurrent operations don't interfere
 * 
 * DURABILITY:
 * - Journaling
 * - Write concern
 * - Replication
 * - Changes persist
 * 
 * WHEN TO USE:
 * - Financial transactions
 * - Critical operations
 * - Multi-document updates
 * - Need all-or-nothing guarantee
 */

// ============================================
// 10. PRACTICAL EXAMPLES
// ============================================

/**
 * EXAMPLE 1: E-commerce Order
 */

const processOrder = async (orderData) => {
  const session = await mongoose.startSession();
  
  try {
    session.startTransaction();
    
    // Atomicity: All operations together
    const order = await Order.create([orderData], { session });
    
    // Consistency: Update inventory
    for (const item of orderData.items) {
      const product = await Product.findByIdAndUpdate(
        item.productId,
        { $inc: { quantity: -item.quantity } } },
        { session, new: true }
      );
      
      if (product.quantity < 0) {
        throw new Error('Insufficient stock');
      }
    }
    
    // Consistency: Update user stats
    await User.findByIdAndUpdate(
      orderData.userId,
      {
        $inc: {
          totalOrders: 1,
          totalSpent: orderData.total
        }
      },
      { session }
    );
    
    // Durability: Commit with majority
    await session.commitTransaction({
      writeConcern: { w: 'majority' }
    });
    
    return order;
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};

/**
 * EXAMPLE 2: User Registration
 */

const registerUser = async (userData) => {
  const session = await mongoose.startSession();
  
  try {
    session.startTransaction();
    
    // Atomicity: Create user and profile together
    const user = await User.create([userData], { session });
    
    // Consistency: Create default profile
    await Profile.create([{
      userId: user[0]._id,
      settings: {},
      preferences: {}
    }], { session });
    
    // Consistency: Initialize stats
    await UserStats.create([{
      userId: user[0]._id,
      loginCount: 0,
      lastLogin: null
    }], { session });
    
    await session.commitTransaction();
    return user[0];
  } catch (error) {
    await session.abortTransaction();
    throw error;
  } finally {
    session.endSession();
  }
};

// ============================================
// SUMMARY
// ============================================

/**
 * ACID PROPERTIES SUMMARY:
 * 
 * 1. Atomicity: All or nothing (transactions)
 * 2. Consistency: Valid state (validation, constraints)
 * 3. Isolation: Concurrent operations isolated
 * 4. Durability: Changes persist (journaling, replication)
 * 
 * MongoDB Support:
 * - Single document: Always ACID
 * - Multi-document: Transactions (MongoDB 4.0+)
 * - Distributed: Sharded transactions (MongoDB 4.2+)
 */