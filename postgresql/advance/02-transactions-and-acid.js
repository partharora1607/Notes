/**
 * ============================================
 * POSTGRESQL TRANSACTIONS & ACID
 * ============================================
 * 
 * 1. What are Transactions
 * 2. ACID Properties
 * 3. Transaction Syntax
 * 4. Isolation Levels
 * 5. Multiple Examples
 */

const { pool } = require('../basics/connection');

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
 */

// ============================================
// 2. BASIC TRANSACTION
// ============================================

/**
 * TRANSACTION SYNTAX:
 * 
 * BEGIN;
 * -- operations
 * COMMIT;
 * 
 * Or:
 * BEGIN;
 * -- operations
 * ROLLBACK;
 */

// Basic Transaction
const basicTransaction = async () => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    await client.query('INSERT INTO users (name, email) VALUES ($1, $2)', ['John', 'john@example.com']);
    await client.query('INSERT INTO orders (user_id, total) VALUES ($1, $2)', [1, 100]);
    
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

// ============================================
// 3. ACID PROPERTIES
// ============================================

/**
 * ATOMICITY:
 * 
 * All operations succeed or all fail.
 */

const atomicityExample = async () => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    // All operations succeed or all fail
    await client.query('UPDATE accounts SET balance = balance - $1 WHERE id = $2', [100, 1]);
    await client.query('UPDATE accounts SET balance = balance + $1 WHERE id = $2', [100, 2]);
    
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

/**
 * CONSISTENCY:
 * 
 * Database remains in valid state.
 */

const consistencyExample = async () => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    // Constraints ensure consistency
    await client.query('INSERT INTO orders (user_id, total) VALUES ($1, $2)', [userId, total]);
    
    // Check constraint
    if (total < 0) {
      throw new Error('Total cannot be negative');
    }
    
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

/**
 * ISOLATION:
 * 
 * Concurrent transactions don't interfere.
 */

// Isolation Levels
const isolationLevels = async () => {
  const client = await pool.connect();
  
  try {
    // Set isolation level
    await client.query('SET TRANSACTION ISOLATION LEVEL READ COMMITTED');
    await client.query('BEGIN');
    
    // Transaction operations
    
    await client.query('COMMIT');
  } finally {
    client.release();
  }
};

/**
 * DURABILITY:
 * 
 * Committed changes persist.
 */

// PostgreSQL ensures durability through:
// - Write-Ahead Logging (WAL)
// - fsync
// - Replication

// ============================================
// 4. ISOLATION LEVELS
// ============================================

/**
 * ISOLATION LEVELS:
 * 
 * 1. READ UNCOMMITTED (Not supported in PostgreSQL)
 * 2. READ COMMITTED (Default)
 * 3. REPEATABLE READ
 * 4. SERIALIZABLE
 */

// READ COMMITTED (Default)
const readCommitted = async () => {
  const client = await pool.connect();
  
  try {
    await client.query('SET TRANSACTION ISOLATION LEVEL READ COMMITTED');
    await client.query('BEGIN');
    
    const result = await client.query('SELECT * FROM users WHERE id = $1', [1]);
    
    await client.query('COMMIT');
    return result.rows;
  } finally {
    client.release();
  }
};

// REPEATABLE READ
const repeatableRead = async () => {
  const client = await pool.connect();
  
  try {
    await client.query('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ');
    await client.query('BEGIN');
    
    // Same query returns same result
    const result1 = await client.query('SELECT * FROM users WHERE id = $1', [1]);
    const result2 = await client.query('SELECT * FROM users WHERE id = $1', [1]);
    
    await client.query('COMMIT');
  } finally {
    client.release();
  }
};

// SERIALIZABLE
const serializable = async () => {
  const client = await pool.connect();
  
  try {
    await client.query('SET TRANSACTION ISOLATION LEVEL SERIALIZABLE');
    await client.query('BEGIN');
    
    // Highest isolation level
    
    await client.query('COMMIT');
  } catch (error) {
    if (error.code === '40001') {  // Serialization failure
      await client.query('ROLLBACK');
      // Retry transaction
    }
  } finally {
    client.release();
  }
};

// ============================================
// 5. COMPLETE TRANSACTION EXAMPLES
// ============================================

/**
 * EXAMPLE: Bank Transfer
 */

const bankTransfer = async (fromAccountId, toAccountId, amount) => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    // Check balance
    const fromAccount = await client.query('SELECT balance FROM accounts WHERE id = $1', [fromAccountId]);
    
    if (fromAccount.rows[0].balance < amount) {
      throw new Error('Insufficient funds');
    }
    
    // Deduct from sender
    await client.query(
      'UPDATE accounts SET balance = balance - $1 WHERE id = $2',
      [amount, fromAccountId]
    );
    
    // Add to receiver
    await client.query(
      'UPDATE accounts SET balance = balance + $1 WHERE id = $2',
      [amount, toAccountId]
    );
    
    // Create transaction record
    await client.query(
      'INSERT INTO transactions (from_account, to_account, amount) VALUES ($1, $2, $3)',
      [fromAccountId, toAccountId, amount]
    );
    
    await client.query('COMMIT');
    return { success: true };
  } catch (error) {
    await client.query('ROLLBACK');
    return { success: false, error: error.message };
  } finally {
    client.release();
  }
};

/**
 * EXAMPLE: Order Processing
 */

const processOrder = async (orderData) => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    // Create order
    const orderResult = await client.query(
      'INSERT INTO orders (user_id, total, status) VALUES ($1, $2, $3) RETURNING id',
      [orderData.userId, orderData.total, 'pending']
    );
    const orderId = orderResult.rows[0].id;
    
    // Update inventory
    for (const item of orderData.items) {
      const product = await client.query(
        'SELECT quantity FROM products WHERE id = $1',
        [item.productId]
      );
      
      if (product.rows[0].quantity < item.quantity) {
        throw new Error(`Insufficient stock for product ${item.productId}`);
      }
      
      await client.query(
        'UPDATE products SET quantity = quantity - $1 WHERE id = $2',
        [item.quantity, item.productId]
      );
      
      await client.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)',
        [orderId, item.productId, item.quantity, item.price]
      );
    }
    
    // Update order status
    await client.query('UPDATE orders SET status = $1 WHERE id = $2', ['completed', orderId]);
    
    await client.query('COMMIT');
    return { success: true, orderId };
  } catch (error) {
    await client.query('ROLLBACK');
    return { success: false, error: error.message };
  } finally {
    client.release();
  }
};

// ============================================
// SUMMARY
// ============================================

/**
 * TRANSACTIONS & ACID SUMMARY:
 * 
 * 1. Transactions: BEGIN, COMMIT, ROLLBACK
 * 2. ACID: Atomicity, Consistency, Isolation, Durability
 * 3. Isolation Levels: READ COMMITTED, REPEATABLE READ, SERIALIZABLE
 * 4. Use for: Critical operations, data integrity
 */