/**
 * ============================================
 * DEADLOCKS
 * ============================================
 * 
 * 1. What is Deadlock
 * 2. Deadlock Conditions
 * 3. Deadlock Prevention
 * 4. Deadlock Avoidance
 * 5. Deadlock Detection
 * 6. Deadlock Recovery
 */

// ============================================
// 1. WHAT IS DEADLOCK
// ============================================

/**
 * DEADLOCK:
 * 
 * Two or more processes waiting forever.
 * Each waiting for resource held by other.
 * System cannot proceed.
 */

// ============================================
// 2. DEADLOCK CONDITIONS
// ============================================

/**
 * NECESSARY CONDITIONS (All must be true):
 * 
 * 1. Mutual Exclusion
 *    - Resources cannot be shared
 * 
 * 2. Hold and Wait
 *    - Process holds resource, waits for another
 * 
 * 3. No Preemption
 *    - Resources cannot be taken away
 * 
 * 4. Circular Wait
 *    - Circular chain of waiting processes
 */

// ============================================
// 3. DEADLOCK PREVENTION
// ============================================

/**
 * PREVENTION:
 * 
 * Break one of the four conditions:
 * - Allow resource sharing
 * - Request all resources at once
 * - Allow preemption
 * - Order resources
 */

// ============================================
// SUMMARY
// ============================================

/**
 * DEADLOCKS SUMMARY:
 * 
 * 1. Deadlock: Processes waiting forever
 * 2. Conditions: Mutual exclusion, hold and wait, no preemption, circular wait
 * 3. Prevention: Break one condition
 * 4. Avoidance: Safe state algorithm
 * 5. Detection: Resource allocation graph
 */