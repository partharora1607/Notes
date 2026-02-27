# Prisma - Complete Guide

Comprehensive Prisma guide from basics to advanced topics.

## 📁 Folder Structure

```
prisma/
├── basics/
│   ├── 01-what-is-prisma.js
│   ├── 02-installation-and-setup.js
│   ├── 03-schema-definition.js
│   ├── 04-crud-operations.js
│   ├── 05-queries-and-filters.js
│   ├── 06-relations.js
│   └── README.md
├── advance/
│   ├── 01-migrations.js
│   ├── 02-transactions.js
│   ├── 03-raw-queries.js
│   ├── 04-performance-and-best-practices.js
│   └── README.md
└── README.md (this file)
```

## 🎯 Quick Start

### Installation
```bash
npm install prisma @prisma/client
npx prisma init
```

### Schema
```prisma
model User {
  id    Int    @id @default(autoincrement())
  name  String
  email String @unique
}
```

### Usage
```javascript
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const users = await prisma.user.findMany();
```

## 📚 Basics Topics

1. **What is Prisma** - ORM, vs other ORMs, features
2. **Installation & Setup** - Setup, schema, generate client
3. **Schema Definition** - Models, types, attributes, relations
4. **CRUD Operations** - Create, Read, Update, Delete
5. **Queries & Filters** - Where, operators, sorting, pagination
6. **Relations** - One-to-One, One-to-Many, Many-to-Many

## 📚 Advanced Topics

1. **Migrations** - Schema version control, migrations
2. **Transactions** - ACID properties, interactive transactions
3. **Raw Queries** - Execute SQL directly
4. **Performance** - Optimization, best practices

## 🔑 Key Concepts

### Prisma Structure
- **Schema** → **Client** → **Queries**
- Schema defines structure
- Client is type-safe
- Queries are type-safe

### CRUD Operations
- **Create**: `create()`, `createMany()`, `upsert()`
- **Read**: `findMany()`, `findUnique()`, `findFirst()`
- **Update**: `update()`, `updateMany()`
- **Delete**: `delete()`, `deleteMany()`

### Queries
- **Where**: Filter conditions
- **Operators**: equals, not, in, gt, gte, contains
- **Sorting**: orderBy
- **Pagination**: skip, take

### Relations
- **One-to-Many**: User has many Posts
- **Many-to-Many**: Posts have many Tags
- **One-to-One**: User has one Profile

## 🚀 Best Practices

1. **Schema Design**: Use appropriate types and relations
2. **Type Safety**: Leverage auto-generated types
3. **Migrations**: Version control schema changes
4. **Performance**: Use select(), indexes, pooling
5. **Transactions**: Use for critical operations
6. **Error Handling**: Always handle errors

## 📖 Related Topics

- PostgreSQL (see `/postgresql` folder)
- MongoDB (see `/mongodb` folder)
- Mongoose (see `/mongoose` folder)

## 💡 Learning Path

1. **Basics**: Start with Prisma fundamentals
2. **Schema**: Learn schema definition
3. **CRUD**: Master create, read, update, delete
4. **Queries**: Learn filtering and sorting
5. **Relations**: Understand relationships
6. **Advanced**: Migrations, transactions, performance