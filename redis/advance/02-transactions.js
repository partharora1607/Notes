/**
 * ============================================
 * REDIS TRANSACTIONS
 * ============================================
 * 
 * 1. What are Transactions
 * 2. MULTI/EXEC
 * 3. WATCH
 * 4. DISCARD
 * 5. Multiple Examples
 */

const redis = require('redis');
const client = redis.createClient();

// ============================================
// 1. WHAT ARE TRANSACTIONS
// ============================================

/**
 * TRANSACTIONS:
 * 
 * Execute multiple commands atomically.
 * All commands succeed or all fail.
 * 
 * Note: Redis transactions are not like SQL transactions.
 * Commands are queued and executed together.
 */

// ============================================
// 2. MULTI/EXEC
// ============================================

/**
 * MULTI/EXEC:
 * 
 * MULTI - Start transaction
 * EXEC - Execute transaction
 */

// Basic Transaction
const basicTransaction = async () => {
  await client.multi()
    .set('key1', 'value1')
    .set('key2', 'value2')
    .incr('counter')
    .exec();
};

// Transaction with Results
const transactionWithResults = async () => {
  const results = await client.multi()
    .set('key1', 'value1')
    .get('key1')
    .incr('counter')
    .exec();
  
  return results;
};

// ============================================
// 3. WATCH
// ============================================

/**
 * WATCH:
 * 
 * Watch keys for changes.
 * If watched keys change, transaction fails.
 * 
 * Use for optimistic locking.
 */

// Watch and Transaction
const watchTransaction = async () => {
  await client.watch('balance');
  
  const balance = await client.get('balance');
  const newBalance = parseInt(balance) - 100;
  
  const result = await client.multi()
    .set('balance', newBalance.toString())
    .exec();
  
  // If balance changed, result is null
  if (result === null) {
    // Retry transaction
  }
  
  return result;
};

// ============================================
// 4. COMPLETE TRANSACTION EXAMPLE
// ============================================

/**
 * EXAMPLE: Transfer Money
 */

const transferMoney = async (fromAccount, toAccount, amount) => {
  await client.watch(`account:${fromAccount}`, `account:${toAccount}`);
  
  const fromBalance = await client.get(`account:${fromAccount}`);
  const toBalance = await client.get(`account:${toAccount}`);
  
  if (parseInt(fromBalance) < amount) {
    await client.unwatch();
    throw new Error('Insufficient funds');
  }
  
  const result = await client.multi()
    .decrBy(`account:${fromAccount}`, amount)
    .incrBy(`account:${toAccount}`, amount)
    .exec();
  
  if (result === null) {
    // Retry transaction
    return transferMoney(fromAccount, toAccount, amount);
  }
  
  return result;
};

// ============================================
// SUMMARY
// ============================================

/**
 * TRANSACTIONS SUMMARY:
 * 
 * 1. MULTI/EXEC: Execute commands atomically
 * 2. WATCH: Optimistic locking
 * 3. Use for: Multiple operations that must succeed together
 * 4. Note: Commands are queued, not executed immediately
 */