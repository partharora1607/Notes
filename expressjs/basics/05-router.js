/**
 * ============================================
 * EXPRESS ROUTER
 * ============================================
 * 
 * 1. Why Router is used
 * 2. Modular routing
 * 3. Route grouping
 * 4. Router-level middleware
 * 5. Exporting routers
 */

const express = require('express');
const router = express.Router();

// ============================================
// 1. WHY ROUTER IS USED
// ============================================

/**
 * express.Router() creates modular, mountable route handlers.
 * 
 * Benefits:
 * - Organize routes into separate files
 * - Create modular applications
 * - Reusable route handlers
 * - Better code organization
 * - Easier to maintain
 */

// Without Router (all in one file - messy)
const app = express();

app.get('/api/users', (req, res) => {
  res.json({ users: [] });
});

app.post('/api/users', (req, res) => {
  res.json({ message: 'User created' });
});

app.get('/api/posts', (req, res) => {
  res.json({ posts: [] });
});

// With Router (modular - clean)
const userRouter = express.Router();
const postRouter = express.Router();

userRouter.get('/', (req, res) => {
  res.json({ users: [] });
});

userRouter.post('/', (req, res) => {
  res.json({ message: 'User created' });
});

postRouter.get('/', (req, res) => {
  res.json({ posts: [] });
});

app.use('/api/users', userRouter);
app.use('/api/posts', postRouter);

// ============================================
// 2. CREATING A ROUTER
// ============================================

const myRouter = express.Router();

// Define routes on router
myRouter.get('/', (req, res) => {
  res.send('Router home');
});

myRouter.get('/about', (req, res) => {
  res.send('Router about');
});

// Mount router to app
app.use('/my', myRouter);
// Routes: /my/ and /my/about

// ============================================
// 3. MODULAR ROUTING
// ============================================

/**
 * Create separate router files for different resources
 */

// File: routes/users.js
const userRouter2 = express.Router();

userRouter2.get('/', (req, res) => {
  res.json({ users: [] });
});

userRouter2.get('/:id', (req, res) => {
  res.json({ id: req.params.id });
});

userRouter2.post('/', (req, res) => {
  res.json({ message: 'User created' });
});

module.exports = userRouter2;

// File: routes/posts.js
const postRouter2 = express.Router();

postRouter2.get('/', (req, res) => {
  res.json({ posts: [] });
});

postRouter2.get('/:id', (req, res) => {
  res.json({ id: req.params.id });
});

module.exports = postRouter2;

// File: app.js (main file)
const userRoutes = require('./routes/users');
const postRoutes = require('./routes/posts');

app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

// ============================================
// 4. ROUTE GROUPING
// ============================================

/**
 * Group related routes together
 */

// Group all user routes
const userRouter3 = express.Router();

userRouter3.get('/', (req, res) => {
  res.json({ users: [] });
});

userRouter3.get('/:id', (req, res) => {
  res.json({ id: req.params.id });
});

userRouter3.post('/', (req, res) => {
  res.json({ message: 'User created' });
});

userRouter3.put('/:id', (req, res) => {
  res.json({ message: 'User updated' });
});

userRouter3.delete('/:id', (req, res) => {
  res.json({ message: 'User deleted' });
});

app.use('/api/users', userRouter3);

// ============================================
// 5. ROUTER-LEVEL MIDDLEWARE
// ============================================

/**
 * Apply middleware to specific router
 */

// Middleware for user router
const userAuth = (req, res, next) => {
  console.log('User router middleware');
  next();
};

userRouter3.use(userAuth);

// Middleware for specific route
userRouter3.get('/profile', userAuth, (req, res) => {
  res.json({ profile: {} });
});

// Multiple middleware
const validateUser = (req, res, next) => {
  console.log('Validating user');
  next();
};

userRouter3.post('/', userAuth, validateUser, (req, res) => {
  res.json({ message: 'User created' });
});

// ============================================
// 6. NESTED ROUTERS
// ============================================

/**
 * Mount routers within routers
 */

// Parent router
const apiRouter = express.Router();

// Child routers
const userRouter4 = express.Router();
const postRouter4 = express.Router();

userRouter4.get('/', (req, res) => {
  res.json({ users: [] });
});

postRouter4.get('/', (req, res) => {
  res.json({ posts: [] });
});

// Mount child routers to parent
apiRouter.use('/users', userRouter4);
apiRouter.use('/posts', postRouter4);

// Mount parent router to app
app.use('/api', apiRouter);
// Routes: /api/users and /api/posts

// ============================================
// 7. ROUTER PARAMETERS
// ============================================

/**
 * Use router.param() to handle route parameters
 */

const userRouter5 = express.Router();

// Parameter middleware
userRouter5.param('id', (req, res, next, id) => {
  // Validate or fetch user
  req.user = { id: id, name: 'John' };
  next();
});

// This middleware runs before routes with :id
userRouter5.get('/:id', (req, res) => {
  res.json({ user: req.user });
});

userRouter5.put('/:id', (req, res) => {
  res.json({ user: req.user, message: 'Updated' });
});

app.use('/users', userRouter5);

// ============================================
// 8. COMPLETE ROUTER EXAMPLE
// ============================================

// File: routes/users.js
const express = require('express');
const router = express.Router();

// Router-level middleware
router.use((req, res, next) => {
  console.log('User router accessed');
  next();
});

// Parameter middleware
router.param('id', (req, res, next, id) => {
  req.userId = id;
  next();
});

// Routes
router.get('/', (req, res) => {
  res.json({ users: [] });
});

router.get('/:id', (req, res) => {
  res.json({ id: req.userId });
});

router.post('/', (req, res) => {
  res.json({ message: 'User created' });
});

router.put('/:id', (req, res) => {
  res.json({ id: req.userId, message: 'User updated' });
});

router.delete('/:id', (req, res) => {
  res.json({ id: req.userId, message: 'User deleted' });
});

module.exports = router;

// File: app.js
const express = require('express');
const app = express();
const userRoutes = require('./routes/users');

app.use(express.json());
app.use('/api/users', userRoutes);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});

// ============================================
// SUMMARY
// ============================================

/**
 * ROUTER SUMMARY:
 * 
 * 1. express.Router() creates modular routes
 * 2. Organize routes into separate files
 * 3. Mount routers with app.use()
 * 4. Router-level middleware with router.use()
 * 5. Parameter middleware with router.param()
 * 6. Nested routers for complex structures
 * 7. Export routers for reuse
 * 8. Better code organization
 */