/**
 * ============================================
 * CACHING STRATEGIES
 * ============================================
 * 
 * 1. What is Caching
 * 2. Cache-Aside Pattern
 * 3. Write-Through Pattern
 * 4. Write-Behind Pattern
 * 5. Cache Invalidation
 * 6. Multiple Examples
 */

// ============================================
// 1. WHAT IS CACHING
// ============================================

/**
 * CACHING:
 * 
 * Store frequently accessed data.
 * Faster access than original source.
 * Reduce load on backend.
 * 
 * Benefits:
 * - Faster response
 * - Reduced load
 * - Better scalability
 */

// ============================================
// 2. CACHE-ASIDE PATTERN
// ============================================

/**
 * CACHE-ASIDE:
 * 
 * Application manages cache.
 * Read: Check cache, if miss, read from DB and update cache.
 * Write: Write to DB, invalidate cache.
 */

// ============================================
// 3. WRITE-THROUGH PATTERN
// ============================================

/**
 * WRITE-THROUGH:
 * 
 * Write to cache and DB simultaneously.
 * Cache and DB always in sync.
 */

// ============================================
// SUMMARY
// ============================================

/**
 * CACHING STRATEGIES SUMMARY:
 * 
 * 1. Caching: Store frequently accessed data
 * 2. Cache-Aside: App manages cache
 * 3. Write-Through: Write to cache and DB
 * 4. Write-Behind: Write to cache, async DB write
 * 5. Invalidation: TTL, manual, pattern-based
 */