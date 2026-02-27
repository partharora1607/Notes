# Authentication Basics - Complete Guide

This folder contains fundamental authentication concepts and implementations.

## Files Overview

1. **01-what-is-authentication.js** - What is auth, why auth, how it works, types
2. **02-cookies-deep-dive.js** - Cookies explained, storage, security, examples
3. **03-local-storage-session-storage.js** - Browser storage, when to use, security
4. **04-tokens-bearer-token.js** - What are tokens, bearer token explained, implementation
5. **05-jwt-deep-dive.js** - JWT structure, creation, verification, security
6. **06-session-based-authentication.js** - Session auth, storage options, implementation
7. **07-auth-middlewares.js** - Auth middlewares, role-based, permission-based

## Installation

```bash
# Core packages
npm install express jsonwebtoken bcrypt

# Session management
npm install express-session connect-mongo

# Cookie parsing
npm install cookie-parser
```

## Topics Covered

✅ What is Authentication & Why it's needed
✅ Cookies - Deep dive (storage, security, attributes)
✅ Local Storage & Session Storage
✅ Tokens & Bearer Token (what, why, how)
✅ JWT - Complete deep dive
✅ Session-based Authentication
✅ Authentication Middlewares

## Learning Path

1. Start with 01-what-is-authentication.js
2. Learn about storage: 02-cookies, 03-local-storage
3. Understand tokens: 04-tokens-bearer-token
4. Master JWT: 05-jwt-deep-dive
5. Learn sessions: 06-session-based-authentication
6. Implement middlewares: 07-auth-middlewares

## Next Steps

After completing basics, move to the `advance` folder for:
- OAuth integration
- SSO implementation
- SSH keys authentication
- Advanced patterns