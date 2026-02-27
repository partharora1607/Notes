/**
 * ============================================
 * PUBLISH-SUBSCRIBE (PUB/SUB) PATTERN
 * ============================================
 * 
 * This file covers:
 * - What is Pub/Sub
 * - How it works
 * - Use cases
 * - Examples
 */

// ============================================
// 1. WHAT IS PUB/SUB?
// ============================================

/**
 * PUBLISH-SUBSCRIBE: One producer publishes to topic,
 * multiple consumers subscribe to topic
 * 
 * Characteristics:
 * - One-to-many communication
 * - Topic-based routing
 * - Decoupled producers and consumers
 * - Multiple subscribers per topic
 * - Each subscriber gets copy of message
 * 
 * Analogy:
 * Like a radio station - broadcaster sends signal,
 * all listeners receive it
 */

// ============================================
// 2. BASIC IMPLEMENTATION
// ============================================

class PubSubBroker {
  constructor() {
    this.topics = new Map(); // topic -> [subscribers]
  }

  // Subscribe to topic
  subscribe(topic, subscriberId, callback) {
    if (!this.topics.has(topic)) {
      this.topics.set(topic, new Map());
    }

    const subscribers = this.topics.get(topic);
    subscribers.set(subscriberId, callback);
    
    console.log(`Subscriber ${subscriberId} subscribed to topic: ${topic}`);
  }

  // Unsubscribe from topic
  unsubscribe(topic, subscriberId) {
    const subscribers = this.topics.get(topic);
    if (subscribers) {
      subscribers.delete(subscriberId);
      console.log(`Subscriber ${subscriberId} unsubscribed from topic: ${topic}`);
    }
  }

  // Publish to topic
  publish(topic, message) {
    const subscribers = this.topics.get(topic);
    
    if (!subscribers || subscribers.size === 0) {
      console.log(`No subscribers for topic: ${topic}`);
      return;
    }

    const messageWithMetadata = {
      id: Date.now(),
      topic,
      data: message,
      timestamp: new Date()
    };

    // Send to all subscribers
    subscribers.forEach((callback, subscriberId) => {
      try {
        callback(messageWithMetadata);
        console.log(`Message delivered to ${subscriberId}`);
      } catch (error) {
        console.error(`Error delivering to ${subscriberId}:`, error);
      }
    });
  }

  // Get subscribers for topic
  getSubscribers(topic) {
    const subscribers = this.topics.get(topic);
    return subscribers ? Array.from(subscribers.keys()) : [];
  }
}

// ============================================
// 3. USE CASES
// ============================================

/**
 * USE CASES:
 * 
 * 1. Event Notifications
 *    - User events
 *    - System events
 *    - Business events
 * 
 * 2. Real-time Updates
 *    - Live feeds
 *    - Chat systems
 *    - Stock prices
 * 
 * 3. Microservices Communication
 *    - Service events
 *    - State changes
 *    - Integration events
 * 
 * 4. Logging & Monitoring
 *    - Log aggregation
 *    - Metrics collection
 *    - Alerting
 */

// ============================================
// 4. EXAMPLE: EVENT NOTIFICATION SYSTEM
// ============================================

class EventNotificationSystem {
  constructor() {
    this.broker = new PubSubBroker();
    this.setupSubscribers();
  }

  // Publisher: Publish event
  publishEvent(eventType, eventData) {
    this.broker.publish(eventType, eventData);
  }

  // Setup subscribers
  setupSubscribers() {
    // Email service subscribes to user events
    this.broker.subscribe('user.created', 'email-service', (message) => {
      console.log(`[Email Service] Sending welcome email to ${message.data.email}`);
    });

    this.broker.subscribe('user.created', 'analytics-service', (message) => {
      console.log(`[Analytics] Tracking new user: ${message.data.userId}`);
    });

    this.broker.subscribe('user.created', 'notification-service', (message) => {
      console.log(`[Notification] Sending push notification to ${message.data.userId}`);
    });

    // Order events
    this.broker.subscribe('order.completed', 'email-service', (message) => {
      console.log(`[Email Service] Sending order confirmation to ${message.data.customerEmail}`);
    });

    this.broker.subscribe('order.completed', 'inventory-service', (message) => {
      console.log(`[Inventory] Updating stock for order ${message.data.orderId}`);
    });

    this.broker.subscribe('order.completed', 'analytics-service', (message) => {
      console.log(`[Analytics] Recording order completion: ${message.data.orderId}`);
    });
  }
}

// Usage
const eventSystem = new EventNotificationSystem();

// Publish events
eventSystem.publishEvent('user.created', {
  userId: 123,
  email: 'user@example.com',
  name: 'John Doe'
});

eventSystem.publishEvent('order.completed', {
  orderId: 'ORD001',
  customerEmail: 'customer@example.com',
  amount: 100
});

// ============================================
// 5. EXAMPLE: REAL-TIME CHAT SYSTEM
// ============================================

class ChatSystem {
  constructor() {
    this.broker = new PubSubBroker();
    this.users = new Map();
  }

  // User joins chat room
  joinRoom(userId, roomId) {
    if (!this.users.has(userId)) {
      this.users.set(userId, new Set());
    }

    const userRooms = this.users.get(userId);
    userRooms.add(roomId);

    // Subscribe to room messages
    this.broker.subscribe(`room.${roomId}`, `user.${userId}`, (message) => {
      if (message.data.senderId !== userId) {
        console.log(`[User ${userId}] Received in room ${roomId}: ${message.data.text}`);
      }
    });

    // Notify others
    this.broker.publish(`room.${roomId}`, {
      type: 'user.joined',
      userId,
      timestamp: new Date()
    });
  }

  // User sends message
  sendMessage(userId, roomId, text) {
    this.broker.publish(`room.${roomId}`, {
      type: 'message',
      senderId: userId,
      text,
      timestamp: new Date()
    });
  }

  // User leaves room
  leaveRoom(userId, roomId) {
    this.broker.unsubscribe(`room.${roomId}`, `user.${userId}`);
    
    this.broker.publish(`room.${roomId}`, {
      type: 'user.left',
      userId,
      timestamp: new Date()
    });
  }
}

// Usage
const chat = new ChatSystem();

chat.joinRoom('user1', 'room1');
chat.joinRoom('user2', 'room1');
chat.joinRoom('user3', 'room1');

chat.sendMessage('user1', 'room1', 'Hello everyone!');
chat.sendMessage('user2', 'room1', 'Hi there!');

// ============================================
// 6. EXAMPLE: STOCK PRICE UPDATES
// ============================================

class StockPriceSystem {
  constructor() {
    this.broker = new PubSubBroker();
    this.prices = new Map();
    this.setupSubscribers();
  }

  // Update stock price
  updatePrice(symbol, price) {
    const oldPrice = this.prices.get(symbol);
    this.prices.set(symbol, price);

    this.broker.publish(`stock.${symbol}`, {
      symbol,
      price,
      oldPrice,
      change: oldPrice ? price - oldPrice : 0,
      timestamp: new Date()
    });

    // Also publish to all stocks topic
    this.broker.publish('stocks.all', {
      symbol,
      price,
      timestamp: new Date()
    });
  }

  // Setup subscribers
  setupSubscribers() {
    // Trading bot subscribes to specific stock
    this.broker.subscribe('stock.AAPL', 'trading-bot', (message) => {
      if (message.data.change > 5) {
        console.log(`[Trading Bot] AAPL price increased by $${message.data.change}`);
      }
    });

    // Alert service subscribes to all stocks
    this.broker.subscribe('stocks.all', 'alert-service', (message) => {
      if (message.data.price > 200) {
        console.log(`[Alert] ${message.data.symbol} price is high: $${message.data.price}`);
      }
    });

    // Dashboard subscribes to all stocks
    this.broker.subscribe('stocks.all', 'dashboard', (message) => {
      console.log(`[Dashboard] ${message.data.symbol}: $${message.data.price}`);
    });
  }
}

// Usage
const stockSystem = new StockPriceSystem();

stockSystem.updatePrice('AAPL', 150);
stockSystem.updatePrice('AAPL', 155);
stockSystem.updatePrice('GOOGL', 2500);
stockSystem.updatePrice('MSFT', 300);

// ============================================
// 7. EXAMPLE: MICROSERVICES EVENT BUS
// ============================================

class MicroservicesEventBus {
  constructor() {
    this.broker = new PubSubBroker();
    this.setupServices();
  }

  setupServices() {
    // User Service publishes events
    this.broker.subscribe('user.created', 'order-service', (message) => {
      console.log(`[Order Service] New user created: ${message.data.userId}`);
    });

    this.broker.subscribe('user.created', 'notification-service', (message) => {
      console.log(`[Notification Service] Sending welcome to: ${message.data.email}`);
    });

    // Order Service publishes events
    this.broker.subscribe('order.created', 'payment-service', (message) => {
      console.log(`[Payment Service] Processing payment for order: ${message.data.orderId}`);
    });

    this.broker.subscribe('order.created', 'inventory-service', (message) => {
      console.log(`[Inventory Service] Reserving items for order: ${message.data.orderId}`);
    });

    // Payment Service publishes events
    this.broker.subscribe('payment.completed', 'order-service', (message) => {
      console.log(`[Order Service] Payment completed for order: ${message.data.orderId}`);
    });

    this.broker.subscribe('payment.completed', 'notification-service', (message) => {
      console.log(`[Notification Service] Sending payment confirmation`);
    });
  }

  // Service publishes event
  publishEvent(serviceName, eventType, data) {
    this.broker.publish(eventType, {
      service: serviceName,
      ...data
    });
  }
}

// Usage
const eventBus = new MicroservicesEventBus();

// User service creates user
eventBus.publishEvent('user-service', 'user.created', {
  userId: 123,
  email: 'user@example.com'
});

// Order service creates order
eventBus.publishEvent('order-service', 'order.created', {
  orderId: 'ORD001',
  amount: 100
});

// Payment service completes payment
eventBus.publishEvent('payment-service', 'payment.completed', {
  orderId: 'ORD001',
  amount: 100
});

// ============================================
// 8. TOPIC FILTERING (ADVANCED)
// ============================================

class TopicFilteringPubSub {
  constructor() {
    this.broker = new PubSubBroker();
    this.topicPatterns = new Map(); // subscriber -> pattern
  }

  // Subscribe with pattern
  subscribePattern(pattern, subscriberId, callback) {
    // Convert pattern to regex
    const regex = new RegExp('^' + pattern.replace(/\*/g, '[^.]+').replace(/#/g, '.*') + '$');
    this.topicPatterns.set(subscriberId, { pattern, regex, callback });
  }

  // Publish to topic
  publish(topic, message) {
    const msg = {
      id: Date.now(),
      topic,
      data: message,
      timestamp: new Date()
    };

    // Match against patterns
    this.topicPatterns.forEach(({ regex, callback }, subscriberId) => {
      if (regex.test(topic)) {
        callback(msg);
      }
    });
  }
}

// Usage
const filteredPubSub = new TopicFilteringPubSub();

// Subscribe to all user events
filteredPubSub.subscribePattern('user.*', 'subscriber1', (msg) => {
  console.log(`Subscriber1 received: ${msg.topic}`);
});

// Subscribe to all events
filteredPubSub.subscribePattern('#', 'subscriber2', (msg) => {
  console.log(`Subscriber2 received: ${msg.topic}`);
});

filteredPubSub.publish('user.created', {});
filteredPubSub.publish('user.updated', {});
filteredPubSub.publish('order.created', {});

// ============================================
// SUMMARY
// ============================================

/**
 * KEY POINTS:
 * 
 * 1. Pub/Sub: One publisher, multiple subscribers
 * 2. Topic-based: Messages routed by topic
 * 3. Decoupled: Publishers don't know subscribers
 * 4. Broadcast: All subscribers receive message
 * 5. Use cases: Events, notifications, real-time updates
 * 
 * BENEFITS:
 * - Decoupling
 * - Scalability
 * - Flexibility
 * - Real-time updates
 */

export {
  PubSubBroker,
  EventNotificationSystem,
  ChatSystem,
  StockPriceSystem,
  MicroservicesEventBus,
  TopicFilteringPubSub
};
