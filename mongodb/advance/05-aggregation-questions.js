/**
 * ============================================
 * MONGODB AGGREGATION QUESTIONS
 * ============================================
 * 
 * Common aggregation questions and solutions
 * with detailed explanations
 */

const mongoose = require('mongoose');

// Sample Schemas
const orderSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  items: [{
    productId: mongoose.Schema.Types.ObjectId,
    name: String,
    quantity: Number,
    price: Number,
    category: String
  }],
  total: Number,
  status: String,
  createdAt: Date,
  shippingAddress: {
    city: String,
    state: String,
    country: String
  }
});

const Order = mongoose.model('Order', orderSchema);

// ============================================
// QUESTION 1: Total Sales by Product
// ============================================

/**
 * QUESTION:
 * Find total sales (revenue) for each product
 * 
 * Expected Output:
 * [
 *   { productId: ..., productName: "...", totalRevenue: 1000, totalQuantity: 50 },
 *   ...
 * ]
 */

const totalSalesByProduct = async () => {
  const result = await Order.aggregate([
    // Unwind items array
    {
      $unwind: '$items'
    },
    // Group by product
    {
      $group: {
        _id: '$items.productId',
        productName: { $first: '$items.name' },
        totalRevenue: {
          $sum: {
            $multiply: ['$items.quantity', '$items.price']
          }
        },
        totalQuantity: { $sum: '$items.quantity' },
        orderCount: { $sum: 1 }
      }
    },
    // Sort by revenue descending
    {
      $sort: { totalRevenue: -1 }
    },
    // Reshape output
    {
      $project: {
        _id: 0,
        productId: '$_id',
        productName: 1,
        totalRevenue: 1,
        totalQuantity: 1,
        orderCount: 1,
        avgOrderValue: {
          $divide: ['$totalRevenue', '$orderCount']
        }
      }
    }
  ]);
  
  return result;
};

// ============================================
// QUESTION 2: Sales by Month
// ============================================

/**
 * QUESTION:
 * Get monthly sales report with total revenue and order count
 * 
 * Expected Output:
 * [
 *   { year: 2024, month: 1, totalRevenue: 50000, orderCount: 100 },
 *   ...
 * ]
 */

const salesByMonth = async () => {
  const result = await Order.aggregate([
    // Match completed orders
    {
      $match: {
        status: 'completed'
      }
    },
    // Group by year and month
    {
      $group: {
        _id: {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' }
        },
        totalRevenue: { $sum: '$total' },
        orderCount: { $sum: 1 },
        avgOrderValue: { $avg: '$total' }
      }
    },
    // Sort by year and month
    {
      $sort: { '_id.year': 1, '_id.month': 1 }
    },
    // Reshape output
    {
      $project: {
        _id: 0,
        year: '$_id.year',
        month: '$_id.month',
        totalRevenue: 1,
        orderCount: 1,
        avgOrderValue: { $round: ['$avgOrderValue', 2] }
      }
    }
  ]);
  
  return result;
};

// ============================================
// QUESTION 3: Top Customers
// ============================================

/**
 * QUESTION:
 * Find top 10 customers by total spending
 * 
 * Expected Output:
 * [
 *   { userId: ..., totalSpent: 10000, orderCount: 25, avgOrderValue: 400 },
 *   ...
 * ]
 */

const topCustomers = async () => {
  const result = await Order.aggregate([
    // Match completed orders
    {
      $match: {
        status: 'completed'
      }
    },
    // Group by user
    {
      $group: {
        _id: '$userId',
        totalSpent: { $sum: '$total' },
        orderCount: { $sum: 1 },
        firstOrder: { $min: '$createdAt' },
        lastOrder: { $max: '$createdAt' }
      }
    },
    // Calculate average
    {
      $addFields: {
        avgOrderValue: {
          $divide: ['$totalSpent', '$orderCount']
        }
      }
    },
    // Sort by total spent
    {
      $sort: { totalSpent: -1 }
    },
    // Limit top 10
    {
      $limit: 10
    },
    // Reshape
    {
      $project: {
        _id: 0,
        userId: '$_id',
        totalSpent: 1,
        orderCount: 1,
        avgOrderValue: { $round: ['$avgOrderValue', 2] },
        firstOrder: 1,
        lastOrder: 1
      }
    }
  ]);
  
  return result;
};

// ============================================
// QUESTION 4: Sales by Category
// ============================================

/**
 * QUESTION:
 * Get sales breakdown by product category
 * 
 * Expected Output:
 * [
 *   { category: "Electronics", totalRevenue: 50000, productCount: 10 },
 *   ...
 * ]
 */

const salesByCategory = async () => {
  const result = await Order.aggregate([
    // Unwind items
    {
      $unwind: '$items'
    },
    // Group by category
    {
      $group: {
        _id: '$items.category',
        totalRevenue: {
          $sum: {
            $multiply: ['$items.quantity', '$items.price']
          }
        },
        totalQuantity: { $sum: '$items.quantity' },
        uniqueProducts: { $addToSet: '$items.productId' }
      }
    },
    // Calculate product count
    {
      $addFields: {
        productCount: { $size: '$uniqueProducts' }
      }
    },
    // Sort by revenue
    {
      $sort: { totalRevenue: -1 }
    },
    // Reshape
    {
      $project: {
        _id: 0,
        category: '$_id',
        totalRevenue: 1,
        totalQuantity: 1,
        productCount: 1,
        avgProductValue: {
          $divide: ['$totalRevenue', '$totalQuantity']
        }
      }
    }
  ]);
  
  return result;
};

// ============================================
// QUESTION 5: Daily Active Users
// ============================================

/**
 * QUESTION:
 * Find number of unique users who placed orders each day
 * 
 * Expected Output:
 * [
 *   { date: "2024-01-01", uniqueUsers: 150, totalOrders: 200 },
 *   ...
 * ]
 */

const dailyActiveUsers = async () => {
  const result = await Order.aggregate([
    // Group by date
    {
      $group: {
        _id: {
          $dateToString: {
            format: '%Y-%m-%d',
            date: '$createdAt'
          }
        },
        uniqueUsers: { $addToSet: '$userId' },
        totalOrders: { $sum: 1 },
        totalRevenue: { $sum: '$total' }
      }
    },
    // Calculate unique user count
    {
      $addFields: {
        uniqueUserCount: { $size: '$uniqueUsers' }
      }
    },
    // Sort by date
    {
      $sort: { _id: 1 }
    },
    // Reshape
    {
      $project: {
        _id: 0,
        date: '$_id',
        uniqueUsers: '$uniqueUserCount',
        totalOrders: 1,
        totalRevenue: 1
      }
    }
  ]);
  
  return result;
};

// ============================================
// QUESTION 6: Average Order Value by City
// ============================================

/**
 * QUESTION:
 * Calculate average order value grouped by shipping city
 * 
 * Expected Output:
 * [
 *   { city: "New York", avgOrderValue: 150, totalOrders: 500 },
 *   ...
 * ]
 */

const avgOrderValueByCity = async () => {
  const result = await Order.aggregate([
    // Match completed orders
    {
      $match: {
        status: 'completed',
        'shippingAddress.city': { $exists: true }
      }
    },
    // Group by city
    {
      $group: {
        _id: '$shippingAddress.city',
        avgOrderValue: { $avg: '$total' },
        totalOrders: { $sum: 1 },
        totalRevenue: { $sum: '$total' },
        minOrder: { $min: '$total' },
        maxOrder: { $max: '$total' }
      }
    },
    // Sort by average order value
    {
      $sort: { avgOrderValue: -1 }
    },
    // Reshape
    {
      $project: {
        _id: 0,
        city: '$_id',
        avgOrderValue: { $round: ['$avgOrderValue', 2] },
        totalOrders: 1,
        totalRevenue: 1,
        minOrder: 1,
        maxOrder: 1
      }
    }
  ]);
  
  return result;
};

// ============================================
// QUESTION 7: Products Never Ordered
// ============================================

/**
 * QUESTION:
 * Find products that have never been ordered
 * 
 * Expected Output:
 * [
 *   { productId: ..., productName: "..." },
 *   ...
 * ]
 */

const productsNeverOrdered = async () => {
  const result = await Product.aggregate([
    // Lookup orders
    {
      $lookup: {
        from: 'orders',
        let: { productId: '$_id' },
        pipeline: [
          {
            $match: {
              $expr: {
                $in: ['$$productId', '$items.productId']
              }
            }
          }
        ],
        as: 'orders'
      }
    },
    // Match products with no orders
    {
      $match: {
        orders: { $size: 0 }
      }
    },
    // Project fields
    {
      $project: {
        _id: 0,
        productId: '$_id',
        productName: '$name',
        category: 1,
        price: 1
      }
    }
  ]);
  
  return result;
};

// ============================================
// QUESTION 8: Customer Lifetime Value
// ============================================

/**
 * QUESTION:
 * Calculate customer lifetime value with segmentation
 * 
 * Expected Output:
 * [
 *   { userId: ..., totalSpent: 10000, segment: "VIP", orderCount: 50 },
 *   ...
 * ]
 */

const customerLifetimeValue = async () => {
  const result = await Order.aggregate([
    // Match completed orders
    {
      $match: {
        status: 'completed'
      }
    },
    // Group by user
    {
      $group: {
        _id: '$userId',
        totalSpent: { $sum: '$total' },
        orderCount: { $sum: 1 },
        firstOrder: { $min: '$createdAt' },
        lastOrder: { $max: '$createdAt' },
        avgOrderValue: { $avg: '$total' }
      }
    },
    // Calculate customer segment
    {
      $addFields: {
        segment: {
          $cond: {
            if: { $gte: ['$totalSpent', 10000] },
            then: 'VIP',
            else: {
              $cond: {
                if: { $gte: ['$totalSpent', 5000] },
                then: 'Premium',
                else: {
                  $cond: {
                    if: { $gte: ['$totalSpent', 1000] },
                    then: 'Regular',
                    else: 'New'
                  }
                }
              }
            }
          }
        },
        customerLifetimeDays: {
          $divide: [
            { $subtract: ['$lastOrder', '$firstOrder'] },
            1000 * 60 * 60 * 24
          ]
        }
      }
    },
    // Sort by total spent
    {
      $sort: { totalSpent: -1 }
    },
    // Reshape
    {
      $project: {
        _id: 0,
        userId: '$_id',
        totalSpent: 1,
        orderCount: 1,
        avgOrderValue: { $round: ['$avgOrderValue', 2] },
        segment: 1,
        customerLifetimeDays: { $round: ['$customerLifetimeDays', 0] }
      }
    }
  ]);
  
  return result;
};

// ============================================
// QUESTION 9: Monthly Growth Rate
// ============================================

/**
 * QUESTION:
 * Calculate month-over-month growth rate
 * 
 * Expected Output:
 * [
 *   { month: "2024-01", revenue: 50000, growthRate: null },
 *   { month: "2024-02", revenue: 60000, growthRate: 20 },
 *   ...
 * ]
 */

const monthlyGrowthRate = async () => {
  const result = await Order.aggregate([
    // Match completed orders
    {
      $match: {
        status: 'completed'
      }
    },
    // Group by month
    {
      $group: {
        _id: {
          $dateToString: {
            format: '%Y-%m',
            date: '$createdAt'
          }
        },
        revenue: { $sum: '$total' }
      }
    },
    // Sort by month
    {
      $sort: { _id: 1 }
    },
    // Calculate growth rate
    {
      $addFields: {
        previousRevenue: {
          $arrayElemAt: [
            {
              $slice: [
                {
                  $map: {
                    input: '$$ROOT',
                    as: 'prev',
                    in: '$$prev.revenue'
                  }
                },
                -1
              ]
            },
            -1
          ]
        }
      }
    },
    {
      $addFields: {
        growthRate: {
          $cond: {
            if: { $eq: ['$previousRevenue', null] },
            then: null,
            else: {
              $multiply: [
                {
                  $divide: [
                    { $subtract: ['$revenue', '$previousRevenue'] },
                    '$previousRevenue'
                  ]
                },
                100
              ]
            }
          }
        }
      }
    },
    // Reshape
    {
      $project: {
        _id: 0,
        month: '$_id',
        revenue: 1,
        growthRate: { $round: ['$growthRate', 2] }
      }
    }
  ]);
  
  return result;
};

// ============================================
// QUESTION 10: Complex Sales Report
// ============================================

/**
 * QUESTION:
 * Comprehensive sales report with multiple metrics
 * 
 * Expected Output:
 * {
 *   totalRevenue: 1000000,
 *   totalOrders: 5000,
 *   avgOrderValue: 200,
 *   topProducts: [...],
 *   topCategories: [...],
 *   topCustomers: [...]
 * }
 */

const comprehensiveSalesReport = async () => {
  const result = await Order.aggregate([
    {
      $facet: {
        // Overall stats
        overallStats: [
          {
            $match: { status: 'completed' }
          },
          {
            $group: {
              _id: null,
              totalRevenue: { $sum: '$total' },
              totalOrders: { $sum: 1 },
              avgOrderValue: { $avg: '$total' }
            }
          }
        ],
        // Top products
        topProducts: [
          { $unwind: '$items' },
          {
            $group: {
              _id: '$items.productId',
              productName: { $first: '$items.name' },
              totalRevenue: {
                $sum: {
                  $multiply: ['$items.quantity', '$items.price']
                }
              }
            }
          },
          { $sort: { totalRevenue: -1 } },
          { $limit: 10 }
        ],
        // Top categories
        topCategories: [
          { $unwind: '$items' },
          {
            $group: {
              _id: '$items.category',
              totalRevenue: {
                $sum: {
                  $multiply: ['$items.quantity', '$items.price']
                }
              }
            }
          },
          { $sort: { totalRevenue: -1 } },
          { $limit: 5 }
        ],
        // Top customers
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
  
  return result[0];
};

// ============================================
// SUMMARY
// ============================================

/**
 * AGGREGATION QUESTIONS SUMMARY:
 * 
 * Common Patterns:
 * 1. $unwind for arrays
 * 2. $group for aggregation
 * 3. $match for filtering
 * 4. $sort for ordering
 * 5. $project for reshaping
 * 6. $lookup for joins
 * 7. $facet for multiple pipelines
 * 
 * Key Operators:
 * - Accumulators: $sum, $avg, $min, $max
 * - Arithmetic: $multiply, $divide, $subtract
 * - Date: $year, $month, $dateToString
 * - Conditional: $cond, $ifNull
 * - Array: $size, $addToSet
 */