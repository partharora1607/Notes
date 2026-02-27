/**
 * ============================================
 * MONGODB AGGREGATION PIPELINE
 * ============================================
 * 
 * 1. What is Aggregation
 * 2. Aggregation Pipeline Stages
 * 3. Aggregation Operators
 * 4. Multiple Examples
 * 5. Advanced Aggregation
 */

const mongoose = require('mongoose');

// Sample Schemas
const orderSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  items: [{
    productId: mongoose.Schema.Types.ObjectId,
    name: String,
    quantity: Number,
    price: Number
  }],
  total: Number,
  status: String,
  createdAt: Date
});

const Order = mongoose.model('Order', orderSchema);

// ============================================
// 1. WHAT IS AGGREGATION
// ============================================

/**
 * AGGREGATION:
 * 
 * Aggregation pipeline processes documents and
 * returns computed results.
 * 
 * Similar to SQL GROUP BY, JOIN, etc.
 * 
 * Pipeline: Documents pass through stages
 * Each stage transforms the documents
 */

/**
 * AGGREGATION PIPELINE:
 * 
 * Collection
 *   ↓
 * Stage 1 ($match)
 *   ↓
 * Stage 2 ($group)
 *   ↓
 * Stage 3 ($sort)
 *   ↓
 * Result
 */

// ============================================
// 2. PIPELINE STAGES
// ============================================

/**
 * COMMON STAGES:
 * 
 * - $match - Filter documents
 * - $group - Group documents
 * - $project - Reshape documents
 * - $sort - Sort documents
 * - $limit - Limit documents
 * - $skip - Skip documents
 * - $unwind - Deconstruct array
 * - $lookup - Join collections
 * - $addFields - Add fields
 * - $count - Count documents
 */

// ============================================
// 3. BASIC AGGREGATION EXAMPLES
// ============================================

/**
 * EXAMPLE 1: Simple Grouping
 */

// Group by Status and Count
const groupByStatus = async () => {
  const result = await Order.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        totalAmount: { $sum: '$total' }
      }
    }
  ]);
  
  return result;
  // Result: [{ _id: 'pending', count: 5, totalAmount: 1000 }, ...]
};

/**
 * EXAMPLE 2: Match and Group
 */

// Filter and Group
const matchAndGroup = async () => {
  const result = await Order.aggregate([
    {
      $match: {
        status: 'completed',
        total: { $gt: 100 }
      }
    },
    {
      $group: {
        _id: '$userId',
        totalOrders: { $sum: 1 },
        totalSpent: { $sum: '$total' },
        avgOrderValue: { $avg: '$total' }
      }
    }
  ]);
  
  return result;
};

/**
 * EXAMPLE 3: Project Fields
 */

// Select and Reshape Fields
const projectFields = async () => {
  const result = await Order.aggregate([
    {
      $project: {
        userId: 1,
        total: 1,
        status: 1,
        year: { $year: '$createdAt' },
        month: { $month: '$createdAt' }
      }
    }
  ]);
  
  return result;
};

// ============================================
// 4. UNWIND STAGE
// ============================================

/**
 * UNWIND:
 * 
 * Deconstructs array field to output one
 * document per array element.
 */

// Unwind Items Array
const unwindItems = async () => {
  const result = await Order.aggregate([
    {
      $unwind: '$items'
    },
    {
      $group: {
        _id: '$items.productId',
        productName: { $first: '$items.name' },
        totalQuantity: { $sum: '$items.quantity' },
        totalRevenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } }
      }
    }
  ]);
  
  return result;
};

// ============================================
// 5. LOOKUP STAGE (JOIN)
// ============================================

/**
 * LOOKUP:
 * 
 * Performs left outer join with another collection.
 */

// Join with Users Collection
const lookupUsers = async () => {
  const result = await Order.aggregate([
    {
      $lookup: {
        from: 'users',           // Collection to join
        localField: 'userId',    // Field from orders
        foreignField: '_id',      // Field from users
        as: 'user'               // Output array field
      }
    },
    {
      $unwind: '$user'           // Convert array to object
    },
    {
      $project: {
        orderId: '$_id',
        userName: '$user.name',
        userEmail: '$user.email',
        total: 1,
        status: 1
      }
    }
  ]);
  
  return result;
};

// ============================================
// 6. AGGREGATION OPERATORS
// ============================================

/**
 * ACCUMULATOR OPERATORS:
 * 
 * - $sum - Sum values
 * - $avg - Average values
 * - $min - Minimum value
 * - $max - Maximum value
 * - $first - First value
 * - $last - Last value
 * - $push - Add to array
 * - $addToSet - Add unique to array
 * - $count - Count documents
 */

// Multiple Accumulators
const multipleAccumulators = async () => {
  const result = await Order.aggregate([
    {
      $group: {
        _id: '$userId',
        totalOrders: { $sum: 1 },
        totalSpent: { $sum: '$total' },
        avgOrderValue: { $avg: '$total' },
        minOrder: { $min: '$total' },
        maxOrder: { $max: '$total' },
        firstOrder: { $first: '$createdAt' },
        lastOrder: { $last: '$createdAt' },
        orderIds: { $push: '$_id' },
        uniqueStatuses: { $addToSet: '$status' }
      }
    }
  ]);
  
  return result;
};

// ============================================
// 7. ARITHMETIC OPERATORS
// ============================================

/**
 * ARITHMETIC OPERATORS:
 * 
 * - $add - Add numbers
 * - $subtract - Subtract numbers
 * - $multiply - Multiply numbers
 * - $divide - Divide numbers
 * - $mod - Modulo
 */

// Calculate with Arithmetic
const calculateRevenue = async () => {
  const result = await Order.aggregate([
    {
      $unwind: '$items'
    },
    {
      $project: {
        itemRevenue: {
          $multiply: ['$items.quantity', '$items.price']
        },
        itemProfit: {
          $subtract: [
            { $multiply: ['$items.quantity', '$items.price'] },
            { $multiply: ['$items.quantity', '$items.cost'] }
          ]
        }
      }
    }
  ]);
  
  return result;
};

// ============================================
// 8. DATE OPERATORS
// ============================================

/**
 * DATE OPERATORS:
 * 
 * - $year - Extract year
 * - $month - Extract month
 * - $dayOfMonth - Extract day
 * - $dayOfWeek - Extract day of week
 * - $hour - Extract hour
 */

// Group by Date
const groupByDate = async () => {
  const result = await Order.aggregate([
    {
      $group: {
        _id: {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' },
          day: { $dayOfMonth: '$createdAt' }
        },
        totalOrders: { $sum: 1 },
        totalRevenue: { $sum: '$total' }
      }
    },
    {
      $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 }
    }
  ]);
  
  return result;
};

// ============================================
// 9. STRING OPERATORS
// ============================================

/**
 * STRING OPERATORS:
 * 
 * - $concat - Concatenate strings
 * - $substr - Substring
 * - $toLower - Lowercase
 * - $toUpper - Uppercase
 * - $trim - Trim whitespace
 */

// String Operations
const stringOperations = async () => {
  const result = await Order.aggregate([
    {
      $project: {
        fullName: {
          $concat: ['$firstName', ' ', '$lastName']
        },
        emailLower: { $toLower: '$email' },
        statusUpper: { $toUpper: '$status' }
      }
    }
  ]);
  
  return result;
};

// ============================================
// 10. CONDITIONAL OPERATORS
// ============================================

/**
 * CONDITIONAL OPERATORS:
 * 
 * - $cond - Conditional expression
 * - $ifNull - If null, use default
 * - $switch - Switch statement
 */

// Conditional Logic
const conditionalLogic = async () => {
  const result = await Order.aggregate([
    {
      $project: {
        orderId: '$_id',
        total: 1,
        status: 1,
        category: {
          $cond: {
            if: { $gte: ['$total', 1000] },
            then: 'High Value',
            else: {
              $cond: {
                if: { $gte: ['$total', 500] },
                then: 'Medium Value',
                else: 'Low Value'
              }
            }
          }
        },
        discount: {
          $cond: {
            if: { $gte: ['$total', 1000] },
            then: { $multiply: ['$total', 0.1] },
            else: 0
          }
        }
      }
    }
  ]);
  
  return result;
};

// ============================================
// 11. ADVANCED AGGREGATION EXAMPLES
// ============================================

/**
 * EXAMPLE: Sales Report
 */

const salesReport = async (startDate, endDate) => {
  const result = await Order.aggregate([
    // Match orders in date range
    {
      $match: {
        createdAt: {
          $gte: new Date(startDate),
          $lte: new Date(endDate)
        },
        status: 'completed'
      }
    },
    // Unwind items
    {
      $unwind: '$items'
    },
    // Group by product
    {
      $group: {
        _id: '$items.productId',
        productName: { $first: '$items.name' },
        totalQuantity: { $sum: '$items.quantity' },
        totalRevenue: {
          $sum: {
            $multiply: ['$items.quantity', '$items.price']
          }
        },
        avgPrice: { $avg: '$items.price' }
      }
    },
    // Calculate profit margin
    {
      $project: {
        productName: 1,
        totalQuantity: 1,
        totalRevenue: 1,
        avgPrice: 1,
        profitMargin: {
          $multiply: [
            {
              $divide: [
                { $subtract: ['$totalRevenue', '$totalCost'] },
                '$totalRevenue'
              ]
            },
            100
          ]
        }
      }
    },
    // Sort by revenue
    {
      $sort: { totalRevenue: -1 }
    },
    // Limit top 10
    {
      $limit: 10
    }
  ]);
  
  return result;
};

/**
 * EXAMPLE: User Analytics
 */

const userAnalytics = async () => {
  const result = await Order.aggregate([
    // Group by user
    {
      $group: {
        _id: '$userId',
        totalOrders: { $sum: 1 },
        totalSpent: { $sum: '$total' },
        avgOrderValue: { $avg: '$total' },
        firstOrder: { $min: '$createdAt' },
        lastOrder: { $max: '$createdAt' },
        orderStatuses: { $push: '$status' }
      }
    },
    // Join with users
    {
      $lookup: {
        from: 'users',
        localField: '_id',
        foreignField: '_id',
        as: 'user'
      }
    },
    {
      $unwind: '$user'
    },
    // Calculate customer lifetime value
    {
      $addFields: {
        customerLifetimeValue: '$totalSpent',
        daysSinceFirstOrder: {
          $divide: [
            { $subtract: [new Date(), '$firstOrder'] },
            1000 * 60 * 60 * 24
          ]
        }
      }
    },
    // Categorize users
    {
      $project: {
        userId: '$_id',
        userName: '$user.name',
        totalOrders: 1,
        totalSpent: 1,
        avgOrderValue: 1,
        customerSegment: {
          $cond: {
            if: { $gte: ['$totalSpent', 10000] },
            then: 'VIP',
            else: {
              $cond: {
                if: { $gte: ['$totalSpent', 5000] },
                then: 'Premium',
                else: 'Regular'
              }
            }
          }
        }
      }
    },
    // Sort by total spent
    {
      $sort: { totalSpent: -1 }
    }
  ]);
  
  return result;
};

// ============================================
// 12. FACET STAGE
// ============================================

/**
 * FACET:
 * 
 * Processes multiple aggregation pipelines
 * in parallel on the same set of input documents.
 */

const facetExample = async () => {
  const result = await Order.aggregate([
    {
      $facet: {
        // Pipeline 1: Total revenue
        totalRevenue: [
          {
            $group: {
              _id: null,
              total: { $sum: '$total' }
            }
          }
        ],
        // Pipeline 2: Orders by status
        ordersByStatus: [
          {
            $group: {
              _id: '$status',
              count: { $sum: 1 }
            }
          }
        ],
        // Pipeline 3: Top customers
        topCustomers: [
          {
            $group: {
              _id: '$userId',
              totalSpent: { $sum: '$total' }
            }
          },
          { $sort: { totalSpent: -1 } },
          { $limit: 10 }
        ]
      }
    }
  ]);
  
  return result;
};

// ============================================
// SUMMARY
// ============================================

/**
 * AGGREGATION PIPELINE SUMMARY:
 * 
 * Stages:
 * - $match - Filter
 * - $group - Group
 * - $project - Reshape
 * - $sort - Sort
 * - $limit/$skip - Pagination
 * - $unwind - Deconstruct array
 * - $lookup - Join
 * - $facet - Multiple pipelines
 * 
 * Operators:
 * - Accumulators: $sum, $avg, $min, $max
 * - Arithmetic: $add, $subtract, $multiply
 * - Date: $year, $month, $dayOfMonth
 * - String: $concat, $toLower, $toUpper
 * - Conditional: $cond, $ifNull
 */