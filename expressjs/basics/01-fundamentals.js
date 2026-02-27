/**
 * ============================================
 * EXPRESS.JS FUNDAMENTALS
 * ============================================
 * 
 * 1. What is Express.js
 * 2. Why Express over plain Node.js HTTP
 * 3. Express app lifecycle
 * 4. Installing Express
 * 5. Creating a basic server
 * 6. app.listen() vs http.createServer()
 */

// ============================================
// 1. WHAT IS EXPRESS.JS?
// ============================================

/**
 * Express.js is a minimal and flexible Node.js web application framework
 * that provides a robust set of features for web and mobile applications.
 * 
 * Key Features:
 * - Fast, unopinionated, minimalist web framework
 * - Built on top of Node.js HTTP module
 * - Provides routing, middleware, template engines
 * - Makes building APIs and web apps easier
 * - Large ecosystem of middleware
 */

// ============================================
// 2. WHY EXPRESS OVER PLAIN NODE.JS HTTP?
// ============================================

/**
 * Plain Node.js HTTP:
 * - More boilerplate code
 * - Manual routing logic
 * - Manual middleware handling
 * - More verbose
 * 
 * Express.js:
 * - Less boilerplate
 * - Built-in routing
 * - Middleware support
 * - Cleaner, more readable code
 * - Large ecosystem
 */

// Example: Plain Node.js HTTP
const http = require('http');

const server = http.createServer((req, res) => {
  // Manual routing
  if (req.url === '/users' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ users: [] }));
  } else if (req.url === '/users' && req.method === 'POST') {
    // Manual body parsing needed
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'User created' }));
    });
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});

// Example: Express.js (Much Cleaner!)
const express = require('express');
const app = express();

app.use(express.json()); // Built-in middleware

app.get('/users', (req, res) => {
  res.json({ users: [] });
});

app.post('/users', (req, res) => {
  res.status(201).json({ message: 'User created' });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});

// ============================================
// 3. INSTALLING EXPRESS
// ============================================

/**
 * Installation Steps:
 * 
 * 1. Initialize npm project:
 *    npm init -y
 * 
 * 2. Install Express:
 *    npm install express
 * 
 * 3. For ES6 modules, add to package.json:
 *    "type": "module"
 * 
 * 4. Or use CommonJS (default):
 *    const express = require('express');
 */

// ============================================
// 4. CREATING A BASIC SERVER
// ============================================

// Method 1: CommonJS
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello Express!');
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

// Method 2: ES6 Modules
// import express from 'express';
// const app = express();
// 
// app.get('/', (req, res) => {
//   res.send('Hello Express!');
// });
// 
// app.listen(3000, () => {
//   console.log('Server running on http://localhost:3000');
// });

// ============================================
// 5. EXPRESS APP LIFECYCLE
// ============================================

/**
 * Express App Lifecycle:
 * 
 * 1. Import/Require Express
 *    const express = require('express');
 * 
 * 2. Create Express Application
 *    const app = express();
 * 
 * 3. Configure Middleware
 *    app.use(express.json());
 *    app.use(customMiddleware);
 * 
 * 4. Define Routes
 *    app.get('/path', handler);
 *    app.post('/path', handler);
 * 
 * 5. Start Server
 *    app.listen(port, callback);
 * 
 * 6. Handle Requests
 *    Request → Middleware → Route Handler → Response
 */

// Complete Example
const express = require('express');
const app = express();

// Step 1: Configure Middleware
app.use(express.json());

// Step 2: Define Routes
app.get('/', (req, res) => {
  res.send('Home Page');
});

app.get('/about', (req, res) => {
  res.send('About Page');
});

// Step 3: Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// ============================================
// 6. app.listen() vs http.createServer()
// ============================================

/**
 * app.listen() is a convenience method that:
 * - Creates HTTP server internally
 * - Binds to port
 * - Starts listening
 * 
 * Under the hood, Express uses http.createServer()
 */

// Express way (app.listen)
const express = require('express');
const app2 = express();

app2.get('/', (req, res) => {
  res.send('Express Server');
});

app2.listen(3000, () => {
  console.log('Server running on port 3000');
});

// Equivalent using http.createServer
const http = require('http');
const express2 = require('express');
const app3 = express2();

app3.get('/', (req, res) => {
  res.send('Express Server');
});

const server = http.createServer(app3);
server.listen(3000, () => {
  console.log('Server running on port 3000');
});

// When to use http.createServer:
// - Need more control over server
// - Want to use HTTPS
// - Need to attach to existing server

// HTTPS Example
const https = require('https');
const fs = require('fs');
const express3 = require('express');
const app4 = express3();

app4.get('/', (req, res) => {
  res.send('HTTPS Server');
});

const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem')
};

https.createServer(options, app4).listen(443, () => {
  console.log('HTTPS Server running on port 443');
});

// ============================================
// COMPLETE BASIC SERVER EXAMPLE
// ============================================

const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to Express.js',
    version: '1.0.0'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
});

/**
 * SUMMARY:
 * 
 * 1. Express.js = Web framework for Node.js
 * 2. Makes building APIs easier than plain HTTP
 * 3. Install: npm install express
 * 4. Create app: const app = express()
 * 5. Define routes: app.get(), app.post(), etc.
 * 6. Start server: app.listen(port, callback)
 * 7. app.listen() is convenience method over http.createServer()
 */