/**
 * ============================================
 * AUTHORIZATION IN DISTRIBUTED SYSTEMS
 * ============================================
 * 
 * 1. Service-to-Service Authorization
 * 2. Trust Boundaries
 * 3. Internal vs External Authorization
 * 4. API Gateway Authorization
 * 5. Microservices Authorization
 */

const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();

// ============================================
// 1. SERVICE-TO-SERVICE AUTHORIZATION
// ============================================

/**
 * SERVICE-TO-SERVICE AUTHORIZATION:
 * 
 * How services authenticate and authorize each other.
 * 
 * Methods:
 * - API Keys
 * - Service Tokens (JWT)
 * - mTLS (Mutual TLS)
 * - OAuth 2.0 Client Credentials
 */

// API Key for Service-to-Service
const serviceApiKeyAuth = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  
  if (!apiKey) {
    return res.status(401).json({ error: 'No API key' });
  }
  
  // Validate API key
  const service = validateServiceApiKey(apiKey);
  if (!service) {
    return res.status(401).json({ error: 'Invalid API key' });
  }
  
  req.service = service;
  next();
};

// Service Token (JWT)
const generateServiceToken = (serviceId, serviceName) => {
  return jwt.sign(
    {
      serviceId,
      serviceName,
      type: 'service',
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 3600 // 1 hour
    },
    process.env.SERVICE_SECRET
  );
};

const validateServiceToken = (req, res, next) => {
  const token = req.headers.authorization?.substring(7);
  
  if (!token) {
    return res.status(401).json({ error: 'No token' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.SERVICE_SECRET);
    
    if (decoded.type !== 'service') {
      return res.status(401).json({ error: 'Invalid token type' });
    }
    
    req.service = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Usage
app.get('/api/internal/users', validateServiceToken, (req, res) => {
  // Only services can access
  res.json({ users: [] });
});

// ============================================
// 2. TRUST BOUNDARIES
// ============================================

/**
 * TRUST BOUNDARIES:
 * 
 * Points where trust is established or verified.
 * 
 * Types:
 * - External → API Gateway (untrusted → trusted)
 * - API Gateway → Service (trusted → trusted)
 * - Service → Service (trusted → trusted)
 * - Service → Database (trusted → trusted)
 */

/**
 * TRUST BOUNDARY DIAGRAM:
 * 
 * ┌─────────────┐
 * │   Client    │ (Untrusted)
 * └──────┬──────┘
 *        │
 *        ▼
 * ┌─────────────┐
 * │ API Gateway │ ← Trust Boundary 1
 * │ (Auth/Authorize)│
 * └──────┬──────┘
 *        │
 *        ▼
 * ┌─────────────┐
 * │   Service   │ (Trusted)
 * └──────┬──────┘
 *        │
 *        ▼
 * ┌─────────────┐
 * │  Database   │ (Trusted)
 * └─────────────┘
 */

// Trust boundary at API Gateway
class APIGateway {
  async handleRequest(req) {
    // Trust Boundary: Verify external request
    const user = await this.authenticate(req);
    const authorized = await this.authorize(user, req);
    
    if (!authorized) {
      throw new Error('Forbidden');
    }
    
    // Forward to service (trusted)
    return await this.forwardToService(req, user);
  }
  
  async forwardToService(req, user) {
    // Service-to-service call (trusted)
    const serviceToken = generateServiceToken('gateway', 'api-gateway');
    
    return await fetch(`http://user-service/api/users`, {
      headers: {
        'Authorization': `Bearer ${serviceToken}`,
        'X-User-Id': user.id
      }
    });
  }
}

// ============================================
// 3. INTERNAL vs EXTERNAL AUTHORIZATION
// ============================================

/**
 * INTERNAL AUTHORIZATION:
 * 
 * Authorization between services.
 * Faster, less strict.
 * 
 * EXTERNAL AUTHORIZATION:
 * 
 * Authorization for external clients.
 * Stricter, more validation.
 */

// External Authorization (Strict)
const externalAuthorize = async (req, res, next) => {
  // Full authentication
  const user = await authenticateUser(req);
  
  // Full authorization check
  const authorized = await checkUserPermission(user.id, req.path, req.method);
  
  if (!authorized) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  
  // Rate limiting
  await checkRateLimit(user.id);
  
  // Audit logging
  await logAccess(user.id, req.path);
  
  req.user = user;
  next();
};

// Internal Authorization (Faster)
const internalAuthorize = (req, res, next) => {
  // Service token validation only
  const service = validateServiceToken(req);
  
  if (!service) {
    return res.status(401).json({ error: 'Invalid service token' });
  }
  
  req.service = service;
  next();
};

// Usage
app.get('/api/external/users', externalAuthorize, (req, res) => {
  // External: Full checks
  res.json({ users: [] });
});

app.get('/api/internal/users', internalAuthorize, (req, res) => {
  // Internal: Service token only
  res.json({ users: [] });
});

// ============================================
// 4. API GATEWAY AUTHORIZATION
// ============================================

/**
 * API GATEWAY AUTHORIZATION:
 * 
 * Centralized authorization at gateway.
 * All requests go through gateway.
 */

class APIGatewayAuthorization {
  constructor() {
    this.services = {
      'user-service': ['read:users', 'write:users'],
      'post-service': ['read:posts', 'write:posts'],
      'admin-service': ['*']
    };
  }
  
  async authorize(user, service, action) {
    // Check if user can access service
    const servicePermissions = this.services[service] || [];
    
    if (servicePermissions.includes('*')) {
      return true;
    }
    
    // Check user permissions
    const userPermissions = await getUserPermissions(user.id);
    
    // Check if user has required permission
    return userPermissions.some(perm => 
      servicePermissions.includes(perm) && 
      perm.includes(action)
    );
  }
  
  async routeRequest(req) {
    const user = await this.authenticate(req);
    const service = this.getServiceFromPath(req.path);
    const action = this.getActionFromMethod(req.method);
    
    const authorized = await this.authorize(user, service, action);
    
    if (!authorized) {
      throw new Error('Forbidden');
    }
    
    // Forward to service
    return await this.forwardToService(service, req, user);
  }
  
  getServiceFromPath(path) {
    if (path.startsWith('/api/users')) return 'user-service';
    if (path.startsWith('/api/posts')) return 'post-service';
    if (path.startsWith('/api/admin')) return 'admin-service';
    return 'unknown';
  }
  
  getActionFromMethod(method) {
    const mapping = {
      'GET': 'read',
      'POST': 'write',
      'PUT': 'write',
      'DELETE': 'delete'
    };
    return mapping[method] || 'read';
  }
}

// ============================================
// 5. MICROSERVICES AUTHORIZATION
// ============================================

/**
 * MICROSERVICES AUTHORIZATION:
 * 
 * Authorization in microservices architecture.
 * 
 * Patterns:
 * - API Gateway pattern
 * - Service mesh
 * - Distributed authorization
 */

// Distributed Authorization
class DistributedAuthorization {
  async authorize(user, resource, action, service) {
    // Check local authorization
    const localAuth = await this.checkLocalAuthorization(user, resource, action);
    if (localAuth.allowed) {
      return localAuth;
    }
    
    // Check with authorization service
    const authServiceResponse = await this.checkWithAuthService(
      user.id,
      resource,
      action,
      service
    );
    
    return authServiceResponse;
  }
  
  async checkWithAuthService(userId, resource, action, service) {
    // Call centralized authorization service
    const response = await fetch('http://auth-service/authorize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId,
        resource,
        action,
        service
      })
    });
    
    return await response.json();
  }
}

// Service Mesh Authorization
class ServiceMeshAuthorization {
  constructor() {
    this.policies = new Map();
  }
  
  addPolicy(service, policy) {
    this.policies.set(service, policy);
  }
  
  async authorize(service, user, request) {
    const policy = this.policies.get(service);
    
    if (!policy) {
      return { allowed: false, reason: 'No policy' };
    }
    
    return await policy.evaluate(user, request);
  }
}

// ============================================
// 6. CROSS-SERVICE AUTHORIZATION
// ============================================

/**
 * CROSS-SERVICE AUTHORIZATION:
 * 
 * When service A needs to authorize on behalf of user
 * to access service B.
 */

// Pass user context between services
const forwardUserContext = async (req, serviceUrl) => {
  // Create service token with user context
  const serviceToken = generateServiceToken('current-service', 'service-name');
  
  // Forward user info
  const response = await fetch(serviceUrl, {
    method: req.method,
    headers: {
      'Authorization': `Bearer ${serviceToken}`,
      'X-User-Id': req.user.id,
      'X-User-Role': req.user.role,
      'X-User-Permissions': JSON.stringify(req.user.permissions)
    },
    body: JSON.stringify(req.body)
  });
  
  return await response.json();
};

// Service receiving forwarded context
const handleForwardedRequest = async (req, res, next) => {
  // Validate service token
  const service = await validateServiceToken(req);
  
  // Extract user context
  const userId = req.headers['x-user-id'];
  const userRole = req.headers['x-user-role'];
  const userPermissions = JSON.parse(req.headers['x-user-permissions'] || '[]');
  
  // Reconstruct user object
  req.user = {
    id: userId,
    role: userRole,
    permissions: userPermissions
  };
  
  // Now authorize based on forwarded user context
  next();
};

// ============================================
// SUMMARY
// ============================================

/**
 * DISTRIBUTED SYSTEMS AUTHORIZATION SUMMARY:
 * 
 * 1. Service-to-Service: API keys, tokens, mTLS
 * 2. Trust Boundaries: Points where trust is verified
 * 3. Internal vs External: Different authorization levels
 * 4. API Gateway: Centralized authorization
 * 5. Microservices: Distributed authorization patterns
 * 6. Cross-Service: Forwarding user context
 */