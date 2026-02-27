/**
 * ============================================
 * API DESIGN & BEST PRACTICES
 * ============================================
 * 
 * This file covers:
 * - RESTful API design principles
 * - URL design and naming conventions
 * - HTTP methods and status codes
 * - Request/Response formats
 * - API versioning strategies
 * - Error handling patterns
 * - Pagination and filtering
 * - API documentation
 * - Security best practices
 */

// ============================================
// 1. RESTFUL API PRINCIPLES
// ============================================

/**
 * REST (Representational State Transfer):
 * 
 * Principles:
 * 1. Stateless - Each request contains all info
 * 2. Client-Server - Separation of concerns
 * 3. Uniform Interface - Consistent API design
 * 4. Cacheable - Responses can be cached
 * 5. Layered System - Can have intermediaries
 * 6. Code on Demand (optional) - Server can send code
 */

class RESTfulPrinciples {
  static principles = {
    stateless: 'Each request must contain all information needed',
    clientServer: 'Client and server are independent',
    uniformInterface: 'Consistent URL structure and HTTP methods',
    cacheable: 'Responses should indicate if cacheable',
    layered: 'Can have proxies, gateways, etc.',
    codeOnDemand: 'Server can send executable code (optional)'
  };
}

// ============================================
// 2. URL DESIGN
// ============================================

class URLDesign {
  // Good URL patterns
  static goodPatterns() {
    return {
      // Use nouns, not verbs
      good: [
        'GET /api/users',
        'GET /api/users/123',
        'POST /api/users',
        'PUT /api/users/123',
        'DELETE /api/users/123'
      ],
      bad: [
        'GET /api/getUsers',      // Verb in URL
        'POST /api/createUser',    // Verb in URL
        'GET /api/user?id=123'     // Use path params for IDs
      ]
    };
  }

  // Resource hierarchy
  static resourceHierarchy() {
    return {
      // Nested resources
      nested: [
        'GET /api/users/123/posts',           // User's posts
        'GET /api/users/123/posts/456',       // Specific post
        'POST /api/users/123/posts',          // Create post for user
      ],
      
      // Flat structure (preferred for complex relationships)
      flat: [
        'GET /api/posts?userId=123',          // Filter posts by user
        'GET /api/posts/456',                // Get specific post
        'GET /api/users/123',                 // Get user
      ]
    };
  }

  // URL naming conventions
  static namingConventions() {
    return {
      rules: [
        'Use lowercase',
        'Use hyphens for multi-word (kebab-case)',
        'Use plural nouns for collections',
        'Be consistent',
        'Avoid deep nesting (max 2-3 levels)'
      ],
      examples: {
        good: [
          '/api/users',
          '/api/user-profiles',
          '/api/order-items'
        ],
        bad: [
          '/api/Users',              // Mixed case
          '/api/user_profiles',      // Underscores
          '/api/userProfiles',       // CamelCase
          '/api/user'                // Singular (should be plural)
        ]
      }
    };
  }
}

// ============================================
// 3. HTTP METHODS
// ============================================

class HTTPMethods {
  static methodUsage() {
    return {
      // GET - Retrieve resource(s)
      GET: {
        purpose: 'Retrieve data',
        idempotent: true,
        safe: true,
        examples: [
          'GET /api/users',
          'GET /api/users/123',
          'GET /api/users?page=1&limit=10'
        ]
      },

      // POST - Create resource
      POST: {
        purpose: 'Create new resource',
        idempotent: false,
        safe: false,
        examples: [
          'POST /api/users',
          'POST /api/users/123/posts'
        ]
      },

      // PUT - Update/replace resource
      PUT: {
        purpose: 'Replace entire resource',
        idempotent: true,
        safe: false,
        examples: [
          'PUT /api/users/123'
        ],
        note: 'Replaces entire resource, use PATCH for partial updates'
      },

      // PATCH - Partial update
      PATCH: {
        purpose: 'Partially update resource',
        idempotent: false,
        safe: false,
        examples: [
          'PATCH /api/users/123'
        ],
        note: 'Only updates provided fields'
      },

      // DELETE - Remove resource
      DELETE: {
        purpose: 'Delete resource',
        idempotent: true,
        safe: false,
        examples: [
          'DELETE /api/users/123'
        ]
      }
    };
  }

  // Method selection guide
  static methodSelection() {
    return {
      create: 'POST',
      read: 'GET',
      updateFull: 'PUT',
      updatePartial: 'PATCH',
      delete: 'DELETE'
    };
  }
}

// ============================================
// 4. HTTP STATUS CODES
// ============================================

class HTTPStatusCodes {
  static statusCodes() {
    return {
      // 2xx Success
      success: {
        200: 'OK - Request succeeded',
        201: 'Created - Resource created successfully',
        202: 'Accepted - Request accepted for processing',
        204: 'No Content - Success but no content to return'
      },

      // 3xx Redirection
      redirection: {
        301: 'Moved Permanently',
        302: 'Found (Temporary Redirect)',
        304: 'Not Modified - Use cached version'
      },

      // 4xx Client Error
      clientError: {
        400: 'Bad Request - Invalid request syntax',
        401: 'Unauthorized - Authentication required',
        403: 'Forbidden - Not authorized to access',
        404: 'Not Found - Resource not found',
        409: 'Conflict - Resource conflict',
        422: 'Unprocessable Entity - Validation error',
        429: 'Too Many Requests - Rate limit exceeded'
      },

      // 5xx Server Error
      serverError: {
        500: 'Internal Server Error - Server error',
        502: 'Bad Gateway - Invalid response from upstream',
        503: 'Service Unavailable - Temporarily unavailable',
        504: 'Gateway Timeout - Upstream timeout'
      }
    };
  }

  // Status code usage examples
  static usageExamples() {
    return {
      create: {
        success: 201,
        error: 400,
        conflict: 409
      },
      read: {
        success: 200,
        notFound: 404
      },
      update: {
        success: 200,
        notFound: 404,
        conflict: 409
      },
      delete: {
        success: 204,
        notFound: 404
      }
    };
  }
}

// ============================================
// 5. REQUEST/RESPONSE FORMATS
// ============================================

class RequestResponseFormats {
  // Request format
  static requestFormat() {
    return {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer token',
        'Accept': 'application/json',
        'X-Request-ID': 'unique-request-id'
      },
      body: {
        // For POST/PUT/PATCH
        name: 'John Doe',
        email: 'john@example.com'
      },
      query: {
        // For GET requests
        page: 1,
        limit: 10,
        sort: 'name',
        filter: 'active'
      }
    };
  }

  // Response format (standardized)
  static responseFormat() {
    return {
      // Success response
      success: {
        data: {
          id: 1,
          name: 'John Doe',
          email: 'john@example.com'
        },
        meta: {
          timestamp: '2023-12-25T10:30:00Z',
          version: 'v1'
        }
      },

      // Error response
      error: {
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Invalid input data',
          details: [
            {
              field: 'email',
              message: 'Invalid email format'
            }
          ]
        },
        meta: {
          timestamp: '2023-12-25T10:30:00Z',
          requestId: 'req-123'
        }
      },

      // List response
      list: {
        data: [
          { id: 1, name: 'John' },
          { id: 2, name: 'Jane' }
        ],
        meta: {
          pagination: {
            page: 1,
            limit: 10,
            total: 100,
            totalPages: 10
          }
        }
      }
    };
  }

  // Consistent error format
  static errorFormat() {
    return {
      structure: {
        error: {
          code: 'ERROR_CODE',
          message: 'Human-readable message',
          details: [] // Optional additional details
        },
        meta: {
          timestamp: 'ISO timestamp',
          requestId: 'unique-request-id'
        }
      },
      examples: {
        validation: {
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid input data',
            details: [
              { field: 'email', message: 'Invalid email format' }
            ]
          }
        },
        notFound: {
          error: {
            code: 'NOT_FOUND',
            message: 'Resource not found'
          }
        },
        unauthorized: {
          error: {
            code: 'UNAUTHORIZED',
            message: 'Authentication required'
          }
        }
      }
    };
  }
}

// ============================================
// 6. API VERSIONING
// ============================================

class APIVersioning {
  // URL versioning
  static urlVersioning() {
    return {
      pattern: '/api/v1/users',
      example: {
        v1: '/api/v1/users',
        v2: '/api/v2/users'
      },
      pros: [
        'Clear and explicit',
        'Easy to understand',
        'Can run multiple versions'
      ],
      cons: [
        'URLs become longer',
        'Breaking changes still need new version'
      ]
    };
  }

  // Header versioning
  static headerVersioning() {
    return {
      pattern: 'Accept: application/vnd.api+json;version=1',
      example: {
        request: {
          url: '/api/users',
          headers: {
            'Accept': 'application/vnd.api+json;version=2'
          }
        }
      },
      pros: [
        'Clean URLs',
        'Version in header',
        'Flexible'
      ],
      cons: [
        'Less discoverable',
        'Requires header inspection'
      ]
    };
  }

  // Query parameter versioning
  static queryVersioning() {
    return {
      pattern: '/api/users?version=1',
      example: {
        v1: '/api/users?version=1',
        v2: '/api/users?version=2'
      },
      pros: [
        'Simple',
        'Easy to test'
      ],
      cons: [
        'Not RESTful',
        'Can be confusing'
      ]
    };
  }

  // Recommended approach
  static recommended() {
    return {
      approach: 'URL versioning for major versions, header for minor',
      example: {
        major: '/api/v1/users',  // Breaking changes
        minor: 'Accept: application/json;version=1.1'  // Non-breaking
      }
    };
  }
}

// ============================================
// 7. PAGINATION
// ============================================

class Pagination {
  // Offset-based pagination
  static offsetPagination() {
    return {
      pattern: '/api/users?page=1&limit=10',
      example: {
        request: 'GET /api/users?page=2&limit=20',
        response: {
          data: [...],
          meta: {
            pagination: {
              page: 2,
              limit: 20,
              total: 100,
              totalPages: 5,
              hasNext: true,
              hasPrev: true
            }
          }
        }
      },
      pros: [
        'Simple to implement',
        'Easy to understand',
        'Can jump to any page'
      ],
      cons: [
        'Performance issues with large offsets',
        'Data can change between pages'
      ]
    };
  }

  // Cursor-based pagination
  static cursorPagination() {
    return {
      pattern: '/api/users?cursor=abc123&limit=10',
      example: {
        request: 'GET /api/users?cursor=abc123&limit=10',
        response: {
          data: [...],
          meta: {
            pagination: {
              cursor: 'xyz789',
              limit: 10,
              hasNext: true
            }
          }
        }
      },
      pros: [
        'Better performance',
        'Consistent results',
        'Works well for real-time data'
      ],
      cons: [
        'Can\'t jump to specific page',
        'More complex to implement'
      ]
    };
  }

  // Implementation example
  static implementation() {
    return {
      offset: `
// Offset-based
app.get('/api/users', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;
  
  const users = await User.find()
    .skip(offset)
    .limit(limit);
  
  const total = await User.countDocuments();
  
  res.json({
    data: users,
    meta: {
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    }
  });
});`,
      cursor: `
// Cursor-based
app.get('/api/users', async (req, res) => {
  const cursor = req.query.cursor;
  const limit = parseInt(req.query.limit) || 10;
  
  const query = cursor ? { _id: { $gt: cursor } } : {};
  const users = await User.find(query)
    .limit(limit + 1)
    .sort({ _id: 1 });
  
  const hasNext = users.length > limit;
  if (hasNext) users.pop();
  
  res.json({
    data: users,
    meta: {
      pagination: {
        cursor: users[users.length - 1]?._id,
        limit,
        hasNext
      }
    }
  });
});`
    };
  }
}

// ============================================
// 8. FILTERING AND SORTING
// ============================================

class FilteringSorting {
  // Filtering
  static filtering() {
    return {
      pattern: '/api/users?status=active&role=admin',
      example: {
        request: 'GET /api/users?status=active&role=admin&age[gte]=18',
        implementation: `
app.get('/api/users', async (req, res) => {
  const { status, role, age } = req.query;
  const filter = {};
  
  if (status) filter.status = status;
  if (role) filter.role = role;
  if (age) {
    // Handle operators: age[gte]=18
    const ageFilter = parseAgeFilter(age);
    filter.age = ageFilter;
  }
  
  const users = await User.find(filter);
  res.json({ data: users });
});`
      },
      operators: {
        eq: 'Equal',
        ne: 'Not equal',
        gt: 'Greater than',
        gte: 'Greater than or equal',
        lt: 'Less than',
        lte: 'Less than or equal',
        in: 'In array',
        nin: 'Not in array',
        like: 'Contains (string)'
      }
    };
  }

  // Sorting
  static sorting() {
    return {
      pattern: '/api/users?sort=name&order=asc',
      example: {
        request: 'GET /api/users?sort=-createdAt,name',
        implementation: `
app.get('/api/users', async (req, res) => {
  const sort = req.query.sort || 'createdAt';
  const sortFields = sort.split(',').map(field => {
    return field.startsWith('-') 
      ? [field.substring(1), -1]  // Descending
      : [field, 1];                // Ascending
  });
  
  const users = await User.find()
    .sort(sortFields);
  
  res.json({ data: users });
});`
      },
      format: {
        ascending: 'sort=name',
        descending: 'sort=-name',
        multiple: 'sort=-createdAt,name'
      }
    };
  }
}

// ============================================
// 9. API SECURITY BEST PRACTICES
// ============================================

class APISecurity {
  static bestPractices() {
    return {
      authentication: [
        'Use JWT tokens',
        'Store tokens securely (httpOnly cookies)',
        'Implement token refresh',
        'Use HTTPS only'
      ],
      authorization: [
        'Implement RBAC (Role-Based Access Control)',
        'Check permissions on every request',
        'Use middleware for authorization'
      ],
      inputValidation: [
        'Validate all input',
        'Sanitize user input',
        'Use parameterized queries',
        'Limit input size'
      ],
      rateLimiting: [
        'Implement rate limiting',
        'Use different limits for different endpoints',
        'Return proper 429 status code'
      ],
      headers: [
        'Set security headers (CORS, CSP)',
        'Don\'t expose sensitive info in headers',
        'Use custom headers for API versioning'
      ]
    };
  }
}

// ============================================
// 10. COMPLETE API EXAMPLE
// ============================================

class CompleteAPIExample {
  static userAPI() {
    return {
      // Get all users
      'GET /api/v1/users': {
        query: {
          page: 1,
          limit: 10,
          sort: '-createdAt',
          filter: 'status=active'
        },
        response: {
          data: [
            { id: 1, name: 'John', email: 'john@example.com' }
          ],
          meta: {
            pagination: { page: 1, limit: 10, total: 100 }
          }
        }
      },

      // Get single user
      'GET /api/v1/users/123': {
        response: {
          data: {
            id: 123,
            name: 'John',
            email: 'john@example.com',
            createdAt: '2023-01-01T00:00:00Z'
          }
        }
      },

      // Create user
      'POST /api/v1/users': {
        body: {
          name: 'John',
          email: 'john@example.com',
          password: 'secure123'
        },
        response: {
          data: {
            id: 124,
            name: 'John',
            email: 'john@example.com'
          },
          meta: {
            status: 201
          }
        }
      },

      // Update user
      'PATCH /api/v1/users/123': {
        body: {
          name: 'John Updated'
        },
        response: {
          data: {
            id: 123,
            name: 'John Updated',
            email: 'john@example.com'
          }
        }
      },

      // Delete user
      'DELETE /api/v1/users/123': {
        response: {
          meta: {
            status: 204,
            message: 'User deleted successfully'
          }
        }
      }
    };
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * API DESIGN BEST PRACTICES:
 * 
 * 1. Use RESTful principles
 * 2. Consistent URL structure
 * 3. Proper HTTP methods
 * 4. Standard status codes
 * 5. Consistent response format
 * 6. API versioning strategy
 * 7. Pagination for lists
 * 8. Filtering and sorting
 * 9. Security best practices
 * 10. Comprehensive error handling
 */

module.exports = {
  RESTfulPrinciples,
  URLDesign,
  HTTPMethods,
  HTTPStatusCodes,
  RequestResponseFormats,
  APIVersioning,
  Pagination,
  FilteringSorting,
  APISecurity,
  CompleteAPIExample
};
