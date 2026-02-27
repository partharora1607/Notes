/**
 * ============================================
 * POSTGRESQL CRUD OPERATIONS
 * ============================================
 * 
 * 1. Create Operations (INSERT)
 * 2. Read Operations (SELECT)
 * 3. Update Operations (UPDATE)
 * 4. Delete Operations (DELETE)
 * 5. Multiple Examples
 */

const { pool } = require('./connection');

// ============================================
// 1. CREATE OPERATIONS (INSERT)
// ============================================

/**
 * INSERT METHODS:
 * 
 * - INSERT INTO ... VALUES
 * - INSERT INTO ... SELECT
 * - INSERT ... RETURNING
 */

// Insert Single Row
const insertUser = async (name, email, age) => {
  const result = await pool.query(
    'INSERT INTO users (name, email, age) VALUES ($1, $2, $3) RETURNING *',
    [name, email, age]
  );
  return result.rows[0];
};

// Insert Multiple Rows
const insertMultipleUsers = async (users) => {
  const values = users.map((_, i) => {
    const base = i * 3;
    return `($${base + 1}, $${base + 2}, $${base + 3})`;
  }).join(', ');

  const params = users.flatMap(u => [u.name, u.email, u.age]);
  
  const result = await pool.query(
    `INSERT INTO users (name, email, age) VALUES ${values} RETURNING *`,
    params
  );
  
  return result.rows;
};

// Insert with Default Values
const insertWithDefaults = async (name, email) => {
  const result = await pool.query(
    'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
    [name, email]
  );
  return result.rows[0];
};

// Insert from Select
const insertFromSelect = async () => {
  await pool.query(`
    INSERT INTO users_backup (name, email, age)
    SELECT name, email, age FROM users WHERE age > 18
  `);
};

// ============================================
// 2. READ OPERATIONS (SELECT)
// ============================================

/**
 * SELECT METHODS:
 * 
 * - SELECT * FROM
 * - SELECT with WHERE
 * - SELECT with JOIN
 * - SELECT with ORDER BY
 * - SELECT with LIMIT/OFFSET
 */

// Select All
const getAllUsers = async () => {
  const result = await pool.query('SELECT * FROM users');
  return result.rows;
};

// Select with Filter
const getUsersByAge = async (minAge, maxAge) => {
  const result = await pool.query(
    'SELECT * FROM users WHERE age BETWEEN $1 AND $2',
    [minAge, maxAge]
  );
  return result.rows;
};

// Select Specific Columns
const getUserNames = async () => {
  const result = await pool.query('SELECT id, name, email FROM users');
  return result.rows;
};

// Select with Order By
const getUsersSorted = async () => {
  const result = await pool.query(
    'SELECT * FROM users ORDER BY age DESC, name ASC'
  );
  return result.rows;
};

// Select with Limit and Offset (Pagination)
const getUsersPaginated = async (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  const result = await pool.query(
    'SELECT * FROM users ORDER BY id LIMIT $1 OFFSET $2',
    [limit, offset]
  );
  return result.rows;
};

// Select with Distinct
const getDistinctAges = async () => {
  const result = await pool.query('SELECT DISTINCT age FROM users ORDER BY age');
  return result.rows;
};

// Select Count
const getUserCount = async () => {
  const result = await pool.query('SELECT COUNT(*) FROM users');
  return parseInt(result.rows[0].count);
};

// Select One
const getUserById = async (id) => {
  const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
  return result.rows[0] || null;
};

// ============================================
// 3. UPDATE OPERATIONS (UPDATE)
// ============================================

/**
 * UPDATE METHODS:
 * 
 * - UPDATE ... SET
 * - UPDATE ... WHERE
 * - UPDATE ... RETURNING
 */

// Update Single Row
const updateUser = async (id, name, email) => {
  const result = await pool.query(
    'UPDATE users SET name = $1, email = $2, updated_at = NOW() WHERE id = $3 RETURNING *',
    [name, email, id]
  );
  return result.rows[0];
};

// Update Multiple Rows
const updateActiveUsers = async (newRole) => {
  const result = await pool.query(
    'UPDATE users SET role = $1 WHERE is_active = true RETURNING *',
    [newRole]
  );
  return result.rows;
};

// Update with Increment
const incrementAge = async (id) => {
  const result = await pool.query(
    'UPDATE users SET age = age + 1 WHERE id = $1 RETURNING *',
    [id]
  );
  return result.rows[0];
};

// Update with Subquery
const updateFromSubquery = async () => {
  await pool.query(`
    UPDATE users 
    SET total_orders = (
      SELECT COUNT(*) FROM orders WHERE orders.user_id = users.id
    )
  `);
};

// ============================================
// 4. DELETE OPERATIONS (DELETE)
// ============================================

/**
 * DELETE METHODS:
 * 
 * - DELETE FROM ... WHERE
 * - DELETE ... RETURNING
 * - TRUNCATE
 */

// Delete Single Row
const deleteUser = async (id) => {
  const result = await pool.query(
    'DELETE FROM users WHERE id = $1 RETURNING *',
    [id]
  );
  return result.rows[0];
};

// Delete Multiple Rows
const deleteInactiveUsers = async () => {
  const result = await pool.query(
    'DELETE FROM users WHERE is_active = false RETURNING *'
  );
  return result.rows;
};

// Delete All
const deleteAllUsers = async () => {
  await pool.query('DELETE FROM users');
};

// Truncate (Faster than DELETE)
const truncateUsers = async () => {
  await pool.query('TRUNCATE TABLE users RESTART IDENTITY CASCADE');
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
    const result = await pool.query(
      `INSERT INTO users (name, email, age, role) 
       VALUES ($1, $2, $3, $4) 
       RETURNING *`,
      [userData.name, userData.email, userData.age, userData.role || 'user']
    );
    return { success: true, user: result.rows[0] };
  } catch (error) {
    if (error.code === '23505') {  // Unique violation
      return { success: false, error: 'Email already exists' };
    }
    return { success: false, error: error.message };
  }
};

// Get All Users
const getAllUsers = async (filters = {}) => {
  let query = 'SELECT * FROM users WHERE 1=1';
  const params = [];
  let paramCount = 1;

  if (filters.isActive !== undefined) {
    query += ` AND is_active = $${paramCount++}`;
    params.push(filters.isActive);
  }

  if (filters.role) {
    query += ` AND role = $${paramCount++}`;
    params.push(filters.role);
  }

  if (filters.minAge) {
    query += ` AND age >= $${paramCount++}`;
    params.push(filters.minAge);
  }

  query += ' ORDER BY created_at DESC';

  const result = await pool.query(query, params);
  return result.rows;
};

// Get User By ID
const getUserById = async (id) => {
  try {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return { success: false, error: 'User not found' };
    }
    return { success: true, user: result.rows[0] };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Update User
const updateUser = async (id, updateData) => {
  try {
    const fields = [];
    const values = [];
    let paramCount = 1;

    Object.keys(updateData).forEach(key => {
      if (key !== 'id') {
        fields.push(`${key} = $${paramCount++}`);
        values.push(updateData[key]);
      }
    });

    if (fields.length === 0) {
      return { success: false, error: 'No fields to update' };
    }

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const query = `UPDATE users SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;
    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      return { success: false, error: 'User not found' };
    }

    return { success: true, user: result.rows[0] };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Delete User
const deleteUser = async (id) => {
  try {
    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return { success: false, error: 'User not found' };
    }

    return { success: true, user: result.rows[0] };
  } catch (error) {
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
 * - INSERT INTO ... VALUES
 * - INSERT ... RETURNING *
 * 
 * READ:
 * - SELECT * FROM ...
 * - SELECT with WHERE, ORDER BY, LIMIT
 * 
 * UPDATE:
 * - UPDATE ... SET ... WHERE
 * - UPDATE ... RETURNING *
 * 
 * DELETE:
 * - DELETE FROM ... WHERE
 * - DELETE ... RETURNING *
 */