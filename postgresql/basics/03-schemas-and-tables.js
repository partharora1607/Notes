/**
 * ============================================
 * POSTGRESQL SCHEMAS & TABLES
 * ============================================
 * 
 * 1. What is a Schema
 * 2. Creating Tables
 * 3. Data Types
 * 4. Constraints
 * 5. Indexes
 * 6. Altering Tables
 */

const { pool } = require('./connection');

// ============================================
// 1. WHAT IS A SCHEMA
// ============================================

/**
 * SCHEMA:
 * 
 * Schema is a namespace for database objects.
 * 
 * Structure:
 * Database → Schema → Table
 * 
 * Default schema: 'public'
 */

// Create Schema
const createSchema = async () => {
  await pool.query('CREATE SCHEMA IF NOT EXISTS myschema');
};

// Use Schema
const useSchema = async () => {
  await pool.query('SET search_path TO myschema');
};

// ============================================
// 2. CREATING TABLES
// ============================================

/**
 * BASIC TABLE:
 */

// Simple Table
const createUsersTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      age INTEGER,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);
};

// Table with All Constraints
const createProductsTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      description TEXT,
      price DECIMAL(10, 2) NOT NULL CHECK (price > 0),
      quantity INTEGER DEFAULT 0 CHECK (quantity >= 0),
      category_id INTEGER,
      is_active BOOLEAN DEFAULT true,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW(),
      
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
    )
  `);
};

// ============================================
// 3. DATA TYPES
// ============================================

/**
 * COMMON DATA TYPES:
 */

// Numeric Types
const numericTypes = `
CREATE TABLE numeric_example (
  id SERIAL PRIMARY KEY,
  small_int SMALLINT,
  integer_col INTEGER,
  big_int BIGINT,
  decimal_col DECIMAL(10, 2),
  numeric_col NUMERIC(10, 2),
  real_col REAL,
  double_col DOUBLE PRECISION
);
`;

// Character Types
const characterTypes = `
CREATE TABLE character_example (
  id SERIAL PRIMARY KEY,
  varchar_col VARCHAR(100),
  char_col CHAR(10),
  text_col TEXT
);
`;

// Date/Time Types
const dateTimeTypes = `
CREATE TABLE datetime_example (
  id SERIAL PRIMARY KEY,
  date_col DATE,
  time_col TIME,
  timestamp_col TIMESTAMP,
  timestamptz_col TIMESTAMPTZ,
  interval_col INTERVAL
);
`;

// JSON Types
const jsonTypes = `
CREATE TABLE json_example (
  id SERIAL PRIMARY KEY,
  json_col JSON,
  jsonb_col JSONB
);
`;

// Array Types
const arrayTypes = `
CREATE TABLE array_example (
  id SERIAL PRIMARY KEY,
  tags TEXT[],
  numbers INTEGER[]
);
`;

// UUID Type
const uuidType = `
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE uuid_example (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100)
);
`;

// ============================================
// 4. CONSTRAINTS
// ============================================

/**
 * CONSTRAINT TYPES:
 * 
 * - PRIMARY KEY
 * - FOREIGN KEY
 * - UNIQUE
 * - NOT NULL
 * - CHECK
 * - DEFAULT
 */

// Primary Key
const primaryKeyExample = `
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(100) UNIQUE
);
`;

// Foreign Key
const foreignKeyExample = `
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  total DECIMAL(10, 2),
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
`;

// Check Constraint
const checkConstraintExample = `
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  price DECIMAL(10, 2) CHECK (price > 0),
  quantity INTEGER CHECK (quantity >= 0),
  age INTEGER CHECK (age BETWEEN 0 AND 120)
);
`;

// Unique Constraint
const uniqueConstraintExample = `
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(100) UNIQUE,
  username VARCHAR(50) UNIQUE NOT NULL
);
`;

// Composite Unique
const compositeUniqueExample = `
CREATE TABLE user_roles (
  user_id INTEGER,
  role_id INTEGER,
  UNIQUE(user_id, role_id)
);
`;

// ============================================
// 5. INDEXES
// ============================================

/**
 * INDEXES:
 * 
 * Improve query performance.
 */

// Single Column Index
const singleIndex = `
CREATE INDEX idx_users_email ON users(email);
`;

// Composite Index
const compositeIndex = `
CREATE INDEX idx_users_name_age ON users(name, age);
`;

// Unique Index
const uniqueIndex = `
CREATE UNIQUE INDEX idx_users_email_unique ON users(email);
`;

// Partial Index
const partialIndex = `
CREATE INDEX idx_active_users ON users(email) WHERE is_active = true;
`;

// ============================================
// 6. ALTERING TABLES
// ============================================

/**
 * ALTER TABLE OPERATIONS:
 */

// Add Column
const addColumn = async () => {
  await pool.query(`
    ALTER TABLE users 
    ADD COLUMN phone VARCHAR(20)
  `);
};

// Drop Column
const dropColumn = async () => {
  await pool.query(`
    ALTER TABLE users 
    DROP COLUMN phone
  `);
};

// Modify Column
const modifyColumn = async () => {
  await pool.query(`
    ALTER TABLE users 
    ALTER COLUMN email TYPE VARCHAR(200)
  `);
};

// Add Constraint
const addConstraint = async () => {
  await pool.query(`
    ALTER TABLE users 
    ADD CONSTRAINT check_age CHECK (age >= 0)
  `);
};

// Drop Constraint
const dropConstraint = async () => {
  await pool.query(`
    ALTER TABLE users 
    DROP CONSTRAINT check_age
  `);
};

// Rename Table
const renameTable = async () => {
  await pool.query(`
    ALTER TABLE users 
    RENAME TO customers
  `);
};

// ============================================
// 7. COMPLETE TABLE EXAMPLE
// ============================================

/**
 * COMPLETE EXAMPLE:
 */

const createCompleteTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(100) UNIQUE NOT NULL,
      name VARCHAR(100) NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      age INTEGER CHECK (age >= 0 AND age <= 120),
      role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin', 'moderator')),
      is_active BOOLEAN DEFAULT true,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    )
  `);

  // Create indexes
  await pool.query('CREATE INDEX idx_users_email ON users(email)');
  await pool.query('CREATE INDEX idx_users_role ON users(role)');
  await pool.query('CREATE INDEX idx_active_users ON users(email) WHERE is_active = true');
};

// ============================================
// SUMMARY
// ============================================

/**
 * SCHEMAS & TABLES SUMMARY:
 * 
 * 1. Schema: Namespace for database objects
 * 2. Tables: Store data in rows and columns
 * 3. Data Types: Numeric, character, date/time, JSON, arrays
 * 4. Constraints: Primary key, foreign key, unique, check, not null
 * 5. Indexes: Improve query performance
 * 6. Alter: Modify table structure
 */