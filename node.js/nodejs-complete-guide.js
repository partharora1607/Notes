/**
 * ============================================
 * NODE.JS - COMPLETE GUIDE
 * ============================================
 * 
 * A comprehensive guide covering Node.js from basics to advanced topics.
 * Perfect for understanding what Node.js is, why it exists, how it works,
 * and how to use it effectively.
 */

console.log('=== NODE.JS COMPLETE GUIDE ===\n');

// ============================================
// PART 1: WHAT IS NODE.JS?
// ============================================

/**
 * NODE.JS DEFINITION
 * 
 * Node.js is an open-source, cross-platform JavaScript runtime environment
 * that allows you to run JavaScript on the server-side (outside the browser).
 * 
 * Key Points:
 * - Built on Chrome's V8 JavaScript engine
 * - Uses event-driven, non-blocking I/O model
 * - Single-threaded with event loop
 * - Perfect for building scalable network applications
 * - JavaScript everywhere (frontend + backend)
 */

console.log('--- What is Node.js? ---\n');

/**
 * TECHNICAL DEFINITION:
 * 
 * Node.js = V8 Engine + C++ Libraries + JavaScript API
 * 
 * Components:
 * 1. V8 Engine: Compiles JavaScript to machine code
 * 2. LibUV: Handles async I/O operations
 * 3. C++ Bindings: Connect JavaScript to system resources
 * 4. JavaScript API: Provides modules and functions
 */

/**
 * BEFORE NODE.JS:
 * 
 * JavaScript was only for browsers
 * - Frontend development only
 * - Client-side scripting
 * - No server-side capabilities
 * 
 * AFTER NODE.JS:
 * 
 * JavaScript everywhere
 * - Frontend (browser)
 * - Backend (server)
 * - Desktop apps (Electron)
 * - Mobile apps (React Native)
 * - IoT devices
 */

// ============================================
// PART 2: WHY NODE.JS?
// ============================================

console.log('--- Why Node.js? ---\n');

/**
 * ADVANTAGES OF NODE.JS
 */

// 1. JavaScript Everywhere
/**
 * ✅ Single Language
 * - Use JavaScript for both frontend and backend
 * - Share code between client and server
 * - Easier for full-stack developers
 */

// 2. Fast & Scalable
/**
 * ✅ Non-blocking I/O
 * - Handles thousands of concurrent connections
 * - Event-driven architecture
 * - Perfect for real-time applications
 */

// 3. Rich Ecosystem
/**
 * ✅ NPM (Node Package Manager)
 * - Largest package ecosystem
 * - Millions of packages available
 * - Easy to find and use libraries
 */

// 4. Active Community
/**
 * ✅ Large Community
 * - Active development
 * - Lots of tutorials and resources
 * - Great support
 */

// 5. Perfect for I/O-Intensive Apps
/**
 * ✅ Ideal Use Cases:
 * - Web servers
 * - APIs
 * - Real-time applications (chat, gaming)
 * - Streaming applications
 * - Microservices
 */

/**
 * WHEN TO USE NODE.JS:
 * 
 * ✅ Good For:
 * - Real-time applications (chat, collaboration tools)
 * - RESTful APIs
 * - Microservices
 * - Data streaming
 * - I/O-intensive applications
 * - Single Page Applications (SPAs)
 * - Serverless functions
 * 
 * ❌ Not Ideal For:
 * - CPU-intensive tasks (image processing, video encoding)
 * - Heavy computational work
 * - Applications requiring multi-threading
 */

// ============================================
// PART 3: HISTORY OF NODE.JS
// ============================================

console.log('--- History of Node.js ---\n');

/**
 * NODE.JS TIMELINE
 * 
 * ============================================
 * 2009 - THE BEGINNING
 * ============================================
 * 
 * 📅 May 2009
 * 👤 Created by: Ryan Dahl
 * 🎯 Goal: Build scalable network applications
 * 📝 First Release: Node.js v0.0.1
 * 
 * Key Features:
 * - JavaScript on server
 * - Event-driven I/O
 * - Non-blocking operations
 * 
 * ============================================
 * 2010 - EARLY ADOPTION
 * ============================================
 * 
 * 📅 January 2010
 * 📦 NPM (Node Package Manager) introduced
 * 👤 Created by: Isaac Schlueter
 * 
 * 📅 December 2010
 * 📝 Node.js v0.2.0
 * - Windows support added
 * - Better stability
 * 
 * ============================================
 * 2011 - GROWTH PHASE
 * ============================================
 * 
 * 📅 July 2011
 * 📝 Node.js v0.4.0
 * - Stable API
 * - Better performance
 * 
 * 📅 November 2011
 * 📝 Node.js v0.6.0
 * - Cluster module
 * - Better Windows support
 * 
 * ============================================
 * 2012 - ENTERPRISE ADOPTION
 * ============================================
 * 
 * 📅 June 2012
 * 📝 Node.js v0.8.0
 * - Better stability
 * - Performance improvements
 * 
 * 🏢 Companies adopting:
 * - LinkedIn
 * - PayPal
 * - Netflix
 * - Uber
 * 
 * ============================================
 * 2013 - MATURITY
 * ============================================
 * 
 * 📅 March 2013
 * 📝 Node.js v0.10.0
 * - Streams 2.0
 * - Better error handling
 * 
 * 📅 December 2013
 * 📝 Node.js v0.11.0
 * - Generators support
 * - Better async/await
 * 
 * ============================================
 * 2014 - FORK & CONTROVERSY
 * ============================================
 * 
 * 📅 December 2014
 * ⚠️ io.js fork created
 * 👤 Created by: Fedor Indutny
 * 🎯 Goal: Faster development, ES6 support
 * 
 * Reasons for fork:
 * - Disagreement on governance
 * - Need for faster releases
 * - ES6 features support
 * 
 * ============================================
 * 2015 - RECONCILIATION
 * ============================================
 * 
 * 📅 September 2015
 * 🤝 Node.js and io.js merge
 * 📝 Node.js v4.0.0 (first LTS)
 * - Combined best of both
 * - Long Term Support (LTS) releases
 * - Better ES6 support
 * 
 * 📅 October 2015
 * 📝 Node.js Foundation created
 * - Open governance
 * - Community-driven
 * 
 * ============================================
 * 2016-2017 - STABILITY
 * ============================================
 * 
 * 📅 April 2016
 * 📝 Node.js v6.0.0 (LTS)
 * - Better performance
 * - More ES6 features
 * 
 * 📅 October 2017
 * 📝 Node.js v8.0.0 (LTS)
 * - Async/await support
 * - Better performance
 * - N-API for native modules
 * 
 * ============================================
 * 2018-2019 - MODERN FEATURES
 * ============================================
 * 
 * 📅 October 2018
 * 📝 Node.js v10.0.0 (LTS)
 * - Better HTTP/2 support
 * - Improved security
 * 
 * 📅 April 2019
 * 📝 Node.js v12.0.0 (LTS)
 * - Better performance
 * - Improved async_hooks
 * - Better error handling
 * 
 * ============================================
 * 2020-2021 - PERFORMANCE & SECURITY
 * ============================================
 * 
 * 📅 October 2020
 * 📝 Node.js v14.0.0 (LTS)
 * - Optional chaining
 * - Nullish coalescing
 * - Better diagnostics
 * 
 * 📅 April 2021
 * 📝 Node.js v16.0.0 (LTS)
 * - V8 9.0
 * - npm 7
 * - Better performance
 * 
 * ============================================
 * 2022-PRESENT - CONTINUED EVOLUTION
 * ============================================
 * 
 * 📅 October 2022
 * 📝 Node.js v18.0.0 (LTS)
 * - Fetch API (experimental)
 * - Test runner
 * - Better performance
 * 
 * 📅 April 2023
 * 📝 Node.js v20.0.0 (LTS)
 * - Permission Model
 * - Test runner stable
 * - Better performance
 * 
 * 📅 October 2023
 * 📝 Node.js v21.0.0 (Current)
 * - Latest features
 * - Performance improvements
 */

/**
 * VERSION RELEASE CYCLE
 * 
 * Node.js follows a predictable release schedule:
 * 
 * ┌─────────────────────────────────────────┐
 * │  Release Schedule                       │
 * ├─────────────────────────────────────────┤
 * │                                         │
 * │  Current (Latest)                       │
 * │  ↓                                      │
 * │  Every 6 months                         │
 * │  ↓                                      │
 * │  LTS (Long Term Support)                │
 * │  ↓                                      │
 * │  Supported for 30 months                │
 * │  ↓                                      │
 * │  Maintenance (Security fixes only)       │
 * │  ↓                                      │
 * │  End of Life                            │
 * │                                         │
 * └─────────────────────────────────────────┘
 * 
 * LTS Versions:
 * - Even-numbered major versions (v14, v16, v18, v20)
 * - Supported for 30 months
 * - Recommended for production
 */

// ============================================
// PART 4: INTERNAL WORKING - DEEP DIVE
// ============================================

console.log('--- Internal Working of Node.js ---\n');

/**
 * NODE.JS ARCHITECTURE
 * 
 * ┌─────────────────────────────────────────┐
 * │         JavaScript Application          │
 * └─────────────────┬───────────────────────┘
 *                   │
 * ┌─────────────────▼───────────────────────┐
 * │         Node.js Core Modules            │
 * │  (fs, http, path, crypto, etc.)        │
 * └─────────────────┬───────────────────────┘
 *                   │
 *         ┌─────────┴─────────┐
 *         │                   │
 * ┌───────▼────────┐  ┌──────▼──────────┐
 * │   V8 Engine    │  │   LibUV          │
 * │                │  │                  │
 * │ - Compiles JS  │  │ - Event Loop    │
 * │ - Executes JS  │  │ - Thread Pool   │
 * │ - Memory Mgmt  │  │ - Async I/O     │
 * └────────────────┘  └─────────────────┘
 *         │                   │
 *         └─────────┬─────────┘
 *                   │
 * ┌─────────────────▼───────────────────────┐
 * │         Operating System                 │
 * └───────────────────────────────────────────┘
 */

/**
 * COMPONENT 1: V8 ENGINE
 * 
 * What is V8?
 * - JavaScript engine developed by Google
 * - Used in Chrome browser
 * - Compiles JavaScript to machine code
 * 
 * How it works:
 * 1. Parses JavaScript code
 * 2. Creates Abstract Syntax Tree (AST)
 * 3. Compiles to machine code
 * 4. Executes the code
 * 5. Optimizes frequently used code
 * 
 * Features:
 * - Just-In-Time (JIT) compilation
 * - Garbage collection
 * - Memory management
 * - Fast execution
 */

/**
 * COMPONENT 2: LIBUV
 * 
 * What is LibUV?
 * - C library for asynchronous I/O
 * - Provides event loop
 * - Handles file system, DNS, network, etc.
 * 
 * Key Features:
 * - Event Loop: Manages async operations
 * - Thread Pool: Handles CPU-intensive tasks
 * - Async I/O: Non-blocking operations
 * - Cross-platform: Works on Windows, Linux, macOS
 */

/**
 * EVENT LOOP - DEEP DIVE
 * 
 * The Event Loop is the heart of Node.js
 * It allows Node.js to perform non-blocking I/O operations
 * 
 * EVENT LOOP PHASES:
 * 
 * ┌─────────────────────────────────────────┐
 * │         Event Loop Phases               │
 * ├─────────────────────────────────────────┤
 * │                                         │
 * │  1. Timer Phase                        │
 * │     - setTimeout()                      │
 * │     - setInterval()                     │
 * │                                         │
 * │  2. Pending Callbacks                   │
 * │     - Deferred I/O callbacks            │
 * │                                         │
 * │  3. Idle, Prepare                       │
 * │     - Internal use                      │
 * │                                         │
 * │  4. Poll Phase                         │
 * │     - Fetch new I/O events              │
 * │     - Execute I/O callbacks            │
 * │                                         │
 * │  5. Check Phase                        │
 * │     - setImmediate() callbacks          │
 * │                                         │
 * │  6. Close Callbacks                    │
 * │     - socket.on('close')               │
 * │                                         │
 * │  → Process.nextTick() (between phases)  │
 * │  → Promise callbacks (microtasks)      │
 * │                                         │
 * └─────────────────────────────────────────┘
 */

// Example: Event Loop in Action
console.log('Event Loop Example:');

console.log('1. Start');

setTimeout(() => {
  console.log('2. setTimeout (Timer Phase)');
}, 0);

setImmediate(() => {
  console.log('3. setImmediate (Check Phase)');
});

process.nextTick(() => {
  console.log('4. process.nextTick (Highest Priority)');
});

Promise.resolve().then(() => {
  console.log('5. Promise (Microtask)');
});

console.log('6. End');

/**
 * Output Order:
 * 1. Start
 * 6. End
 * 4. process.nextTick (Highest Priority)
 * 5. Promise (Microtask)
 * 2. setTimeout (Timer Phase)
 * 3. setImmediate (Check Phase)
 */

/**
 * THREAD POOL
 * 
 * Node.js uses a thread pool for:
 * - File system operations (fs module)
 * - DNS lookups (dns module)
 * - Crypto operations (crypto module)
 * - Zlib compression (zlib module)
 * 
 * Default: 4 threads
 * Can be changed: UV_THREADPOOL_SIZE environment variable
 * 
 * Why Thread Pool?
 * - Some operations are blocking
 * - Thread pool prevents blocking event loop
 * - Allows concurrent operations
 */

/**
 * NON-BLOCKING I/O
 * 
 * Traditional (Blocking):
 * ┌─────────┐
 * │ Request │
 * └────┬────┘
 *      │
 *      ▼
 * ┌─────────┐
 * │  Wait   │ ← Blocks here
 * └────┬────┘
 *      │
 *      ▼
 * ┌─────────┐
 * │ Response│
 * └─────────┘
 * 
 * Node.js (Non-Blocking):
 * ┌─────────┐
 * │ Request │
 * └────┬────┘
 *      │
 *      ▼
 * ┌─────────┐     ┌─────────┐
 * │ Register│────▶│  Do    │
 * │ Callback│     │  Other │
 * └─────────┘     │  Work  │
 *      │          └─────────┘
 *      │
 *      ▼
 * ┌─────────┐
 * │ Response│
 * └─────────┘
 */

// Example: Blocking vs Non-Blocking
console.log('\n--- Blocking vs Non-Blocking ---\n');

// Blocking (Synchronous)
const fs = require('fs');
console.log('1. Before blocking read');
const data = fs.readFileSync('file.txt', 'utf8');  // Blocks here
console.log('2. After blocking read');
console.log('3. Data:', data);

// Non-Blocking (Asynchronous)
console.log('1. Before non-blocking read');
fs.readFile('file.txt', 'utf8', (err, data) => {
  console.log('2. Inside callback');
  console.log('3. Data:', data);
});
console.log('4. After non-blocking read (doesn\'t wait)');

/**
 * Output for Non-Blocking:
 * 1. Before non-blocking read
 * 4. After non-blocking read (doesn't wait)
 * 2. Inside callback
 * 3. Data: [file content]
 */

// ============================================
// PART 5: IMPORTANT MODULES
// ============================================

console.log('\n--- Important Node.js Modules ---\n');

/**
 * BUILT-IN CORE MODULES
 * 
 * These come with Node.js - no installation needed
 */

// 1. FS (File System)
/**
 * File System Module
 * 
 * Purpose: Interact with file system
 * 
 * Common Methods:
 * - fs.readFile() - Read file asynchronously
 * - fs.readFileSync() - Read file synchronously
 * - fs.writeFile() - Write file asynchronously
 * - fs.writeFileSync() - Write file synchronously
 * - fs.appendFile() - Append to file
 * - fs.unlink() - Delete file
 * - fs.mkdir() - Create directory
 * - fs.readdir() - Read directory
 * - fs.stat() - Get file stats
 */
const fs = require('fs');

// Read file
fs.readFile('example.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error:', err);
    return;
  }
  console.log('File content:', data);
});

// Write file
fs.writeFile('output.txt', 'Hello Node.js', (err) => {
  if (err) {
    console.error('Error:', err);
    return;
  }
  console.log('File written successfully');
});

// 2. HTTP
/**
 * HTTP Module
 * 
 * Purpose: Create HTTP servers and clients
 * 
 * Common Methods:
 * - http.createServer() - Create HTTP server
 * - http.request() - Make HTTP request
 * - http.get() - Make GET request
 */
const http = require('http');

// Create HTTP server
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello Node.js!');
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

// 3. PATH
/**
 * Path Module
 * 
 * Purpose: Handle file and directory paths
 * 
 * Common Methods:
 * - path.join() - Join path segments
 * - path.resolve() - Resolve absolute path
 * - path.dirname() - Get directory name
 * - path.basename() - Get filename
 * - path.extname() - Get file extension
 * - path.parse() - Parse path into parts
 */
const path = require('path');

const filePath = path.join(__dirname, 'files', 'data.txt');
console.log('File path:', filePath);

const absolutePath = path.resolve('files', 'data.txt');
console.log('Absolute path:', absolutePath);

const ext = path.extname('file.txt');
console.log('Extension:', ext);  // .txt

// 4. URL
/**
 * URL Module
 * 
 * Purpose: Parse and format URLs
 * 
 * Common Methods:
 * - url.parse() - Parse URL string
 * - url.format() - Format URL object
 * - new URL() - Create URL object
 */
const url = require('url');

const urlString = 'https://example.com/path?query=value#hash';
const parsedUrl = new URL(urlString);
console.log('Protocol:', parsedUrl.protocol);  // https:
console.log('Host:', parsedUrl.host);          // example.com
console.log('Path:', parsedUrl.pathname);      // /path
console.log('Query:', parsedUrl.search);       // ?query=value

// 5. QUERYSTRING
/**
 * QueryString Module
 * 
 * Purpose: Parse and format query strings
 * 
 * Common Methods:
 * - querystring.parse() - Parse query string
 * - querystring.stringify() - Create query string
 */
const querystring = require('querystring');

const query = 'name=John&age=30';
const parsed = querystring.parse(query);
console.log('Parsed:', parsed);  // { name: 'John', age: '30' }

const stringified = querystring.stringify({ name: 'John', age: 30 });
console.log('Stringified:', stringified);  // name=John&age=30

// 6. CRYPTO
/**
 * Crypto Module
 * 
 * Purpose: Cryptographic functionality
 * 
 * Common Methods:
 * - crypto.createHash() - Create hash
 * - crypto.createHmac() - Create HMAC
 * - crypto.randomBytes() - Generate random bytes
 * - crypto.createCipher() - Encrypt data
 * - crypto.createDecipher() - Decrypt data
 */
const crypto = require('crypto');

// Create hash
const hash = crypto.createHash('sha256').update('Hello').digest('hex');
console.log('Hash:', hash);

// Generate random bytes
const randomBytes = crypto.randomBytes(16);
console.log('Random bytes:', randomBytes.toString('hex'));

// 7. STREAM
/**
 * Stream Module
 * 
 * Purpose: Handle streaming data
 * 
 * Types:
 * - Readable - Read data
 * - Writable - Write data
 * - Duplex - Read and write
 * - Transform - Transform data
 */
const stream = require('stream');

// Create readable stream
const readable = new stream.Readable({
  read() {
    this.push('Hello ');
    this.push('Node.js');
    this.push(null);  // End stream
  }
});

readable.on('data', (chunk) => {
  console.log('Chunk:', chunk.toString());
});

// 8. EVENTS
/**
 * Events Module
 * 
 * Purpose: Handle events (EventEmitter)
 * 
 * Common Methods:
 * - emitter.on() - Listen to event
 * - emitter.emit() - Emit event
 * - emitter.once() - Listen once
 * - emitter.removeListener() - Remove listener
 */
const EventEmitter = require('events');

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

myEmitter.on('event', () => {
  console.log('Event occurred!');
});

myEmitter.emit('event');  // Triggers the event

// 9. UTIL
/**
 * Util Module
 * 
 * Purpose: Utility functions
 * 
 * Common Methods:
 * - util.promisify() - Convert callback to promise
 * - util.inherits() - Inherit from another constructor
 * - util.inspect() - Inspect object
 */
const util = require('util');

// Promisify callback function
const readFilePromise = util.promisify(fs.readFile);

readFilePromise('file.txt', 'utf8')
  .then(data => console.log('Data:', data))
  .catch(err => console.error('Error:', err));

// 10. OS
/**
 * OS Module
 * 
 * Purpose: Operating system information
 * 
 * Common Methods:
 * - os.platform() - Get platform
 * - os.arch() - Get architecture
 * - os.cpus() - Get CPU info
 * - os.totalmem() - Total memory
 * - os.freemem() - Free memory
 * - os.hostname() - Hostname
 */
const os = require('os');

console.log('Platform:', os.platform());
console.log('Architecture:', os.arch());
console.log('CPUs:', os.cpus().length);
console.log('Total Memory:', os.totalmem());
console.log('Free Memory:', os.freemem());

// 11. BUFFER
/**
 * Buffer Module
 * 
 * Purpose: Handle binary data
 * 
 * Common Methods:
 * - Buffer.from() - Create buffer from data
 * - Buffer.alloc() - Allocate buffer
 * - buffer.toString() - Convert to string
 * - buffer.length - Buffer length
 */
const buffer = Buffer.from('Hello Node.js');
console.log('Buffer:', buffer);
console.log('String:', buffer.toString());

// 12. PROCESS
/**
 * Process Module
 * 
 * Purpose: Process information and control
 * 
 * Common Properties/Methods:
 * - process.argv - Command line arguments
 * - process.env - Environment variables
 * - process.cwd() - Current working directory
 * - process.exit() - Exit process
 * - process.on() - Listen to process events
 */
console.log('Arguments:', process.argv);
console.log('Environment:', process.env.NODE_ENV);
console.log('Working Directory:', process.cwd());

/**
 * COMMONLY USED THIRD-PARTY MODULES
 * 
 * These need to be installed via npm
 */

// 1. Express.js
/**
 * Express - Web framework
 * 
 * npm install express
 * 
 * Most popular Node.js framework
 * - Routing
 * - Middleware
 * - Template engines
 * - RESTful APIs
 */

// 2. Socket.io
/**
 * Socket.io - Real-time communication
 * 
 * npm install socket.io
 * 
 * - WebSocket support
 * - Real-time apps
 * - Chat applications
 */

// 3. Mongoose
/**
 * Mongoose - MongoDB ODM
 * 
 * npm install mongoose
 * 
 * - MongoDB object modeling
 * - Schema validation
 * - Easy database operations
 */

// 4. Axios
/**
 * Axios - HTTP client
 * 
 * npm install axios
 * 
 * - Make HTTP requests
 * - Promise-based
 * - Better than built-in http module
 */

// 5. Dotenv
/**
 * Dotenv - Environment variables
 * 
 * npm install dotenv
 * 
 * - Load .env files
 * - Manage environment variables
 */

// 6. Nodemon
/**
 * Nodemon - Development tool
 * 
 * npm install -g nodemon
 * 
 * - Auto-restart on file changes
 * - Development convenience
 */

// 7. JWT (jsonwebtoken)
/**
 * JWT - JSON Web Tokens
 * 
 * npm install jsonwebtoken
 * 
 * - Authentication
 * - Secure token generation
 */

// 8. Bcrypt
/**
 * Bcrypt - Password hashing
 * 
 * npm install bcrypt
 * 
 * - Hash passwords
 * - Secure password storage
 */

// 9. CORS
/**
 * CORS - Cross-Origin Resource Sharing
 * 
 * npm install cors
 * 
 * - Handle CORS
 * - Enable cross-origin requests
 */

// 10. Helmet
/**
 * Helmet - Security
 * 
 * npm install helmet
 * 
 * - Security headers
 * - Protect against common vulnerabilities
 */

// ============================================
// PART 6: ADDITIONAL TOPICS
// ============================================

console.log('\n--- Additional Topics ---\n');

/**
 * NPM (Node Package Manager)
 * 
 * What is NPM?
 * - Package manager for Node.js
 * - Largest software registry
 * - Manages dependencies
 * 
 * Common Commands:
 * - npm init - Initialize project
 * - npm install <package> - Install package
 * - npm install -g <package> - Install globally
 * - npm uninstall <package> - Uninstall package
 * - npm update - Update packages
 * - npm list - List installed packages
 * - npm search <package> - Search packages
 * - npm publish - Publish package
 */

/**
 * PACKAGE.JSON
 * 
 * Configuration file for Node.js projects
 * 
 * Contains:
 * - Project metadata
 * - Dependencies
 * - Scripts
 * - Version
 * - Author
 * 
 * Example:
 * {
 *   "name": "my-app",
 *   "version": "1.0.0",
 *   "description": "My Node.js app",
 *   "main": "index.js",
 *   "scripts": {
 *     "start": "node index.js",
 *     "dev": "nodemon index.js"
 *   },
 *   "dependencies": {
 *     "express": "^4.18.0"
 *   },
 *   "devDependencies": {
 *     "nodemon": "^2.0.0"
 *   }
 * }
 */

/**
 * NODE.JS BEST PRACTICES
 * 
 * 1. Use async/await instead of callbacks
 * 2. Handle errors properly (try-catch)
 * 3. Use environment variables (.env)
 * 4. Implement proper logging
 * 5. Use process managers (PM2)
 * 6. Implement security best practices
 * 7. Use TypeScript for large projects
 * 8. Write tests
 * 9. Use linters (ESLint)
 * 10. Follow RESTful API conventions
 */

/**
 * NODE.JS VS OTHER TECHNOLOGIES
 * 
 * Node.js vs Python:
 * - Node.js: Better for I/O-intensive, real-time apps
 * - Python: Better for data science, ML, CPU-intensive
 * 
 * Node.js vs Java:
 * - Node.js: Faster development, JavaScript
 * - Java: More mature, better for enterprise
 * 
 * Node.js vs PHP:
 * - Node.js: Non-blocking, modern, scalable
 * - PHP: Traditional, easier for beginners
 */

/**
 * NODE.JS USE CASES
 * 
 * 1. Web Applications
 *    - RESTful APIs
 *    - Server-side rendering
 *    - Microservices
 * 
 * 2. Real-time Applications
 *    - Chat applications
 *    - Gaming servers
 *    - Collaboration tools
 * 
 * 3. Data Streaming
 *    - Video streaming
 *    - File processing
 *    - Real-time analytics
 * 
 * 4. Command Line Tools
 *    - Build tools
 *    - Automation scripts
 *    - Development tools
 * 
 * 5. Desktop Applications
 *    - Electron apps
 *    - Cross-platform apps
 */

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Node.js allows JavaScript to run on server
 * 2. Built on V8 engine and LibUV
 * 3. Event-driven, non-blocking I/O model
 * 4. Perfect for I/O-intensive applications
 * 5. Large ecosystem (NPM)
 * 6. Single-threaded with event loop
 * 7. Great for real-time applications
 * 8. JavaScript everywhere (frontend + backend)
 * 
 * IMPORTANT MODULES:
 * - fs: File system operations
 * - http: HTTP server/client
 * - path: Path manipulation
 * - url: URL parsing
 * - crypto: Cryptography
 * - stream: Data streaming
 * - events: Event handling
 * 
 * WHEN TO USE:
 * ✅ Real-time apps
 * ✅ RESTful APIs
 * ✅ Microservices
 * ✅ I/O-intensive tasks
 * 
 * WHEN NOT TO USE:
 * ❌ CPU-intensive tasks
 * ❌ Heavy computations
 * ❌ Image/video processing
 */