/**
 * ============================================
 * WHAT ARE MESSAGE BROKERS - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - What are Message Brokers
 * - Message Broker vs Message Queue
 * - How Message Brokers work
 * - Features and capabilities
 * - Popular Message Brokers
 */

// ============================================
// 1. WHAT ARE MESSAGE BROKERS?
// ============================================

/**
 * MESSAGE BROKER: An intermediary program that translates messages
 * from the formal messaging protocol of the sender to the formal
 * messaging protocol of the receiver.
 * 
 * Definition:
 * - Software that enables applications to communicate
 * - Manages message routing, delivery, and persistence
 * - Provides advanced features beyond simple queues
 * 
 * Analogy:
 * Think of it like a postal service:
 * - You send a letter (message) to an address (queue/topic)
 * - The postal service (broker) routes it correctly
 * - Handles delivery, retries, and tracking
 * - Multiple recipients can receive copies
 */

// ============================================
// 2. MESSAGE QUEUE vs MESSAGE BROKER
// ============================================

/**
 * MESSAGE QUEUE:
 * - Simple FIFO data structure
 * - Basic send/receive
 * - One-to-one communication
 * - Limited features
 * 
 * MESSAGE BROKER:
 * - Advanced routing capabilities
 * - Multiple messaging patterns
 * - Message transformation
 * - Persistence and reliability
 * - One-to-many, many-to-many
 * - Advanced features (routing, filtering, etc.)
 */

// Simple Message Queue (Basic)
class SimpleQueue {
  constructor() {
    this.messages = [];
  }

  enqueue(message) {
    this.messages.push(message);
  }

  dequeue() {
    return this.messages.shift();
  }
}

// Message Broker (Advanced)
class AdvancedMessageBroker {
  constructor() {
    this.queues = new Map();
    this.topics = new Map();
    this.exchanges = new Map();
    this.routingRules = new Map();
    this.messageStore = [];
  }

  // Advanced routing
  routeMessage(exchange, routingKey, message) {
    const rules = this.routingRules.get(exchange) || [];
    const matchingQueues = rules.filter(rule => 
      this.matchesRoutingKey(rule.pattern, routingKey)
    ).map(rule => rule.queue);

    matchingQueues.forEach(queueName => {
      this.deliverToQueue(queueName, message);
    });
  }

  matchesRoutingKey(pattern, key) {
    // Support wildcards: * (single word), # (multiple words)
    const regex = pattern
      .replace(/\*/g, '[^.]+')
      .replace(/#/g, '.*');
    return new RegExp(`^${regex}$`).test(key);
  }

  deliverToQueue(queueName, message) {
    const queue = this.queues.get(queueName);
    if (queue) {
      queue.enqueue(message);
    }
  }

  // Message persistence
  persistMessage(message) {
    this.messageStore.push({
      ...message,
      persistedAt: new Date()
    });
  }

  // Message acknowledgment
  acknowledgeMessage(messageId) {
    // Mark message as processed
    console.log(`Message ${messageId} acknowledged`);
  }

  // Dead letter queue
  moveToDeadLetterQueue(message, reason) {
    console.log(`Moving message to DLQ: ${reason}`);
    // Move failed message to DLQ
  }
}

// ============================================
// 3. HOW MESSAGE BROKERS WORK
// ============================================

/**
 * ARCHITECTURE:
 * 
 * Producer → Exchange → Queue → Consumer
 * 
 * 1. Producer sends message to Exchange
 * 2. Exchange routes message based on rules
 * 3. Message delivered to Queue(s)
 * 4. Consumer receives from Queue
 * 5. Consumer acknowledges
 */

class MessageBrokerArchitecture {
  constructor() {
    this.exchanges = new Map();
    this.queues = new Map();
    this.bindings = [];
  }

  // Create Exchange (routing component)
  createExchange(name, type) {
    this.exchanges.set(name, {
      name,
      type, // direct, topic, fanout, headers
      bindings: []
    });
  }

  // Create Queue
  createQueue(name, options = {}) {
    this.queues.set(name, {
      name,
      messages: [],
      durable: options.durable || false,
      exclusive: options.exclusive || false,
      autoDelete: options.autoDelete || false
    });
  }

  // Bind Queue to Exchange
  bindQueue(queueName, exchangeName, routingKey = '') {
    const exchange = this.exchanges.get(exchangeName);
    if (!exchange) {
      throw new Error(`Exchange ${exchangeName} not found`);
    }

    exchange.bindings.push({
      queue: queueName,
      routingKey
    });
  }

  // Publish message
  publish(exchangeName, routingKey, message) {
    const exchange = this.exchanges.get(exchangeName);
    if (!exchange) {
      throw new Error(`Exchange ${exchangeName} not found`);
    }

    // Route based on exchange type
    const queues = this.routeMessage(exchange, routingKey);
    
    queues.forEach(queueName => {
      const queue = this.queues.get(queueName);
      if (queue) {
        queue.messages.push({
          id: Date.now(),
          data: message,
          routingKey,
          timestamp: new Date()
        });
      }
    });
  }

  routeMessage(exchange, routingKey) {
    switch (exchange.type) {
      case 'direct':
        return this.routeDirect(exchange, routingKey);
      case 'topic':
        return this.routeTopic(exchange, routingKey);
      case 'fanout':
        return this.routeFanout(exchange);
      default:
        return [];
    }
  }

  routeDirect(exchange, routingKey) {
    return exchange.bindings
      .filter(binding => binding.routingKey === routingKey)
      .map(binding => binding.queue);
  }

  routeTopic(exchange, routingKey) {
    return exchange.bindings
      .filter(binding => this.matchesTopic(binding.routingKey, routingKey))
      .map(binding => binding.queue);
  }

  routeFanout(exchange) {
    return exchange.bindings.map(binding => binding.queue);
  }

  matchesTopic(pattern, key) {
    const regex = pattern
      .replace(/\*/g, '[^.]+')
      .replace(/#/g, '.*');
    return new RegExp(`^${regex}$`).test(key);
  }

  // Consume message
  consume(queueName, callback) {
    const queue = this.queues.get(queueName);
    if (!queue) {
      throw new Error(`Queue ${queueName} not found`);
    }

    // Simulate consuming
    setInterval(() => {
      if (queue.messages.length > 0) {
        const message = queue.messages.shift();
        callback(message);
      }
    }, 100);
  }
}

// ============================================
// 4. KEY FEATURES OF MESSAGE BROKERS
// ============================================

/**
 * FEATURES:
 * 
 * 1. Message Routing
 *    - Direct routing
 *    - Topic-based routing
 *    - Content-based routing
 * 
 * 2. Message Persistence
 *    - Store messages on disk
 *    - Survive broker restarts
 *    - Guaranteed delivery
 * 
 * 3. Acknowledgment
 *    - Confirm message processing
 *    - Retry on failure
 *    - Dead letter queues
 * 
 * 4. Message Transformation
 *    - Format conversion
 *    - Enrichment
 *    - Filtering
 * 
 * 5. Clustering & High Availability
 *    - Multiple broker nodes
 *    - Replication
 *    - Failover
 * 
 * 6. Security
 *    - Authentication
 *    - Authorization
 *    - Encryption
 */

class FeatureRichBroker {
  constructor() {
    this.queues = new Map();
    this.persistentStore = [];
    this.dlq = [];
  }

  // Message Persistence
  persistMessage(queueName, message) {
    this.persistentStore.push({
      queue: queueName,
      message,
      timestamp: new Date(),
      retryCount: 0
    });
  }

  // Acknowledgment with Retry
  acknowledgeMessage(messageId, success) {
    if (!success) {
      // Retry logic
      const message = this.findMessage(messageId);
      if (message.retryCount < 3) {
        message.retryCount++;
        // Retry delivery
        console.log(`Retrying message ${messageId}, attempt ${message.retryCount}`);
      } else {
        // Move to dead letter queue
        this.moveToDLQ(message);
      }
    } else {
      // Remove from persistent store
      this.removeMessage(messageId);
    }
  }

  // Dead Letter Queue
  moveToDLQ(message) {
    this.dlq.push({
      ...message,
      movedAt: new Date(),
      reason: 'Max retries exceeded'
    });
    console.log(`Message moved to DLQ: ${message.id}`);
  }

  // Message TTL (Time To Live)
  publishWithTTL(queueName, message, ttl) {
    const messageWithTTL = {
      ...message,
      ttl,
      expiresAt: new Date(Date.now() + ttl)
    };
    this.queues.get(queueName).enqueue(messageWithTTL);
  }

  // Priority Queues
  publishWithPriority(queueName, message, priority) {
    const queue = this.queues.get(queueName);
    const messages = queue.messages;
    
    // Insert based on priority
    let inserted = false;
    for (let i = 0; i < messages.length; i++) {
      if (priority > (messages[i].priority || 0)) {
        messages.splice(i, 0, { ...message, priority });
        inserted = true;
        break;
      }
    }
    
    if (!inserted) {
      messages.push({ ...message, priority });
    }
  }

  findMessage(messageId) {
    return this.persistentStore.find(m => m.message.id === messageId);
  }

  removeMessage(messageId) {
    const index = this.persistentStore.findIndex(m => m.message.id === messageId);
    if (index > -1) {
      this.persistentStore.splice(index, 1);
    }
  }
}

// ============================================
// 5. POPULAR MESSAGE BROKERS
// ============================================

/**
 * 1. RABBITMQ
 *    - AMQP protocol
 *    - Flexible routing
 *    - Good for complex routing
 *    - Reliable delivery
 * 
 * 2. APACHE KAFKA
 *    - High throughput
 *    - Event streaming
 *    - Distributed
 *    - Good for big data
 * 
 * 3. REDIS
 *    - In-memory
 *    - Fast
 *    - Simple pub/sub
 *    - Good for caching + messaging
 * 
 * 4. AWS SQS
 *    - Managed service
 *    - Serverless
 *    - Auto-scaling
 *    - Cloud-native
 * 
 * 5. APACHE ACTIVEMQ
 *    - JMS support
 *    - Multiple protocols
 *    - Enterprise features
 */

// ============================================
// 6. EXCHANGE TYPES
// ============================================

/**
 * 1. DIRECT EXCHANGE
 *    - Exact routing key match
 *    - One-to-one
 *    - Use case: Task queues
 */

class DirectExchangeExample {
  constructor(broker) {
    this.broker = broker;
    this.broker.createExchange('orders', 'direct');
    this.broker.createQueue('order.process');
    this.broker.createQueue('order.notify');
    
    // Bind queues with routing keys
    this.broker.bindQueue('order.process', 'orders', 'process');
    this.broker.bindQueue('order.notify', 'orders', 'notify');
  }

  createOrder(order) {
    // Route to specific queue based on routing key
    this.broker.publish('orders', 'process', order);
    this.broker.publish('orders', 'notify', order);
  }
}

/**
 * 2. TOPIC EXCHANGE
 *    - Pattern-based routing
 *    - Wildcards: * (single), # (multiple)
 *    - Use case: Event routing
 */

class TopicExchangeExample {
  constructor(broker) {
    this.broker = broker;
    this.broker.createExchange('events', 'topic');
    this.broker.createQueue('user.events');
    this.broker.createQueue('order.events');
    this.broker.createQueue('all.events');
    
    // Bind with patterns
    this.broker.bindQueue('user.events', 'events', 'user.*');
    this.broker.bindQueue('order.events', 'events', 'order.*');
    this.broker.bindQueue('all.events', 'events', '#');
  }

  publishEvent(eventType, data) {
    // user.created, order.completed, etc.
    this.broker.publish('events', eventType, data);
  }
}

/**
 * 3. FANOUT EXCHANGE
 *    - Broadcast to all queues
 *    - No routing key needed
 *    - Use case: Notifications
 */

class FanoutExchangeExample {
  constructor(broker) {
    this.broker = broker;
    this.broker.createExchange('notifications', 'fanout');
    this.broker.createQueue('email.notify');
    this.broker.createQueue('sms.notify');
    this.broker.createQueue('push.notify');
    
    // All queues receive all messages
    this.broker.bindQueue('email.notify', 'notifications');
    this.broker.bindQueue('sms.notify', 'notifications');
    this.broker.bindQueue('push.notify', 'notifications');
  }

  sendNotification(message) {
    // All queues receive the message
    this.broker.publish('notifications', '', message);
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Message Brokers are advanced message routing systems
 * 2. Provide routing, persistence, reliability
 * 3. Support multiple messaging patterns
 * 4. Exchange types: Direct, Topic, Fanout
 * 5. Features: Persistence, ACK, DLQ, TTL, Priority
 * 
 * NEXT STEPS:
 * - Learn messaging patterns
 * - Explore specific brokers (RabbitMQ, Kafka)
 * - Practice with examples
 */

export {
  AdvancedMessageBroker,
  MessageBrokerArchitecture,
  FeatureRichBroker,
  DirectExchangeExample,
  TopicExchangeExample,
  FanoutExchangeExample
};
