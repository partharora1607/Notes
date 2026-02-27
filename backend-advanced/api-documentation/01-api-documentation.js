/**
 * ============================================
 * API DOCUMENTATION - COMPLETE GUIDE
 * ============================================
 * 
 * This file covers:
 * - Swagger/OpenAPI
 * - API documentation tools
 * - Postman collections
 * - Documentation best practices
 * - Auto-generated documentation
 */

// ============================================
// 1. SWAGGER/OPENAPI
// ============================================

/**
 * INSTALLATION:
 * npm install swagger-jsdoc swagger-ui-express
 */

class SwaggerSetup {
  // Basic Swagger setup
  static basicSetup() {
    return {
      setup: `
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'My API',
      version: '1.0.0',
      description: 'API documentation',
      contact: {
        name: 'API Support',
        email: 'support@example.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server'
      },
      {
        url: 'https://api.example.com',
        description: 'Production server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  },
  apis: ['./routes/*.js'] // Path to API files
};

const specs = swaggerJsdoc(options);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));`
    };
  }

  // Documenting endpoints
  static endpointDocumentation() {
    return {
      example: `
/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Items per page
 *     responses:
 *       200:
 *         description: List of users
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *                 meta:
 *                   type: object
 *                   properties:
 *                     pagination:
 *                       type: object
 *       500:
 *         description: Server error
 */
app.get('/api/users', getUsers);

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserInput'
 *     responses:
 *       201:
 *         description: User created
 *       400:
 *         description: Validation error
 */
app.post('/api/users', createUser);

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         name:
 *           type: string
 *         email:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *     UserInput:
 *       type: object
 *       required:
 *         - name
 *         - email
 *       properties:
 *         name:
 *           type: string
 *         email:
 *           type: string
 *           format: email
 *         password:
 *           type: string
 *           format: password
 */`
    };
  }
}

// ============================================
// 2. POSTMAN COLLECTIONS
// ============================================

class PostmanCollections {
  static createCollection() {
    return {
      structure: {
        info: {
          name: 'My API',
          schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'
        },
        item: [
          {
            name: 'Users',
            item: [
              {
                name: 'Get All Users',
                request: {
                  method: 'GET',
                  header: [],
                  url: {
                    raw: '{{baseUrl}}/api/users',
                    host: ['{{baseUrl}}'],
                    path: ['api', 'users'],
                    query: [
                      { key: 'page', value: '1' },
                      { key: 'limit', value: '10' }
                    ]
                  }
                }
              },
              {
                name: 'Create User',
                request: {
                  method: 'POST',
                  header: [
                    {
                      key: 'Content-Type',
                      value: 'application/json'
                    },
                    {
                      key: 'Authorization',
                      value: 'Bearer {{token}}'
                    }
                  ],
                  body: {
                    mode: 'raw',
                    raw: JSON.stringify({
                      name: 'John Doe',
                      email: 'john@example.com',
                      password: 'password123'
                    }, null, 2)
                  },
                  url: {
                    raw: '{{baseUrl}}/api/users',
                    host: ['{{baseUrl}}'],
                    path: ['api', 'users']
                  }
                }
              }
            ]
          }
        ],
        variable: [
          {
            key: 'baseUrl',
            value: 'http://localhost:3000'
          },
          {
            key: 'token',
            value: ''
          }
        ]
      }
    };
  }
}

// ============================================
// 3. DOCUMENTATION BEST PRACTICES
// ============================================

class DocumentationBestPractices {
  static practices() {
    return {
      structure: [
        'Clear API overview',
        'Authentication guide',
        'Endpoint documentation',
        'Request/response examples',
        'Error codes and messages',
        'Rate limiting information',
        'Changelog/versioning'
      ],
      content: [
        'Use clear, concise descriptions',
        'Provide examples for all endpoints',
        'Document all parameters',
        'Show request and response formats',
        'Include error scenarios',
        'Add code samples',
        'Keep documentation up to date'
      ],
      examples: [
        'Show real request examples',
        'Show success responses',
        'Show error responses',
        'Include different scenarios',
        'Show authentication examples'
      ]
    };
  }
}

module.exports = {
  SwaggerSetup,
  PostmanCollections,
  DocumentationBestPractices
};
