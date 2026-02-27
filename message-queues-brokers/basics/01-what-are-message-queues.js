/**
 * ============================================
 * WHAT ARE MESSAGE QUEUES - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - What are Message Queues
 * - Why use Message Queues
 * - How Message Queues work
 * - Key Concepts
 * - Real-world examples
 */

// ============================================
// 1. WHAT ARE MESSAGE QUEUES?
// ============================================

/**
 * MESSAGE QUEUE: A form of asynchronous service-to-service communication
 * 
 * Definition:
 * - A queue that holds messages until they are processed
 * - Messages are sent by producers
 * - Messages are consumed by consumers
 * - Provides decoupling between services
 * 
 * Analogy:
 * Think of it like a post office:
 * - You drop a letter (message) in the mailbox (queue)
 * - The post office (message broker) holds it
 * - A mail carrier (consumer) picks it up and delivers it
 * - You don't need to wait for delivery
 */

// ============================================
// 2. WHY USE MESSAGE QUEUES?
// ============================================

/**
 * PROBLEMS SOLVED:
 * 
 * 1. Decoupling
 *    - Services don't need to know about each other
 *    - Producer doesn't wait for consumer
 *    - Easy to add/remove consumers
 * 
 * 2. Asynchronous Processing
 *    - Non-blocking operations
 *    - Better resource utilization
 *    - Improved user experience
 * 
 * 3. Scalability
 *    - Handle traffic spikes
 *    - Distribute load across consumers
 *    - Scale independently
 * 
 * 4. Reliability
 *    - Messages are persisted
 *    - Retry mechanisms
 *    - Dead letter queues
 * 
 * 5. Ordering
 *    - Process messages in order
 *    - Maintain sequence
 */

// Example: Without Message Queue (Synchronous)
class OrderServiceWithoutMQ {
  async processOrder(order) {
    // All these must complete before response
    await this.validatePayment(order);      // Blocking
    await this.updateInventory(order);       // Blocking
    await this.sendEmail(order);             // Blocking
    await this.updateAnalytics(order);       // Blocking
    
    return { success: true };
    // User waits for all operations
  }
}

// Example: With Message Queue (Asynchronous)
class OrderServiceWithMQ {
  async processOrder(order) {
    // Just send message and return
    await this.messageQueue.send('order.created', order);
    return { success: true, message: 'Order processing started' };
    // User gets immediate response
  }
}

// ============================================
// 3. HOW MESSAGE QUEUES WORK
// ============================================

/**
 * BASIC FLOW:
 * 
 * 1. Producer sends message to queue
 * 2. Message broker stores message
 * 3. Consumer receives message
 * 4. Consumer processes message
 * 5. Consumer acknowledges message
 * 6. Message is removed from queue
 */

// Conceptual Implementation
class SimpleMessageQueue {
  constructor() {
    this.queue = [];
    this.consumers = [];
  }

  // Producer sends message
  send(message) {
    this.queue.push({
      id: Date.now(),
      message,
      timestamp: new Date()
    });
    console.log(`Message sent: ${JSON.stringify(message)}`);
    this.notifyConsumers();
  }

  // Consumer subscribes
  subscribe(consumer) {
    this.consumers.push(consumer);
  }

  // Notify consumers when message arrives
  notifyConsumers() {
    if (this.queue.length > 0 && this.consumers.length > 0) {
      const message = this.queue.shift();
      const consumer = this.consumers[0]; // Simple: first consumer
      consumer.process(message);
    }
  }
}

// Usage
const queue = new SimpleMessageQueue();

// Consumer
queue.subscribe({
  process: (message) => {
    console.log(`Processing: ${JSON.stringify(message.message)}`);
  }
});

// Producer
queue.send({ type: 'order', id: 1, amount: 100 });

// ============================================
// 4. KEY CONCEPTS
// ============================================

/**
 * PRODUCER (Publisher/Sender):
 * - Sends messages to queue
 * - Doesn't wait for response
 * - Fire-and-forget
 */

class Producer {
  constructor(queue) {
    this.queue = queue;
  }

  sendMessage(topic, message) {
    this.queue.publish(topic, message);
    console.log(`Producer sent message to ${topic}`);
  }
}

/**
 * CONSUMER (Subscriber/Receiver):
 * - Receives messages from queue
 * - Processes messages
 * - Acknowledges completion
 */

class Consumer {
  constructor(queue, topic) {
    this.queue = queue;
    this.topic = topic;
    this.setupListener();
  }

  setupListener() {
    this.queue.subscribe(this.topic, (message) => {
      this.processMessage(message);
    });
  }

  processMessage(message) {
    console.log(`Consumer processing: ${JSON.stringify(message)}`);
    // Process message...
    this.acknowledge(message);
  }

  acknowledge(message) {
    console.log(`Message acknowledged: ${message.id}`);
  }
}

/**
 * QUEUE:
 * - Stores messages
 * - FIFO (First In First Out) typically
 * - Can have priorities
 */

class Queue {
  constructor(name) {
    this.name = name;
    this.messages = [];
  }

  enqueue(message) {
    this.messages.push(message);
  }

  dequeue() {
    return this.messages.shift();
  }

  isEmpty() {
    return this.messages.length === 0;
  }

  size() {
    return this.messages.length;
  }
}

/**
 * MESSAGE BROKER:
 * - Manages queues
 * - Routes messages
 * - Handles delivery
 * - Provides reliability
 */

class MessageBroker {
  constructor() {
    this.queues = new Map();
    this.subscribers = new Map();
  }

  createQueue(name) {
    if (!this.queues.has(name)) {
      this.queues.set(name, new Queue(name));
    }
    return this.queues.get(name);
  }

  publish(queueName, message) {
    const queue = this.queues.get(queueName);
    if (!queue) {
      throw new Error(`Queue ${queueName} does not exist`);
    }

    queue.enqueue({
      id: Date.now(),
      data: message,
      timestamp: new Date()
    });

    // Notify subscribers
    this.notifySubscribers(queueName);
  }

  subscribe(queueName, callback) {
    if (!this.subscribers.has(queueName)) {
      this.subscribers.set(queueName, []);
    }
    this.subscribers.get(queueName).push(callback);
  }

  notifySubscribers(queueName) {
    const queue = this.queues.get(queueName);
    const subscribers = this.subscribers.get(queueName) || [];

    if (!queue.isEmpty() && subscribers.length > 0) {
      const message = queue.dequeue();
      subscribers.forEach(callback => callback(message));
    }
  }
}

// ============================================
// 5. REAL-WORLD EXAMPLES
// ============================================

/**
 * EXAMPLE 1: E-commerce Order Processing
 */

class ECommerceOrderSystem {
  constructor(broker) {
    this.broker = broker;
    this.broker.createQueue('orders');
    this.broker.createQueue('payments');
    this.broker.createQueue('inventory');
    this.broker.createQueue('notifications');
  }

  // Producer: Create order
  createOrder(orderData) {
    this.broker.publish('orders', {
      type: 'order.created',
      data: orderData
    });
    return { success: true, orderId: orderData.id };
  }

  // Consumer: Process order
  setupOrderProcessor() {
    this.broker.subscribe('orders', (message) => {
      console.log(`Processing order: ${message.data.id}`);
      
      // Process payment
      this.broker.publish('payments', {
        type: 'payment.process',
        orderId: message.data.id,
        amount: message.data.amount
      });

      // Update inventory
      this.broker.publish('inventory', {
        type: 'inventory.update',
        orderId: message.data.id,
        items: message.data.items
      });
    });
  }

  // Consumer: Send notification
  setupNotificationService() {
    this.broker.subscribe('notifications', (message) => {
      console.log(`Sending notification: ${message.data.type}`);
      // Send email/SMS
    });
  }
}

// Usage
const broker = new MessageBroker();
const ecommerce = new ECommerceOrderSystem(broker);

ecommerce.setupOrderProcessor();
ecommerce.setupNotificationService();

// User creates order
ecommerce.createOrder({
  id: 'ORD001',
  amount: 100,
  items: ['item1', 'item2']
});

/**
 * EXAMPLE 2: Log Aggregation
 */

class LogAggregationSystem {
  constructor(broker) {
    this.broker = broker;
    this.broker.createQueue('logs');
  }

  // Producer: Application sends logs
  log(level, message, metadata = {}) {
    this.broker.publish('logs', {
      level,
      message,
      metadata,
      timestamp: new Date(),
      service: 'user-service'
    });
  }

  // Consumer: Aggregate logs
  setupLogAggregator() {
    this.broker.subscribe('logs', (message) => {
      // Store in database
      console.log(`Storing log: ${message.data.level} - ${message.data.message}`);
      
      // Alert on errors
      if (message.data.level === 'ERROR') {
        this.broker.publish('alerts', {
          type: 'error',
          message: message.data.message
        });
      }
    });
  }
}

/**
 * EXAMPLE 3: Image Processing
 */

class ImageProcessingSystem {
  constructor(broker) {
    this.broker = broker;
    this.broker.createQueue('images');
  }

  // Producer: Upload image
  uploadImage(imageData) {
    this.broker.publish('images', {
      type: 'image.uploaded',
      imageId: imageData.id,
      url: imageData.url
    });
    return { success: true, imageId: imageData.id };
  }

  // Consumer: Process image
  setupImageProcessor() {
    this.broker.subscribe('images', async (message) => {
      const { imageId, url } = message.data;
      
      console.log(`Processing image: ${imageId}`);
      
      // Resize
      await this.resizeImage(url, 'thumbnail');
      await this.resizeImage(url, 'medium');
      await this.resizeImage(url, 'large');
      
      // Generate thumbnails
      await this.generateThumbnails(url);
      
      console.log(`Image processing complete: ${imageId}`);
    });
  }

  async resizeImage(url, size) {
    // Simulate image processing
    return new Promise(resolve => setTimeout(resolve, 100));
  }

  async generateThumbnails(url) {
    // Simulate thumbnail generation
    return new Promise(resolve => setTimeout(resolve, 100));
  }
}

// ============================================
// 6. BENEFITS AND TRADE-OFFS
// ============================================

/**
 * BENEFITS:
 * 
 * ✅ Decoupling: Services independent
 * ✅ Scalability: Handle traffic spikes
 * ✅ Reliability: Message persistence
 * ✅ Asynchronous: Non-blocking
 * ✅ Load balancing: Distribute work
 * ✅ Resilience: Retry failed messages
 * 
 * TRADE-OFFS:
 * 
 * ❌ Complexity: Additional infrastructure
 * ❌ Latency: Slight delay (usually acceptable)
 * ❌ Eventual consistency: Not immediate
 * ❌ Debugging: Harder to trace
 * ❌ Ordering: May need special handling
 */

// ============================================
// 7. WHEN TO USE MESSAGE QUEUES
// ============================================

/**
 * USE MESSAGE QUEUES WHEN:
 * 
 * 1. Asynchronous Processing
 *    - Email sending
 *    - Image processing
 *    - Report generation
 * 
 * 2. Decoupling Services
 *    - Microservices architecture
 *    - Event-driven systems
 *    - Service independence
 * 
 * 3. Load Leveling
 *    - Handle traffic spikes
 *    - Smooth out processing
 *    - Rate limiting
 * 
 * 4. Reliability
 *    - Critical operations
 *    - Retry mechanisms
 *    - Guaranteed delivery
 * 
 * 5. Scalability
 *    - Multiple consumers
 *    - Horizontal scaling
 *    - Distributed processing
 */

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Message Queues enable asynchronous communication
 * 2. Producers send, Consumers receive
 * 3. Decouples services
 * 4. Improves scalability and reliability
 * 5. Use for async operations, decoupling, load leveling
 * 
 * NEXT STEPS:
 * - Learn about Message Brokers
 * - Understand different patterns
 * - Explore implementations (RabbitMQ, Kafka)
 */

export {
  SimpleMessageQueue,
  Producer,
  Consumer,
  Queue,
  MessageBroker,
  ECommerceOrderSystem,
  LogAggregationSystem,
  ImageProcessingSystem
};
