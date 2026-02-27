/**
 * ============================================
 * WEBSOCKETS & REAL-TIME COMMUNICATION
 * ============================================
 * 
 * This file covers:
 * - What are WebSockets
 * - Socket.io deep dive
 * - WebSocket protocol
 * - Real-time chat implementation
 * - Broadcasting and rooms
 * - Connection management
 * - Error handling
 * - Production best practices
 */

// ============================================
// 1. WHAT ARE WEBSOCKETS?
// ============================================

/**
 * WEBSOCKETS: Full-duplex communication protocol
 * 
 * HTTP: Request → Response (one-way)
 * WebSocket: Bidirectional (both ways simultaneously)
 * 
 * Why WebSockets:
 * - Real-time updates (chat, notifications)
 * - Lower latency than HTTP polling
 * - Persistent connection
 * - Server can push data to client
 * 
 * Use Cases:
 * - Chat applications
 * - Live notifications
 * - Real-time dashboards
 * - Collaborative editing
 * - Gaming
 * - Live updates (stock prices, sports scores)
 */

// ============================================
// 2. SOCKET.IO SETUP
// ============================================

/**
 * INSTALLATION:
 * npm install socket.io
 * npm install socket.io-client (for client)
 */

// Basic Socket.io Server Setup
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // In production, specify allowed origins
    methods: ["GET", "POST"]
  }
});

// ============================================
// 3. CONNECTION MANAGEMENT
// ============================================

class WebSocketServer {
  constructor(io) {
    this.io = io;
    this.connectedUsers = new Map(); // userId -> socketId
    this.setupConnectionHandlers();
  }

  setupConnectionHandlers() {
    // Handle new connection
    this.io.on('connection', (socket) => {
      console.log(`User connected: ${socket.id}`);

      // Store user connection
      socket.on('user:join', (userId) => {
        this.connectedUsers.set(userId, socket.id);
        socket.userId = userId;
        console.log(`User ${userId} joined with socket ${socket.id}`);
      });

      // Handle disconnection
      socket.on('disconnect', () => {
        if (socket.userId) {
          this.connectedUsers.delete(socket.userId);
          console.log(`User ${socket.userId} disconnected`);
        }
      });

      // Handle errors
      socket.on('error', (error) => {
        console.error('Socket error:', error);
      });
    });
  }

  // Send message to specific user
  sendToUser(userId, event, data) {
    const socketId = this.connectedUsers.get(userId);
    if (socketId) {
      this.io.to(socketId).emit(event, data);
    }
  }

  // Broadcast to all connected clients
  broadcast(event, data) {
    this.io.emit(event, data);
  }

  // Broadcast to all except sender
  broadcastExcept(socketId, event, data) {
    socket.broadcast.emit(event, data);
  }
}

// ============================================
// 4. REAL-TIME CHAT IMPLEMENTATION
// ============================================

class ChatServer {
  constructor(io) {
    this.io = io;
    this.rooms = new Map(); // roomId -> Set of socketIds
    this.setupChatHandlers();
  }

  setupChatHandlers() {
    this.io.on('connection', (socket) => {
      // Join room
      socket.on('room:join', (roomId) => {
        socket.join(roomId);
        
        if (!this.rooms.has(roomId)) {
          this.rooms.set(roomId, new Set());
        }
        this.rooms.get(roomId).add(socket.id);

        // Notify others in room
        socket.to(roomId).emit('user:joined', {
          userId: socket.userId,
          roomId: roomId
        });

        console.log(`Socket ${socket.id} joined room ${roomId}`);
      });

      // Leave room
      socket.on('room:leave', (roomId) => {
        socket.leave(roomId);
        
        if (this.rooms.has(roomId)) {
          this.rooms.get(roomId).delete(socket.id);
        }

        socket.to(roomId).emit('user:left', {
          userId: socket.userId,
          roomId: roomId
        });
      });

      // Send message to room
      socket.on('message:send', (data) => {
        const { roomId, message, userId } = data;
        
        // Broadcast to room (including sender)
        this.io.to(roomId).emit('message:receive', {
          userId,
          message,
          timestamp: new Date().toISOString(),
          roomId
        });
      });

      // Typing indicator
      socket.on('typing:start', (data) => {
        socket.to(data.roomId).emit('typing:start', {
          userId: socket.userId
        });
      });

      socket.on('typing:stop', (data) => {
        socket.to(data.roomId).emit('typing:stop', {
          userId: socket.userId
        });
      });
    });
  }

  // Get users in room
  getRoomUsers(roomId) {
    return Array.from(this.rooms.get(roomId) || []);
  }
}

// ============================================
// 5. BROADCASTING PATTERNS
// ============================================

class BroadcastingPatterns {
  // Broadcast to all clients
  static broadcastToAll(io, event, data) {
    io.emit(event, data);
  }

  // Broadcast to all except sender
  static broadcastToOthers(socket, event, data) {
    socket.broadcast.emit(event, data);
  }

  // Broadcast to room
  static broadcastToRoom(io, roomId, event, data) {
    io.to(roomId).emit(event, data);
  }

  // Broadcast to room except sender
  static broadcastToRoomExcept(socket, roomId, event, data) {
    socket.to(roomId).emit(event, data);
  }

  // Broadcast to multiple rooms
  static broadcastToRooms(io, roomIds, event, data) {
    roomIds.forEach(roomId => {
      io.to(roomId).emit(event, data);
    });
  }

  // Broadcast to namespace
  static broadcastToNamespace(io, namespace, event, data) {
    io.of(namespace).emit(event, data);
  }
}

// ============================================
// 6. NAMESPACES AND ROOMS
// ============================================

class NamespacesAndRooms {
  // Create namespace
  static createNamespace(io, namespace) {
    const nsp = io.of(namespace);
    
    nsp.on('connection', (socket) => {
      console.log(`Client connected to ${namespace}: ${socket.id}`);
    });

    return nsp;
  }

  // Room management
  static roomManagement(io) {
    io.on('connection', (socket) => {
      // Join room
      socket.on('join', (roomId) => {
        socket.join(roomId);
        console.log(`Socket ${socket.id} joined room ${roomId}`);
      });

      // Leave room
      socket.on('leave', (roomId) => {
        socket.leave(roomId);
        console.log(`Socket ${socket.id} left room ${roomId}`);
      });

      // Get rooms for socket
      socket.on('get:rooms', () => {
        const rooms = Array.from(socket.rooms);
        socket.emit('rooms:list', rooms);
      });
    });
  }
}

// ============================================
// 7. AUTHENTICATION WITH WEBSOCKETS
// ============================================

class WebSocketAuth {
  // JWT authentication middleware
  static authenticateSocket(io, jwt) {
    io.use((socket, next) => {
      const token = socket.handshake.auth.token;
      
      if (!token) {
        return next(new Error('Authentication error: No token'));
      }

      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        socket.userId = decoded.userId;
        socket.user = decoded;
        next();
      } catch (error) {
        next(new Error('Authentication error: Invalid token'));
      }
    });
  }

  // Session-based authentication
  static authenticateWithSession(io, sessionMiddleware) {
    io.use((socket, next) => {
      sessionMiddleware(socket.request, {}, next);
    });

    io.on('connection', (socket) => {
      const session = socket.request.session;
      
      if (!session || !session.userId) {
        socket.disconnect();
        return;
      }

      socket.userId = session.userId;
    });
  }
}

// ============================================
// 8. ERROR HANDLING
// ============================================

class WebSocketErrorHandling {
  static setupErrorHandling(io) {
    io.on('connection', (socket) => {
      // Handle connection errors
      socket.on('error', (error) => {
        console.error('Socket error:', error);
        socket.emit('error', {
          message: 'An error occurred',
          code: 'SOCKET_ERROR'
        });
      });

      // Handle custom errors
      socket.on('custom:error', (error) => {
        console.error('Custom error:', error);
        socket.emit('error', {
          message: error.message || 'Unknown error',
          code: error.code || 'UNKNOWN_ERROR'
        });
      });

      // Graceful disconnection
      socket.on('disconnect', (reason) => {
        if (reason === 'io server disconnect') {
          // Client was disconnected by server
          console.log('Client disconnected by server');
        } else if (reason === 'io client disconnect') {
          // Client disconnected manually
          console.log('Client disconnected manually');
        } else {
          // Network error or other
          console.log('Client disconnected:', reason);
        }
      });
    });
  }
}

// ============================================
// 9. HEARTBEAT AND CONNECTION HEALTH
// ============================================

class ConnectionHealth {
  constructor(io) {
    this.io = io;
    this.setupHeartbeat();
  }

  setupHeartbeat() {
    this.io.on('connection', (socket) => {
      let heartbeatInterval;
      let missedHeartbeats = 0;

      // Start heartbeat
      const startHeartbeat = () => {
        heartbeatInterval = setInterval(() => {
          socket.emit('ping');
        }, 30000); // Every 30 seconds
      };

      // Handle pong
      socket.on('pong', () => {
        missedHeartbeats = 0;
      });

      // Check for missed heartbeats
      const checkHeartbeat = setInterval(() => {
        missedHeartbeats++;
        if (missedHeartbeats > 3) {
          console.log('Client not responding, disconnecting');
          socket.disconnect();
          clearInterval(checkHeartbeat);
        }
      }, 35000);

      startHeartbeat();

      socket.on('disconnect', () => {
        if (heartbeatInterval) clearInterval(heartbeatInterval);
        clearInterval(checkHeartbeat);
      });
    });
  }
}

// ============================================
// 10. PRODUCTION BEST PRACTICES
// ============================================

class ProductionBestPractices {
  // Rate limiting for WebSockets
  static rateLimiting(io) {
    const rateLimitMap = new Map();

    io.use((socket, next) => {
      const ip = socket.handshake.address;
      const now = Date.now();
      const windowMs = 60000; // 1 minute
      const maxRequests = 100;

      if (!rateLimitMap.has(ip)) {
        rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
        return next();
      }

      const record = rateLimitMap.get(ip);

      if (now > record.resetTime) {
        record.count = 1;
        record.resetTime = now + windowMs;
        return next();
      }

      if (record.count >= maxRequests) {
        return next(new Error('Rate limit exceeded'));
      }

      record.count++;
      next();
    });
  }

  // Connection limits
  static connectionLimits(io, maxConnections = 1000) {
    let connectionCount = 0;

    io.on('connection', (socket) => {
      connectionCount++;

      if (connectionCount > maxConnections) {
        socket.emit('error', { message: 'Server at capacity' });
        socket.disconnect();
        return;
      }

      socket.on('disconnect', () => {
        connectionCount--;
      });
    });
  }

  // Message validation
  static messageValidation(io) {
    io.on('connection', (socket) => {
      socket.on('message:send', (data) => {
        // Validate message
        if (!data.message || typeof data.message !== 'string') {
          socket.emit('error', { message: 'Invalid message format' });
          return;
        }

        if (data.message.length > 1000) {
          socket.emit('error', { message: 'Message too long' });
          return;
        }

        // Sanitize message
        const sanitized = data.message.trim().substring(0, 1000);
        
        // Process valid message
        socket.broadcast.emit('message:receive', {
          ...data,
          message: sanitized
        });
      });
    });
  }
}

// ============================================
// 11. COMPLETE CHAT SERVER EXAMPLE
// ============================================

class CompleteChatServer {
  constructor(io) {
    this.io = io;
    this.rooms = new Map();
    this.users = new Map();
    this.setupServer();
  }

  setupServer() {
    this.io.on('connection', (socket) => {
      console.log(`User connected: ${socket.id}`);

      // User joins
      socket.on('user:join', (data) => {
        const { userId, username } = data;
        socket.userId = userId;
        socket.username = username;
        
        this.users.set(userId, {
          socketId: socket.id,
          username,
          connectedAt: new Date()
        });

        socket.emit('user:joined', { userId, username });
        socket.broadcast.emit('user:online', { userId, username });
      });

      // Join room
      socket.on('room:join', (roomId) => {
        socket.join(roomId);
        
        if (!this.rooms.has(roomId)) {
          this.rooms.set(roomId, new Set());
        }
        this.rooms.get(roomId).add(socket.id);

        socket.to(roomId).emit('user:entered', {
          userId: socket.userId,
          username: socket.username
        });
      });

      // Send message
      socket.on('message:send', (data) => {
        const { roomId, message } = data;
        
        const messageData = {
          userId: socket.userId,
          username: socket.username,
          message,
          roomId,
          timestamp: new Date().toISOString()
        };

        // Save to database (in production)
        // await saveMessage(messageData);

        // Broadcast to room
        this.io.to(roomId).emit('message:receive', messageData);
      });

      // Typing indicator
      socket.on('typing:start', (roomId) => {
        socket.to(roomId).emit('typing:start', {
          userId: socket.userId,
          username: socket.username
        });
      });

      socket.on('typing:stop', (roomId) => {
        socket.to(roomId).emit('typing:stop', {
          userId: socket.userId
        });
      });

      // Disconnect
      socket.on('disconnect', () => {
        if (socket.userId) {
          this.users.delete(socket.userId);
          socket.broadcast.emit('user:offline', {
            userId: socket.userId
          });
        }
      });
    });
  }
}

// ============================================
// 12. CLIENT-SIDE IMPLEMENTATION
// ============================================

/**
 * CLIENT-SIDE (Browser):
 * 
 * import io from 'socket.io-client';
 * 
 * const socket = io('http://localhost:3000', {
 *   auth: {
 *     token: 'your-jwt-token'
 *   }
 * });
 * 
 * // Connection events
 * socket.on('connect', () => {
 *   console.log('Connected to server');
 * });
 * 
 * socket.on('disconnect', () => {
 *   console.log('Disconnected from server');
 * });
 * 
 * // Join room
 * socket.emit('room:join', 'room123');
 * 
 * // Send message
 * socket.emit('message:send', {
 *   roomId: 'room123',
 *   message: 'Hello!'
 * });
 * 
 * // Receive message
 * socket.on('message:receive', (data) => {
 *   console.log('New message:', data);
 * });
 * 
 * // Typing indicator
 * socket.emit('typing:start', 'room123');
 * socket.emit('typing:stop', 'room123');
 */

// ============================================
// SUMMARY
// ============================================

/**
 * KEY CONCEPTS:
 * 
 * WebSockets:
 * - Full-duplex communication
 * - Persistent connection
 * - Real-time updates
 * 
 * Socket.io:
 * - Library built on WebSockets
 * - Automatic reconnection
 * - Room and namespace support
 * - Cross-browser compatibility
 * 
 * Best Practices:
 * - Authenticate connections
 * - Rate limit connections
 * - Validate messages
 * - Handle errors gracefully
 * - Use rooms for organization
 * - Implement heartbeat
 * - Monitor connection health
 */

module.exports = {
  WebSocketServer,
  ChatServer,
  BroadcastingPatterns,
  NamespacesAndRooms,
  WebSocketAuth,
  WebSocketErrorHandling,
  ConnectionHealth,
  ProductionBestPractices,
  CompleteChatServer
};
