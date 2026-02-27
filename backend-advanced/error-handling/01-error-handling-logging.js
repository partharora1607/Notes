/**
 * ============================================
 * ERROR HANDLING & LOGGING
 * ============================================
 * 
 * This file covers:
 * - Error handling patterns
 * - Custom error classes
 * - Error middleware
 * - Logging strategies (Winston, Pino)
 * - Structured logging
 * - Error monitoring
 * - Production error handling
 */

// ============================================
// 1. ERROR HANDLING PATTERNS
// ============================================

/**
 * ERROR HANDLING PRINCIPLES:
 * 
 * 1. Always handle errors
 * 2. Provide meaningful error messages
 * 3. Log errors appropriately
 * 4. Don't expose sensitive information
 * 5. Use appropriate HTTP status codes
 * 6. Return consistent error format
 */

// ============================================
// 2. CUSTOM ERROR CLASSES
// ============================================

class AppError extends Error {
  constructor(statusCode, message, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.name = this.constructor.name;
    
    Error.captureStackTrace(this, this.constructor);
  }
}

class ValidationError extends AppError {
  constructor(message, errors = []) {
    super(400, message);
    this.errors = errors;
  }
}

class NotFoundError extends AppError {
  constructor(resource = 'Resource') {
    super(404, `${resource} not found`);
  }
}

class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super(401, message);
  }
}

class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super(403, message);
  }
}

class ConflictError extends AppError {
  constructor(message = 'Resource conflict') {
    super(409, message);
  }
}

class InternalServerError extends AppError {
  constructor(message = 'Internal server error') {
    super(500, message, false); // Not operational (unexpected)
  }
}

// ============================================
// 3. ERROR MIDDLEWARE
// ============================================

class ErrorMiddleware {
  // Global error handler
  static globalErrorHandler(err, req, res, next) {
    // Log error
    console.error('Error:', {
      message: err.message,
      stack: err.stack,
      statusCode: err.statusCode,
      path: req.path,
      method: req.method
    });

    // Operational errors (known errors)
    if (err.isOperational) {
      return res.status(err.statusCode || 500).json({
        error: {
          code: err.name,
          message: err.message,
          ...(err.errors && { details: err.errors })
        },
        meta: {
          timestamp: new Date().toISOString(),
          path: req.path
        }
      });
    }

    // Programming errors (unknown errors)
    return res.status(500).json({
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An unexpected error occurred'
      },
      meta: {
        timestamp: new Date().toISOString(),
        path: req.path
      }
    });
  }

  // Async error wrapper
  static asyncHandler(fn) {
    return (req, res, next) => {
      Promise.resolve(fn(req, res, next)).catch(next);
    };
  }

  // 404 handler
  static notFoundHandler(req, res, next) {
    const error = new NotFoundError(`Route ${req.originalUrl} not found`);
    next(error);
  }
}

// ============================================
// 4. LOGGING WITH WINSTON
// ============================================

/**
 * INSTALLATION:
 * npm install winston
 */

class WinstonLogger {
  static createLogger() {
    const winston = require('winston');
    
    return winston.createLogger({
      level: process.env.LOG_LEVEL || 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.json()
      ),
      defaultMeta: { service: 'api' },
      transports: [
        // Write all logs to console
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize(),
            winston.format.simple()
          )
        }),
        // Write errors to error.log
        new winston.transports.File({ 
          filename: 'logs/error.log', 
          level: 'error' 
        }),
        // Write all logs to combined.log
        new winston.transports.File({ 
          filename: 'logs/combined.log' 
        })
      ]
    });
  }

  // Usage example
  static usageExample() {
    const logger = this.createLogger();
    
    return {
      info: () => logger.info('User logged in', { userId: 123 }),
      error: () => logger.error('Database connection failed', { error: '...' }),
      warn: () => logger.warn('Rate limit approaching', { userId: 123 }),
      debug: () => logger.debug('Processing request', { path: '/api/users' })
    };
  }
}

// ============================================
// 5. LOGGING WITH PINO
// ============================================

/**
 * INSTALLATION:
 * npm install pino pino-pretty
 */

class PinoLogger {
  static createLogger() {
    const pino = require('pino');
    
    return pino({
      level: process.env.LOG_LEVEL || 'info',
      transport: {
        target: 'pino-pretty',
        options: {
          colorize: true
        }
      }
    });
  }

  // Usage example
  static usageExample() {
    const logger = this.createLogger();
    
    return {
      info: () => logger.info({ userId: 123 }, 'User logged in'),
      error: () => logger.error({ err: error }, 'Database error'),
      child: () => {
        const childLogger = logger.child({ requestId: 'req-123' });
        childLogger.info('Processing request');
      }
    };
  }
}

// ============================================
// 6. STRUCTURED LOGGING
// ============================================

class StructuredLogging {
  // Log request
  static logRequest(req, res, next) {
    const start = Date.now();
    
    res.on('finish', () => {
      const duration = Date.now() - start;
      const logData = {
        method: req.method,
        path: req.path,
        statusCode: res.statusCode,
        duration: `${duration}ms`,
        ip: req.ip,
        userAgent: req.get('user-agent')
      };
      
      if (res.statusCode >= 400) {
        console.error('Request failed:', logData);
      } else {
        console.info('Request completed:', logData);
      }
    });
    
    next();
  }

  // Log error with context
  static logError(error, req) {
    return {
      error: {
        message: error.message,
        stack: error.stack,
        code: error.code,
        statusCode: error.statusCode
      },
      request: {
        method: req.method,
        path: req.path,
        query: req.query,
        body: req.body,
        headers: {
          'user-agent': req.get('user-agent'),
          'content-type': req.get('content-type')
        }
      },
      timestamp: new Date().toISOString()
    };
  }
}

// ============================================
// 7. ERROR MONITORING
// ============================================

class ErrorMonitoring {
  // Sentry integration (example)
  static setupSentry() {
    return {
      installation: 'npm install @sentry/node',
      setup: `
const Sentry = require('@sentry/node');

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0
});`,
      usage: `
try {
  // Your code
} catch (error) {
  Sentry.captureException(error);
  throw error;
}`
    };
  }

  // Custom error tracking
  static trackError(error, context = {}) {
    // In production, send to monitoring service
    const errorData = {
      message: error.message,
      stack: error.stack,
      context,
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV
    };
    
    // Send to monitoring service (e.g., DataDog, New Relic)
    // monitoringService.trackError(errorData);
    
    console.error('Error tracked:', errorData);
  }
}

// ============================================
// 8. PRODUCTION ERROR HANDLING
// ============================================

class ProductionErrorHandling {
  // Don't expose stack traces in production
  static productionErrorResponse(error, req, res) {
    const isDevelopment = process.env.NODE_ENV === 'development';
    
    return res.status(error.statusCode || 500).json({
      error: {
        code: error.code || 'INTERNAL_SERVER_ERROR',
        message: isDevelopment ? error.message : 'An error occurred',
        ...(isDevelopment && { stack: error.stack })
      },
      meta: {
        timestamp: new Date().toISOString(),
        requestId: req.id || 'unknown'
      }
    });
  }

  // Graceful shutdown
  static gracefulShutdown(server) {
    const shutdown = (signal) => {
      console.log(`${signal} received. Starting graceful shutdown...`);
      
      server.close(() => {
        console.log('HTTP server closed');
        // Close database connections
        // Close other resources
        process.exit(0);
      });
      
      // Force shutdown after timeout
      setTimeout(() => {
        console.error('Forced shutdown after timeout');
        process.exit(1);
      }, 10000);
    };
    
    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  }

  // Unhandled rejection handler
  static handleUnhandledRejections() {
    process.on('unhandledRejection', (reason, promise) => {
      console.error('Unhandled Rejection at:', promise, 'reason:', reason);
      // Log to monitoring service
      // ErrorMonitoring.trackError(reason);
    });
  }

  // Uncaught exception handler
  static handleUncaughtExceptions() {
    process.on('uncaughtException', (error) => {
      console.error('Uncaught Exception:', error);
      // Log to monitoring service
      // ErrorMonitoring.trackError(error);
      process.exit(1);
    });
  }
}

// ============================================
// 9. COMPLETE ERROR HANDLING SETUP
// ============================================

class CompleteErrorHandling {
  static setup(app) {
    // 1. Handle unhandled rejections
    ProductionErrorHandling.handleUnhandledRejections();
    
    // 2. Handle uncaught exceptions
    ProductionErrorHandling.handleUncaughtExceptions();
    
    // 3. Request logging middleware
    app.use(StructuredLogging.logRequest);
    
    // 4. 404 handler
    app.use(ErrorMiddleware.notFoundHandler);
    
    // 5. Global error handler
    app.use(ErrorMiddleware.globalErrorHandler);
    
    // 6. Graceful shutdown
    // ProductionErrorHandling.gracefulShutdown(server);
  }
}

// ============================================
// 10. USAGE EXAMPLES
// ============================================

class ErrorHandlingExamples {
  // Using custom errors
  static customErrorExample() {
    return {
      validation: `
app.post('/api/users', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      throw new ValidationError('Missing required fields', [
        { field: 'email', message: 'Email is required' },
        { field: 'password', message: 'Password is required' }
      ]);
    }
    
    // Create user
    const user = await createUser({ email, password });
    res.status(201).json({ data: user });
  } catch (error) {
    next(error);
  }
});`,
      notFound: `
app.get('/api/users/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      throw new NotFoundError('User');
    }
    
    res.json({ data: user });
  } catch (error) {
    next(error);
  }
});`,
      asyncHandler: `
app.get('/api/users', ErrorMiddleware.asyncHandler(async (req, res) => {
  const users = await User.find();
  res.json({ data: users });
}));`
    };
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * ERROR HANDLING BEST PRACTICES:
 * 
 * 1. Use custom error classes
 * 2. Implement error middleware
 * 3. Log all errors appropriately
 * 4. Don't expose sensitive info
 * 5. Use consistent error format
 * 6. Handle async errors properly
 * 7. Monitor errors in production
 * 8. Implement graceful shutdown
 */

module.exports = {
  AppError,
  ValidationError,
  NotFoundError,
  UnauthorizedError,
  ForbiddenError,
  ConflictError,
  InternalServerError,
  ErrorMiddleware,
  WinstonLogger,
  PinoLogger,
  StructuredLogging,
  ErrorMonitoring,
  ProductionErrorHandling,
  CompleteErrorHandling,
  ErrorHandlingExamples
};
