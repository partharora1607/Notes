# Authorization - Basics

This folder contains fundamental authorization concepts and implementations.

## 📚 Files Overview

### 01-what-is-authorization.js
**What is Authorization?**
- Definition of authorization
- Authorization vs Authentication (1-line difference)
- Why authorization is required
- When authorization is checked in request lifecycle
- Authorization vs Validation vs Authentication

**Key Concepts:**
- Authorization answers "What can you do?"
- Happens AFTER authentication
- Status codes: 401 (AuthN), 403 (AuthZ), 400 (Validation)

### 02-access-control-models.js
**Access Control Models**
- **RBAC (Role-Based Access Control)**: Roles → Permissions mapping
- **ABAC (Attribute-Based Access Control)**: Policy-based, context-aware
- **Permission-Based Access Control**: Direct permission assignment
- **DAC (Discretionary Access Control)**: Owner decides access
- **MAC (Mandatory Access Control)**: System-enforced policies

**Key Concepts:**
- RBAC: Most common, simple to implement
- ABAC: Most flexible, complex
- Choose based on security requirements and flexibility needs

### 03-authorization-mechanisms.js
**Authorization Mechanisms**
- **Token-Based Authorization**: Permissions in token
- **Scope-Based Authorization**: OAuth-style scopes
- **Policy-Based Authorization**: Central policy engine

**Key Concepts:**
- Token-based: Permissions in JWT
- Scope-based: Scopes define allowed actions
- Policy-based: Most flexible, decouples logic

### 04-authorization-in-apis.js
**Authorization in APIs**
- Authorization headers
- Resource-level authorization
- Action-level authorization
- Ownership checks
- Multi-tenant authorization

**Key Concepts:**
- Resource-level: Can access this resource?
- Action-level: Can perform this action?
- Ownership: Is user the owner?
- Multi-tenant: Same tenant check

### 05-fine-grained-vs-coarse-grained.js
**Fine-Grained vs Coarse-Grained**
- **Coarse-Grained**: Endpoint/route level (simple, fast)
- **Fine-Grained**: Field/action level (complex, flexible)
- Trade-offs: Performance vs Flexibility
- Hybrid approach

**Key Concepts:**
- Coarse: All-or-nothing access
- Fine: Granular control
- Choose based on requirements

### 06-authorization-middleware.js
**Authorization Middleware**
- What is authorization middleware?
- Where authorization logic lives
- Centralized vs scattered checks
- Pre-route authorization
- Request flow with authorization

**Key Concepts:**
- Middleware: Before route handler (recommended)
- Centralized: Easy to maintain
- Composable: Combine multiple checks

## 🎯 Learning Path

1. Start with **01-what-is-authorization.js** to understand the basics
2. Learn **02-access-control-models.js** for different access control approaches
3. Study **03-authorization-mechanisms.js** for implementation methods
4. Practice **04-authorization-in-apis.js** for API authorization
5. Understand **05-fine-grained-vs-coarse-grained.js** for granularity
6. Master **06-authorization-middleware.js** for implementation patterns

## 🔑 Key Takeaways

- **Authorization** = "What can you do?" (happens after authentication)
- **RBAC** is the most common access control model
- **Ownership checks** prevent horizontal privilege escalation
- **Middleware** is the recommended place for authorization logic
- **Never trust client-side** authorization checks
- **Deny by default** - only allow explicitly

## 📖 Related Topics

- Authentication (see `/authentication` folder)
- Express.js Middleware (see `/expressjs/basics/04-middleware.js`)
- Security Best Practices (see `/authorization/advance/03-vulnerabilities-and-best-practices.js`)

## 🚀 Next Steps

After mastering the basics, proceed to the **advance** folder for:
- Distributed systems authorization
- Ownership-based authorization patterns
- Common vulnerabilities and best practices
- Interview scenarios and solutions