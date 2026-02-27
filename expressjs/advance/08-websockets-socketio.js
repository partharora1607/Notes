/**
 * ============================================
 * WEBSOCKETS & SOCKET.IO
 * ============================================
 * 
 * 1. WebSocket basics
 * 2. Socket.io setup
 * 3. Real-time communication
 * 4. Rooms and namespaces
 * 5. Authentication with Socket.io
 */

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const app = express();
const server = http.createServer(app);

// ============================================
// 1. SOCKET.IO SETUP
// ============================================

/**
 * Setup Socket.io
 * npm install socket.io
 */

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Connection event
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  // Disconnect event
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// ============================================
// 2. BASIC REAL-TIME COMMUNICATION
// ============================================

/**
 * Send and receive messages
 */

io.on('connection', (socket) => {
  // Receive message from client
  socket.on('message', (data) => {
    console.log('Message received:', data);
    
    // Send to sender only
    socket.emit('message', { 
      from: 'server', 
      message: 'Message received' 
    });
    
    // Send to all clients
    io.emit('message', {
      from: socket.id,
      message: data.message
    });
  });
  
  // Send to all except sender
  socket.on('broadcast', (data) => {
    socket.broadcast.emit('message', {
      from: socket.id,
      message: data.message
    });
  });
});

// ============================================
// 3. ROOMS AND NAMESPACES
// ============================================

/**
 * Organize connections into rooms
 */

io.on('connection', (socket) => {
  // Join room
  socket.on('join-room', (roomId) => {
    socket.join(roomId);
    console.log(`User ${socket.id} joined room ${roomId}`);
    
    // Notify others in room
    socket.to(roomId).emit('user-joined', {
      userId: socket.id,
      roomId
    });
  });
  
  // Leave room
  socket.on('leave-room', (roomId) => {
    socket.leave(roomId);
    console.log(`User ${socket.id} left room ${roomId}`);
  });
  
  // Send to specific room
  socket.on('room-message', ({ roomId, message }) => {
    io.to(roomId).emit('message', {
      from: socket.id,
      message
    });
  });
  
  // Get room members
  socket.on('get-room-members', (roomId) => {
    const room = io.sockets.adapter.rooms.get(roomId);
    const members = room ? Array.from(room) : [];
    socket.emit('room-members', members);
  });
});

// ============================================
// 4. NAMESPACES
// ============================================

/**
 * Separate connections by namespace
 */

// Default namespace
const defaultNamespace = io.of('/');

// Custom namespace
const adminNamespace = io.of('/admin');

adminNamespace.on('connection', (socket) => {
  console.log('Admin connected:', socket.id);
  
  socket.on('admin-message', (data) => {
    adminNamespace.emit('message', data);
  });
});

// Chat namespace
const chatNamespace = io.of('/chat');

chatNamespace.on('connection', (socket) => {
  socket.on('chat-message', (data) => {
    chatNamespace.emit('message', {
      from: socket.id,
      message: data.message
    });
  });
});

// ============================================
// 5. AUTHENTICATION WITH SOCKET.IO
// ============================================

/**
 * Authenticate Socket.io connections
 */

// Middleware for authentication
io.use((socket, next) => {
  const token = socket.handshake.auth.token;
  
  if (!token) {
    return next(new Error('Authentication error'));
  }
  
  // Verify token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.id;
    socket.user = decoded;
    next();
  } catch (error) {
    next(new Error('Invalid token'));
  }
});

io.on('connection', (socket) => {
  console.log('Authenticated user:', socket.user);
  
  // User-specific events
  socket.on('private-message', ({ userId, message }) => {
    // Send to specific user
    io.to(userId).emit('message', {
      from: socket.userId,
      message
    });
  });
});

// ============================================
// 6. CHAT APPLICATION EXAMPLE
// ============================================

/**
 * Complete chat application
 */

const chatNamespace = io.of('/chat');

chatNamespace.on('connection', (socket) => {
  // Join chat room
  socket.on('join-chat', (roomId) => {
    socket.join(roomId);
    socket.to(roomId).emit('user-joined', {
      userId: socket.id,
      timestamp: new Date()
    });
  });
  
  // Send message
  socket.on('send-message', ({ roomId, message }) => {
    const messageData = {
      id: Date.now(),
      from: socket.id,
      message,
      timestamp: new Date()
    };
    
    // Save to database
    // await saveMessage(roomId, messageData);
    
    // Broadcast to room
    chatNamespace.to(roomId).emit('new-message', messageData);
  });
  
  // Typing indicator
  socket.on('typing', ({ roomId, isTyping }) => {
    socket.to(roomId).emit('user-typing', {
      userId: socket.id,
      isTyping
    });
  });
  
  // Leave chat
  socket.on('leave-chat', (roomId) => {
    socket.leave(roomId);
    socket.to(roomId).emit('user-left', {
      userId: socket.id
    });
  });
});

// ============================================
// 7. REAL-TIME NOTIFICATIONS
// ============================================

/**
 * Push notifications to clients
 */

// Store user socket connections
const userSockets = new Map();

io.on('connection', (socket) => {
  // Store socket by user ID
  socket.on('register-user', (userId) => {
    userSockets.set(userId, socket.id);
    socket.userId = userId;
  });
  
  socket.on('disconnect', () => {
    if (socket.userId) {
      userSockets.delete(socket.userId);
    }
  });
});

// Send notification to user
const sendNotification = (userId, notification) => {
  const socketId = userSockets.get(userId);
  if (socketId) {
    io.to(socketId).emit('notification', notification);
  }
};

// Express route to trigger notification
app.post('/api/notify/:userId', (req, res) => {
  const { userId } = req.params;
  const notification = req.body;
  
  sendNotification(userId, notification);
  res.json({ message: 'Notification sent' });
});

// ============================================
// 8. SOCKET.IO WITH EXPRESS ROUTES
// ============================================

/**
 * Integrate Socket.io with Express
 */

// Share io instance
app.set('io', io);

// Use in routes
app.post('/api/posts', async (req, res) => {
  // Create post
  const post = await Post.create(req.body);
  
  // Emit to all connected clients
  const io = req.app.get('io');
  io.emit('new-post', post);
  
  res.json(post);
});

// ============================================
// SUMMARY
// ============================================

/**
 * WEBSOCKETS & SOCKET.IO SUMMARY:
 * 
 * 1. Setup: Initialize Socket.io server
 * 2. Communication: Send/receive messages
 * 3. Rooms: Organize connections
 * 4. Namespaces: Separate connections
 * 5. Authentication: Secure connections
 * 6. Chat: Real-time chat application
 * 7. Notifications: Push notifications
 * 8. Integration: Use with Express routes
 */