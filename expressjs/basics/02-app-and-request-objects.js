/**
 * ============================================
 * APPLICATION & REQUEST/RESPONSE OBJECTS
 * ============================================
 * 
 * 1. app object
 * 2. req (request) object
 * 3. res (response) object
 * 4. Common properties and methods
 */

const express = require('express');
const app = express();

// ============================================
// 1. APP OBJECT
// ============================================

/**
 * The app object is the Express application instance.
 * It has methods for:
 * - Routing (app.get, app.post, etc.)
 * - Configuring middleware (app.use)
 * - Settings (app.set, app.get)
 */

// App Settings
app.set('view engine', 'ejs');        // Set view engine
app.set('views', './views');          // Set views directory
app.set('port', 3000);                // Custom setting

// Get setting
const port = app.get('port');
console.log('Port:', port);

// ============================================
// 2. REQUEST (req) OBJECT
// ============================================

/**
 * The req object represents the HTTP request.
 * It contains properties and methods for:
 * - Request parameters
 * - Query strings
 * - Request body
 * - Headers
 * - HTTP method
 * - URL information
 */

// req.params - Route parameters
app.get('/users/:id', (req, res) => {
  const userId = req.params.id;
  console.log('User ID:', userId);
  res.json({ userId: userId });
});

// Multiple params
app.get('/users/:userId/posts/:postId', (req, res) => {
  console.log('User ID:', req.params.userId);
  console.log('Post ID:', req.params.postId);
  res.json({
    userId: req.params.userId,
    postId: req.params.postId
  });
});

// req.query - Query parameters
app.get('/search', (req, res) => {
  // URL: /search?q=express&page=1&limit=10
  const query = req.query.q;        // 'express'
  const page = req.query.page;      // '1'
  const limit = req.query.limit;    // '10'
  
  console.log('Query:', query);
  console.log('Page:', page);
  console.log('Limit:', limit);
  
  res.json({
    query: query,
    page: page,
    limit: limit
  });
});

// req.body - Request body (needs middleware)
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse form data

app.post('/users', (req, res) => {
  const name = req.body.name;
  const email = req.body.email;
  const age = req.body.age;
  
  console.log('Name:', name);
  console.log('Email:', email);
  console.log('Age:', age);
  
  res.json({
    message: 'User created',
    user: { name, email, age }
  });
});

// req.headers - Request headers
app.get('/headers', (req, res) => {
  const userAgent = req.headers['user-agent'];
  const contentType = req.headers['content-type'];
  const authorization = req.headers['authorization'];
  
  console.log('User Agent:', userAgent);
  console.log('Content Type:', contentType);
  console.log('Authorization:', authorization);
  
  res.json({
    userAgent: userAgent,
    contentType: contentType,
    authorization: authorization
  });
});

// req.method - HTTP method
app.use((req, res, next) => {
  console.log('Method:', req.method);
  console.log('URL:', req.url);
  next();
});

// req.url - Request URL
app.get('/current-url', (req, res) => {
  res.json({
    url: req.url,
    originalUrl: req.originalUrl,
    path: req.path,
    baseUrl: req.baseUrl
  });
});

// req.protocol - HTTP protocol
app.get('/protocol', (req, res) => {
  res.json({
    protocol: req.protocol,        // 'http' or 'https'
    secure: req.secure,            // true if HTTPS
    hostname: req.hostname,        // 'localhost'
    ip: req.ip,                    // Client IP
    ips: req.ips                   // Proxy IPs
  });
});

// req.cookies - Cookies (needs cookie-parser)
// const cookieParser = require('cookie-parser');
// app.use(cookieParser());
// 
// app.get('/cookies', (req, res) => {
//   console.log('Cookies:', req.cookies);
//   res.json({ cookies: req.cookies });
// });

// req.file / req.files - File uploads (needs multer)
// const multer = require('multer');
// const upload = multer();
// 
// app.post('/upload', upload.single('file'), (req, res) => {
//   console.log('File:', req.file);
//   res.json({ message: 'File uploaded' });
// });

// ============================================
// 3. RESPONSE (res) OBJECT
// ============================================

/**
 * The res object represents the HTTP response.
 * It has methods for:
 * - Sending responses
 * - Setting status codes
 * - Setting headers
 * - Redirecting
 * - Rendering views
 */

// res.send() - Send response (auto-detects content type)
app.get('/send', (req, res) => {
  res.send('Hello World');                    // Text
  res.send({ message: 'Hello' });            // JSON
  res.send('<h1>Hello</h1>');                // HTML
});

// res.json() - Send JSON response
app.get('/json', (req, res) => {
  res.json({
    message: 'Success',
    data: { id: 1, name: 'John' }
  });
});

// res.status() - Set status code
app.get('/status', (req, res) => {
  res.status(200).json({ message: 'OK' });
  res.status(201).json({ message: 'Created' });
  res.status(404).json({ message: 'Not Found' });
  res.status(500).json({ message: 'Server Error' });
});

// res.end() - End response without data
app.get('/end', (req, res) => {
  res.status(204).end(); // No Content
});

// res.redirect() - Redirect to URL
app.get('/redirect', (req, res) => {
  res.redirect('/new-url');
  res.redirect(301, '/permanent-redirect');
  res.redirect('https://example.com');
});

// res.render() - Render view template
// app.get('/render', (req, res) => {
//   res.render('index', { title: 'Home', user: 'John' });
// });

// res.sendFile() - Send file
app.get('/file', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// res.download() - Download file
app.get('/download', (req, res) => {
  res.download(__dirname + '/files/document.pdf', 'document.pdf');
});

// res.set() / res.header() - Set response headers
app.get('/headers', (req, res) => {
  res.set('Content-Type', 'application/json');
  res.set('X-Custom-Header', 'custom-value');
  res.header('Cache-Control', 'no-cache');
  res.json({ message: 'Headers set' });
});

// res.cookie() - Set cookie
app.get('/set-cookie', (req, res) => {
  res.cookie('name', 'value', {
    maxAge: 900000,
    httpOnly: true,
    secure: true
  });
  res.json({ message: 'Cookie set' });
});

// res.clearCookie() - Clear cookie
app.get('/clear-cookie', (req, res) => {
  res.clearCookie('name');
  res.json({ message: 'Cookie cleared' });
});

// res.type() - Set Content-Type
app.get('/type', (req, res) => {
  res.type('json');      // application/json
  res.type('html');      // text/html
  res.type('text');      // text/plain
  res.send('Response');
});

// res.locals - Response local variables
app.use((req, res, next) => {
  res.locals.user = 'John';
  res.locals.isAuthenticated = true;
  next();
});

app.get('/locals', (req, res) => {
  res.json({
    user: res.locals.user,
    isAuthenticated: res.locals.isAuthenticated
  });
});

// ============================================
// COMPLETE EXAMPLE
// ============================================

const express2 = require('express');
const app2 = express2();

app2.use(express2.json());

// Example route using req and res
app2.post('/api/users/:id', (req, res) => {
  // Request data
  const userId = req.params.id;           // Route param
  const query = req.query.action;         // Query param
  const body = req.body;                  // Request body
  const token = req.headers.authorization; // Header
  
  // Process data
  console.log('User ID:', userId);
  console.log('Action:', query);
  console.log('Body:', body);
  console.log('Token:', token);
  
  // Response
  res.status(201).json({
    success: true,
    message: 'User updated',
    data: {
      id: userId,
      ...body
    }
  });
});

// ============================================
// SUMMARY
// ============================================

/**
 * REQUEST (req) OBJECT:
 * - req.params: Route parameters (:id)
 * - req.query: Query string (?key=value)
 * - req.body: Request body (needs middleware)
 * - req.headers: Request headers
 * - req.method: HTTP method (GET, POST, etc.)
 * - req.url: Request URL
 * - req.protocol: HTTP protocol
 * - req.ip: Client IP address
 * 
 * RESPONSE (res) OBJECT:
 * - res.send(): Send response
 * - res.json(): Send JSON
 * - res.status(): Set status code
 * - res.redirect(): Redirect
 * - res.render(): Render view
 * - res.sendFile(): Send file
 * - res.download(): Download file
 * - res.set(): Set headers
 * - res.cookie(): Set cookie
 * - res.locals: Local variables
 */