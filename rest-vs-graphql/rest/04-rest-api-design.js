/**
 * ============================================
 * REST API DESIGN
 * ============================================
 * 
 * 1. URL Design
 * 2. Resource Naming
 * 3. Versioning
 * 4. Pagination
 * 5. Filtering & Sorting
 * 6. Error Handling
 * 7. Response Format
 */

const express = require('express');
const app = express();

// ============================================
// 1. URL DESIGN
// ============================================

/**
 * URL DESIGN PRINCIPLES:
 * 
 * 1. Use nouns, not verbs
 * 2. Use plural for collections
 * 3. Use hierarchical structure
 * 4. Keep URLs simple and readable
 * 5. Use query parameters for filtering
 */

// ✅ Good URL Design
app.get('/api/users', (req, res) => {
  // Collection: plural
});

app.get('/api/users/123', (req, res) => {
  // Resource: ID
});

app.get('/api/users/123/posts', (req, res) => {
  // Nested resource
});

// ❌ Bad URL Design
app.get('/api/getUsers', (req, res) => {
  // ❌ Verb in URL
});

app.get('/api/user', (req, res) => {
  // ❌ Singular for collection
});

app.post('/api/createUser', (req, res) => {
  // ❌ Action in URL
});

// ============================================
// 2. RESOURCE NAMING
// ============================================

/**
 * RESOURCE NAMING CONVENTIONS:
 * 
 * - Use nouns
 * - Use plural
 * - Use lowercase
 * - Use hyphens for multi-word
 * - Be consistent
 */

// ✅ Good Naming
app.get('/api/users', (req, res) => {});
app.get('/api/user-profiles', (req, res) => {});
app.get('/api/blog-posts', (req, res) => {});

// ❌ Bad Naming
app.get('/api/user', (req, res) => {});  // ❌ Singular
app.get('/api/UserProfiles', (req, res) => {});  // ❌ CamelCase
app.get('/api/user_profiles', (req, res) => {});  // ❌ Underscores

// ============================================
// 3. VERSIONING
// ============================================

/**
 * API VERSIONING STRATEGIES:
 * 
 * 1. URL Versioning: /api/v1/users
 * 2. Header Versioning: Accept: application/vnd.api+json;version=1
 * 3. Query Parameter: /api/users?version=1
 * 
 * Most common: URL versioning
 */

// URL Versioning (Recommended)
app.get('/api/v1/users', (req, res) => {
  res.json({ users: [] });
});

app.get('/api/v2/users', (req, res) => {
  res.json({ users: [], metadata: {} });  // Different response
});

// Header Versioning
app.get('/api/users', (req, res) => {
  const version = req.headers['api-version'] || '1';
  
  if (version === '1') {
    res.json({ users: [] });
  } else if (version === '2') {
    res.json({ users: [], metadata: {} });
  }
});

// ============================================
// 4. PAGINATION
// ============================================

/**
 * PAGINATION STRATEGIES:
 * 
 * 1. Offset-based: ?page=1&limit=10
 * 2. Cursor-based: ?cursor=abc123&limit=10
 * 
 * Offset-based is simpler
 * Cursor-based is better for large datasets
 */

// Offset-based Pagination
app.get('/api/users', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;
  
  const users = getUsers(offset, limit);
  const total = getTotalUsers();
  
  res.json({
    users,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNext: page * limit < total,
      hasPrev: page > 1
    }
  });
});

// Cursor-based Pagination
app.get('/api/users', (req, res) => {
  const cursor = req.query.cursor;
  const limit = parseInt(req.query.limit) || 10;
  
  const { users, nextCursor } = getUsersWithCursor(cursor, limit);
  
  res.json({
    users,
    pagination: {
      cursor: nextCursor,
      hasMore: !!nextCursor
    }
  });
});

// ============================================
// 5. FILTERING & SORTING
// ============================================

/**
 * FILTERING & SORTING:
 * 
 * Use query parameters for filtering and sorting.
 * 
 * Examples:
 * - ?status=active
 * - ?sort=name&order=asc
 * - ?minAge=18&maxAge=65
 */

// Filtering
app.get('/api/users', (req, res) => {
  const filters = {
    status: req.query.status,
    role: req.query.role,
    minAge: req.query.minAge,
    maxAge: req.query.maxAge
  };
  
  const users = getUsersWithFilters(filters);
  res.json({ users });
});

// Sorting
app.get('/api/users', (req, res) => {
  const sortBy = req.query.sort || 'id';
  const order = req.query.order || 'asc';  // asc or desc
  
  const users = getUsersSorted(sortBy, order);
  res.json({ users });
});

// Combined Filtering & Sorting
app.get('/api/users', (req, res) => {
  const filters = {
    status: req.query.status,
    role: req.query.role
  };
  
  const sort = {
    field: req.query.sort || 'id',
    order: req.query.order || 'asc'
  };
  
  const users = getUsersFilteredAndSorted(filters, sort);
  res.json({ users });
});

// ============================================
// 6. ERROR HANDLING
// ============================================

/**
 * ERROR RESPONSE FORMAT:
 * 
 * Consistent error format:
 * {
 *   error: {
 *     code: "ERROR_CODE",
 *     message: "Human readable message",
 *     details: {}
 *   }
 * }
 */

// Error Response Format
app.get('/api/users/:id', (req, res) => {
  const user = getUserById(req.params.id);
  
  if (!user) {
    return res.status(404).json({
      error: {
        code: 'USER_NOT_FOUND',
        message: 'User not found',
        details: {
          userId: req.params.id
        }
      }
    });
  }
  
  res.json({ user });
});

// Validation Error
app.post('/api/users', (req, res) => {
  const { error, value } = validateUser(req.body);
  
  if (error) {
    return res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details: {
          fields: error.details.map(d => ({
            field: d.path,
            message: d.message
          }))
        }
      }
    });
  }
  
  const user = createUser(value);
  res.status(201).json({ user });
});

// ============================================
// 7. RESPONSE FORMAT
// ============================================

/**
 * RESPONSE FORMAT STANDARDS:
 * 
 * 1. Consistent structure
 * 2. Include metadata when needed
 * 3. Use proper status codes
 * 4. Include links (HATEOAS - optional)
 */

// Single Resource
app.get('/api/users/:id', (req, res) => {
  const user = getUserById(req.params.id);
  res.json({
    data: {
      user
    }
  });
});

// Collection
app.get('/api/users', (req, res) => {
  const users = getAllUsers();
  res.json({
    data: {
      users
    },
    meta: {
      count: users.length
    }
  });
});

// With Links (HATEOAS)
app.get('/api/users', (req, res) => {
  const users = getAllUsers();
  res.json({
    data: {
      users
    },
    links: {
      self: '/api/users',
      create: '/api/users',
      next: '/api/users?page=2'
    }
  });
});

// ============================================
// 8. COMPLETE API DESIGN EXAMPLE
// ============================================

/**
 * COMPLETE REST API:
 */

// Collection Endpoint
app.get('/api/v1/users', (req, res) => {
  // Pagination
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  
  // Filtering
  const filters = {
    status: req.query.status,
    role: req.query.role
  };
  
  // Sorting
  const sort = {
    field: req.query.sort || 'id',
    order: req.query.order || 'asc'
  };
  
  const { users, total } = getUsersPaginated(page, limit, filters, sort);
  
  res.json({
    data: {
      users
    },
    meta: {
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      },
      filters,
      sort
    },
    links: {
      self: `/api/v1/users?page=${page}&limit=${limit}`,
      first: `/api/v1/users?page=1&limit=${limit}`,
      last: `/api/v1/users?page=${Math.ceil(total / limit)}&limit=${limit}`,
      next: page * limit < total ? `/api/v1/users?page=${page + 1}&limit=${limit}` : null,
      prev: page > 1 ? `/api/v1/users?page=${page - 1}&limit=${limit}` : null
    }
  });
});

// Resource Endpoint
app.get('/api/v1/users/:id', (req, res) => {
  const user = getUserById(req.params.id);
  
  if (!user) {
    return res.status(404).json({
      error: {
        code: 'USER_NOT_FOUND',
        message: 'User not found'
      }
    });
  }
  
  res.json({
    data: {
      user
    },
    links: {
      self: `/api/v1/users/${req.params.id}`,
      posts: `/api/v1/users/${req.params.id}/posts`
    }
  });
});

// ============================================
// SUMMARY
// ============================================

/**
 * REST API DESIGN SUMMARY:
 * 
 * 1. URLs: Nouns, plural, hierarchical
 * 2. Naming: Consistent, lowercase, hyphens
 * 3. Versioning: URL versioning recommended
 * 4. Pagination: Offset or cursor-based
 * 5. Filtering: Query parameters
 * 6. Error Handling: Consistent format
 * 7. Response: Consistent structure
 */