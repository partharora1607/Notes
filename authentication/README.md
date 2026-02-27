# Authentication - Complete Deep Dive Guide

A comprehensive guide covering all aspects of authentication from basics to advanced topics.

## Folder Structure

```
authentication/
├── basics/
│   ├── 01-what-is-authentication.js
│   ├── 02-cookies-deep-dive.js
│   ├── 03-local-storage-session-storage.js
│   ├── 04-tokens-bearer-token.js
│   ├── 05-jwt-deep-dive.js
│   ├── 06-session-based-authentication.js
│   ├── 07-auth-middlewares.js
│   ├── 08-complete-auth-system.js
│   ├── 09-comparison-guide.js
│   └── README.md
└── advance/
    ├── 01-oauth.js
    ├── 02-sso-single-sign-on.js
    ├── 03-ssh-keys-public-private.js
    └── README.md
```

## Basics Folder

### 1. What is Authentication?
- Authentication definition
- Why authentication is needed
- Authentication vs Authorization
- How authentication works
- Types of authentication
- Flow diagrams

### 2. Cookies Deep Dive
- What are cookies
- How cookies work
- Setting and reading cookies
- Cookie attributes (httpOnly, secure, sameSite)
- Cookie security
- Where cookies are stored
- Complete examples

### 3. Local Storage & Session Storage
- What is Local Storage
- What is Session Storage
- Differences between them
- How to use them
- Where they are stored
- Security considerations
- When to use each

### 4. Tokens & Bearer Token
- What are tokens
- What is Bearer Token
- Why Bearer Token
- How Bearer Token works
- Token structure
- Token storage options
- Token security
- Complete implementation

### 5. JWT Deep Dive
- What is JWT
- JWT structure (header.payload.signature)
- How JWT works
- Creating JWT
- Verifying JWT
- JWT payload/claims
- JWT security
- Refresh tokens
- Complete implementation

### 6. Session-Based Authentication
- What is session-based auth
- How sessions work
- Server-side sessions
- Session storage options (Memory, MongoDB, Redis)
- Session vs Token comparison
- Implementation
- Session security

### 7. Auth Middlewares
- What are auth middlewares
- Basic auth middleware
- JWT auth middleware
- Session auth middleware
- Role-based middleware
- Permission-based middleware
- Optional auth middleware
- Multi-strategy middleware

### 8. Complete Auth System
- Production-ready authentication system
- Combines all concepts
- Registration, login, logout
- JWT + Refresh tokens
- Session support
- Multi-strategy authentication

### 9. Comparison Guide
- Authentication methods comparison
- Storage comparison
- Token vs Session
- Bearer token explanation
- Decision tree
- Security best practices

## Advance Folder

### 1. OAuth
- What is OAuth
- OAuth flow
- OAuth roles
- Authorization Code Flow
- Client Credentials Flow
- Google OAuth implementation
- Manual OAuth implementation

### 2. SSO (Single Sign-On)
- What is SSO
- How SSO works
- SSO protocols (SAML, OIDC, CAS)
- OpenID Connect implementation
- Custom SSO implementation

### 3. SSH Keys & Public/Private Key Auth
- What are SSH keys
- Public/Private key cryptography
- How SSH keys work
- Generating SSH keys
- Using SSH keys for authentication
- RSA vs Ed25519
- Key-based API authentication

## Installation

```bash
# Core packages
npm install express jsonwebtoken bcrypt

# Session management
npm install express-session connect-mongo

# Cookie parsing
npm install cookie-parser

# OAuth
npm install passport passport-google-oauth20

# Database
npm install mongoose
```

## Learning Path

### For Beginners:
1. Start with `01-what-is-authentication.js`
2. Learn storage: `02-cookies`, `03-local-storage`
3. Understand tokens: `04-tokens-bearer-token`
4. Master JWT: `05-jwt-deep-dive`
5. Learn sessions: `06-session-based-authentication`
6. Implement middlewares: `07-auth-middlewares`
7. Build complete system: `08-complete-auth-system`
8. Compare methods: `09-comparison-guide`

### For Advanced:
1. OAuth integration: `advance/01-oauth.js`
2. SSO implementation: `advance/02-sso-single-sign-on.js`
3. SSH keys: `advance/03-ssh-keys-public-private.js`

## Key Concepts Covered

✅ What is Authentication & Why
✅ Cookies (deep dive with all attributes)
✅ Local Storage & Session Storage
✅ Tokens & Bearer Token (what, why, how)
✅ JWT (complete structure and implementation)
✅ Session-based Authentication
✅ Authentication Middlewares
✅ OAuth 2.0
✅ SSO (Single Sign-On)
✅ SSH Keys & Public/Private Key Auth
✅ Complete Production-Ready System

## Important Topics Explained

### Bearer Token
- What "Bearer" means
- Why it's called "Bearer"
- Format: `Authorization: Bearer <token>`
- OAuth 2.0 standard

### Storage Options
- HttpOnly Cookies (most secure)
- Memory (fastest, most secure for SPAs)
- Local Storage (convenient but vulnerable)
- Session Storage (temporary)
- Where each is stored
- When to use each

### Security
- HTTPS requirement
- Token expiration
- Refresh tokens
- Token revocation
- Secure cookie flags
- XSS protection
- CSRF protection

## Diagrams Included

- Authentication flow diagrams
- Cookie flow diagrams
- Token flow diagrams
- JWT structure diagrams
- Session flow diagrams
- OAuth flow diagrams
- SSO flow diagrams
- Comparison tables

All files include detailed explanations, code examples, and best practices!