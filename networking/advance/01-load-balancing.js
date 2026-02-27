/**
 * ============================================
 * LOAD BALANCING
 * ============================================
 * 
 * 1. What is Load Balancing
 * 2. Load Balancing Algorithms
 * 3. Types of Load Balancers
 * 4. Health Checks
 * 5. Session Persistence
 * 6. Multiple Examples
 */

// ============================================
// 1. WHAT IS LOAD BALANCING
// ============================================

/**
 * LOAD BALANCING:
 * 
 * Distribute traffic across multiple servers.
 * Improve performance and availability.
 * 
 * Benefits:
 * - High availability
 * - Scalability
 * - Performance
 * - Fault tolerance
 */

// ============================================
// 2. LOAD BALANCING ALGORITHMS
// ============================================

/**
 * ALGORITHMS:
 * 
 * Round Robin:
 * - Distribute requests sequentially
 * - Simple, equal distribution
 * 
 * Least Connections:
 * - Route to server with fewest connections
 * - Better for long connections
 * 
 * IP Hash:
 * - Hash client IP
 * - Same client to same server
 * 
 * Weighted Round Robin:
 * - Round robin with weights
 * - More powerful servers get more traffic
 */

// ============================================
// 3. TYPES OF LOAD BALANCERS
// ============================================

/**
 * TYPES:
 * 
 * Layer 4 (Transport):
 * - Routes based on IP and port
 * - Fast, simple
 * 
 * Layer 7 (Application):
 * - Routes based on content
 * - More intelligent
 * - SSL termination
 */

// ============================================
// SUMMARY
// ============================================

/**
 * LOAD BALANCING SUMMARY:
 * 
 * 1. Load Balancing: Distribute traffic
 * 2. Algorithms: Round Robin, Least Connections, IP Hash
 * 3. Types: Layer 4, Layer 7
 * 4. Health Checks: Monitor server health
 * 5. Benefits: Availability, scalability, performance
 */