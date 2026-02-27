# Redis - Basics

This folder contains fundamental Redis concepts and operations.

## 📚 Files Overview

### 01-what-is-redis.js
**What is Redis?**
- Redis definition (in-memory data store)
- Redis vs other databases (MongoDB, PostgreSQL, Memcached)
- Redis features
- Redis use cases
- When to use Redis
- Data types overview

**Key Concepts:**
- Redis = In-memory data structure store
- Very fast (sub-millisecond latency)
- Key-value store
- Rich data structures

### 02-installation-and-connection.js
**Installation & Connection**
- Installation (npm install redis)
- Redis server setup
- Node.js client connection
- Connection options
- Connection strings
- Environment variables
- Connection events
- Graceful shutdown

**Key Concepts:**
- Install: npm install redis
- Connection: redis.createClient(options)
- Connect: client.connect()
- Events: connect, ready, error, end, reconnecting

### 03-strings-operations.js
**Strings Operations**
- What are strings
- SET and GET operations
- String operations (MGET, MSET, INCR, DECR, APPEND)
- Expiration (TTL, EXPIRE)
- Complete examples (caching, sessions, counters)

**Key Concepts:**
- SET/GET: Basic operations
- MGET/MSET: Multiple operations
- INCR/DECR: Number operations
- TTL: Expiration management

### 04-lists-operations.js
**Lists Operations**
- What are lists
- Push operations (LPUSH, RPUSH)
- Pop operations (LPOP, RPOP, BLPOP)
- Range operations (LRANGE, LINDEX)
- Other operations (LLEN, LSET, LTRIM, LREM)
- Examples (queues, activity feeds)

**Key Concepts:**
- Lists: Ordered collections
- Push/Pop: Add/remove from ends
- Use Cases: Queues, stacks, feeds

### 05-sets-and-hashes.js
**Sets & Hashes**
- Sets operations (SADD, SMEMBERS, SISMEMBER, SREM)
- Set operations (UNION, INTER, DIFF)
- Sorted Sets (ZADD, ZRANGE, ZREVRANGE, ZSCORE, ZRANK)
- Hashes (HSET, HGET, HGETALL, HMSET, HMGET)
- Examples (leaderboards, user profiles)

**Key Concepts:**
- Sets: Unordered unique collection
- Sorted Sets: Sets with scores
- Hashes: Field-value pairs
- Use Cases: Leaderboards, tags, profiles

### 06-keys-and-ttl.js
**Keys & TTL Operations**
- Key operations (EXISTS, DEL, KEYS, SCAN, RENAME, TYPE)
- TTL operations (EXPIRE, EXPIREAT, TTL, PTTL, PERSIST)
- Pattern matching
- Examples (cache management, cleanup)

**Key Concepts:**
- Keys: EXISTS, DEL, KEYS, SCAN
- TTL: EXPIRE, TTL, PERSIST
- Patterns: *, ?, [abc]

## 🎯 Learning Path

1. Start with **01-what-is-redis.js** to understand Redis
2. Learn **02-installation-and-connection.js** for setup
3. Study **03-strings-operations.js** for basic operations
4. Master **04-lists-operations.js** for lists
5. Practice **05-sets-and-hashes.js** for sets and hashes
6. Understand **06-keys-and-ttl.js** for key management

## 🔑 Key Takeaways

- **Redis** = In-memory data structure store
- **Very Fast** = Sub-millisecond latency
- **Data Types** = Strings, Lists, Sets, Hashes, Sorted Sets
- **TTL** = Time to live for keys
- **Use Cases** = Caching, sessions, real-time, pub/sub

## 📖 Related Topics

- Pub/Sub (see `/advance/01-pub-sub.js`)
- Transactions (see `/advance/02-transactions.js`)
- Caching Strategies (see `/advance/04-caching-strategies.js`)

## 🚀 Next Steps

After mastering the basics, proceed to the **advance** folder for:
- Pub/Sub messaging
- Transactions
- Lua scripting
- Caching strategies
- Performance optimization