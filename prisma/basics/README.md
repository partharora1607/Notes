# Prisma - Basics

This folder contains fundamental Prisma concepts and operations.

## 📚 Files Overview

### 01-what-is-prisma.js
**What is Prisma?**
- Prisma definition (ORM)
- Prisma vs other ORMs (Sequelize, TypeORM, Mongoose)
- Prisma features
- Prisma components (Schema, Client, Migrate, Studio)
- When to use Prisma

**Key Concepts:**
- Prisma = Next-generation ORM
- Type-safe database client
- Schema-first approach
- Works with multiple databases

### 02-installation-and-setup.js
**Installation & Setup**
- Installation (npm install prisma @prisma/client)
- Initial setup (npx prisma init)
- Schema definition
- Generate client (npx prisma generate)
- Database connection
- Complete setup example

**Key Concepts:**
- Install: npm install prisma @prisma/client
- Init: npx prisma init
- Generate: npx prisma generate
- Connection: Set DATABASE_URL in .env

### 03-schema-definition.js
**Schema Definition**
- Schema structure (Generator, Datasource, Models)
- Models
- Fields and types (String, Int, Float, Boolean, DateTime, Json)
- Attributes (@id, @default, @unique, @updatedAt)
- Relations (One-to-One, One-to-Many, Many-to-Many)
- Complete schema examples

**Key Concepts:**
- Schema = Defines database structure
- Models = Represent tables
- Types = Scalar types
- Attributes = Field modifiers
- Relations = Connect models

### 04-crud-operations.js
**CRUD Operations**
- **Create**: create(), createMany(), upsert()
- **Read**: findMany(), findUnique(), findFirst()
- **Update**: update(), updateMany()
- **Delete**: delete(), deleteMany()
- Complete examples with error handling

**Key Concepts:**
- Create: create() for single, createMany() for multiple
- Read: findMany() for multiple, findUnique() for single
- Update: update() for single, updateMany() for multiple
- Delete: delete() for single, deleteMany() for multiple

### 05-queries-and-filters.js
**Queries & Filters**
- Where clauses
- Filter operators (equals, not, in, gt, gte, lt, lte)
- String operators (contains, startsWith, endsWith)
- Logical operators (AND, OR, NOT)
- Sorting (orderBy)
- Pagination (skip, take)
- Multiple examples

**Key Concepts:**
- Where: Filter conditions
- Operators: Comparison and logical operators
- Sorting: orderBy
- Pagination: skip and take

### 06-relations.js
**Relations**
- What are relations
- One-to-Many relations
- Many-to-Many relations
- One-to-One relations
- Nested operations (create, connect, update, delete)
- Include related data

**Key Concepts:**
- Relations: Connect models
- One-to-Many: User has many Posts
- Many-to-Many: Posts have many Tags
- One-to-One: User has one Profile
- Include: Fetch related data

## 🎯 Learning Path

1. Start with **01-what-is-prisma.js** to understand Prisma
2. Learn **02-installation-and-setup.js** for setup
3. Study **03-schema-definition.js** for schema design
4. Master **04-crud-operations.js** for basic operations
5. Practice **05-queries-and-filters.js** for querying
6. Understand **06-relations.js** for relationships

## 🔑 Key Takeaways

- **Prisma** = Next-generation ORM
- **Schema** = Defines database structure
- **Type-safe** = Auto-generated types
- **CRUD** = Create, Read, Update, Delete
- **Relations** = Connect models
- **Migrations** = Version control for schema

## 📖 Related Topics

- Migrations (see `/advance/01-migrations.js`)
- Transactions (see `/advance/02-transactions.js`)
- Raw Queries (see `/advance/03-raw-queries.js`)

## 🚀 Next Steps

After mastering the basics, proceed to the **advance** folder for:
- Migrations
- Transactions
- Raw queries
- Performance optimization