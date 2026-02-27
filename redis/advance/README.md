# Redis - Advanced

This folder contains advanced Redis topics for production systems.

## 📚 Files Overview

### 01-pub-sub.js
**Pub/Sub (Publish-Subscribe)**
- What is Pub/Sub
- Publishing messages
- Subscribing to channels
- Pattern subscriptions
- Examples (notifications, chat systems)

**Key Concepts:**
- Pub/Sub = Publish-subscribe messaging
- Publisher: Send messages to channels
- Subscriber: Receive messages from channels
- Use Cases: Real-time notifications, chat, events

### 02-transactions.js
**Transactions**
- What are transactions
- MULTI/EXEC
- WATCH (optimistic locking)
- DISCARD
- Examples (money transfer)

**Key Concepts:**
- Transactions = Atomic operations
- MULTI/EXEC: Execute commands together
- WATCH: Optimistic locking
- Use for: Multiple operations that must succeed together

### 03-lua-scripting.js
**Lua Scripting**
- What is Lua scripting
- EVAL (execute script)
- EVALSHA (execute by SHA)
- Script examples (atomic operations, rate limiting)

**Key Concepts:**
- Lua Scripts = Server-side logic
- EVAL: Execute script directly
- EVALSHA: Execute by SHA1 hash
- Benefits: Atomic, reduce round trips

### 04-caching-strategies.js
**Caching Strategies**
- Cache-Aside pattern
- Write-Through pattern
- Write-Behind pattern
- Cache invalidation (TTL, manual, pattern-based)
- Examples (database caching, API caching)

**Key Concepts:**
- Cache-Aside: App manages cache
- Write-Through: Write to cache and DB
- Write-Behind: Write to cache, async DB
- Invalidation: TTL, manual, pattern-based

### 05-performance-and-best-practices.js
**Performance & Best Practices**
- Performance optimization
- Connection pooling
- Pipelining
- Best practices
- Common patterns

**Key Concepts:**
- Pipelining: Reduce network round trips
- Pooling: Reuse connections
- Best Practices: Appropriate data structures, TTL, monitoring

## 🎯 Learning Path

1. Start with **01-pub-sub.js** for messaging
2. Master **02-transactions.js** for atomic operations
3. Study **03-lua-scripting.js** for server-side logic
4. Learn **04-caching-strategies.js** for caching
5. Understand **05-performance-and-best-practices.js** for optimization

## 🔑 Key Takeaways

- **Pub/Sub** = Real-time messaging
- **Transactions** = Atomic operations
- **Lua Scripting** = Server-side logic
- **Caching** = Improve performance
- **Performance** = Pipelining, pooling, optimization

## 📖 Related Topics

- Redis Basics (see `/basics` folder)
- Performance Optimization
- Caching Patterns

## 🚀 Production Considerations

- **Performance**: Use pipelining, pooling
- **Caching**: Choose appropriate strategy
- **Monitoring**: Monitor memory and performance
- **Best Practices**: Set TTL, use appropriate data structures