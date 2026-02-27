# Redis - Complete Guide

Comprehensive Redis guide from basics to advanced topics.

## 📁 Folder Structure

```
redis/
├── basics/
│   ├── 01-what-is-redis.js
│   ├── 02-installation-and-connection.js
│   ├── 03-strings-operations.js
│   ├── 04-lists-operations.js
│   ├── 05-sets-and-hashes.js
│   ├── 06-keys-and-ttl.js
│   └── README.md
├── advance/
│   ├── 01-pub-sub.js
│   ├── 02-transactions.js
│   ├── 03-lua-scripting.js
│   ├── 04-caching-strategies.js
│   ├── 05-performance-and-best-practices.js
│   └── README.md
└── README.md (this file)
```

## 🎯 Quick Start

### Installation
```bash
npm install redis
```

### Connection
```javascript
const redis = require('redis');
const client = redis.createClient();
await client.connect();
```

### Basic Usage
```javascript
await client.set('key', 'value');
const value = await client.get('key');
```

## 📚 Basics Topics

1. **What is Redis** - In-memory store, features, use cases
2. **Installation & Connection** - Setup, connection, events
3. **Strings Operations** - SET, GET, INCR, DECR, TTL
4. **Lists Operations** - LPUSH, RPUSH, LPOP, RPOP, LRANGE
5. **Sets & Hashes** - Sets, Sorted Sets, Hashes
6. **Keys & TTL** - Key management, expiration

## 📚 Advanced Topics

1. **Pub/Sub** - Publish-subscribe messaging
2. **Transactions** - MULTI/EXEC, WATCH
3. **Lua Scripting** - Server-side scripts
4. **Caching Strategies** - Cache patterns, invalidation
5. **Performance** - Optimization, pipelining, pooling

## 🔑 Key Concepts

### Redis Structure
- **Key-Value** store
- **In-Memory** = Very fast
- **Data Structures** = Strings, Lists, Sets, Hashes, Sorted Sets

### Basic Operations
- **SET/GET**: Store and retrieve
- **INCR/DECR**: Number operations
- **TTL**: Expiration management

### Data Structures
- **Strings**: Simple key-value
- **Lists**: Ordered collections
- **Sets**: Unordered unique collections
- **Hashes**: Field-value pairs
- **Sorted Sets**: Sets with scores

### Advanced Features
- **Pub/Sub**: Real-time messaging
- **Transactions**: Atomic operations
- **Lua Scripting**: Server-side logic

## 🚀 Best Practices

1. **Data Structures**: Choose appropriate types
2. **TTL**: Set expiration for cache keys
3. **Pipelining**: Use for batch operations
4. **Connection Pooling**: Reuse connections
5. **Monitoring**: Monitor memory and performance
6. **Error Handling**: Always handle errors

## 📖 Related Topics

- Caching (see `/redis/advance/04-caching-strategies.js`)
- Performance (see `/redis/advance/05-performance-and-best-practices.js`)

## 💡 Learning Path

1. **Basics**: Start with Redis fundamentals
2. **Data Types**: Learn Strings, Lists, Sets, Hashes
3. **Operations**: Master basic operations
4. **Advanced**: Pub/Sub, transactions, Lua
5. **Production**: Caching strategies, performance