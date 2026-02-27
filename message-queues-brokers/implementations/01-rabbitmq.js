/**
 * ============================================
 * RABBITMQ IMPLEMENTATION
 * ============================================
 * 
 * This file covers:
 * - What is RabbitMQ
 * - Installation and setup
 * - Basic concepts
 * - Examples with amqplib
 * - Exchange types
 * - Best practices
 */

// ============================================
// 1. WHAT IS RABBITMQ?
// ============================================

/**
 * RABBITMQ: Open-source message broker software
 * 
 * Features:
 * - AMQP (Advanced Message Queuing Protocol)
 * - Multiple messaging patterns
 * - Reliable message delivery
 * - Flexible routing
 * - Management UI
 * - Clustering support
 * 
 * Use Cases:
 * - Task queues
 * - Microservices communication
 * - Event-driven architecture
 * - Work distribution
 */

// ============================================
// 2. INSTALLATION
// ============================================

/**
 * INSTALLATION:
 * 
 * macOS:
 * brew install rabbitmq
 * brew services start rabbitmq
 * 
 * Docker:
 * docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3-management
 * 
 * Management UI: http://localhost:15672
 * Default credentials: guest/guest
 * 
 * npm install amqplib
 */

// ============================================
// 3. BASIC CONCEPTS
// ============================================

/**
 * CONCEPTS:
 * 
 * 1. Producer: Sends messages
 * 2. Consumer: Receives messages
 * 3. Queue: Stores messages
 * 4. Exchange: Routes messages
 * 5. Binding: Links exchange to queue
 * 6. Routing Key: Determines routing
 */

// ============================================
// 4. BASIC EXAMPLE (Conceptual)
// ============================================

/**
 * Producer Example:
 */

class RabbitMQProducer {
  constructor(connection) {
    this.connection = connection;
    this.channel = null;
  }

  async connect() {
    this.channel = await this.connection.createChannel();
  }

  async sendMessage(queue, message) {
    // Assert queue exists
    await this.channel.assertQueue(queue, {
      durable: true // Survive broker restart
    });

    // Send message
    this.channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)), {
      persistent: true // Persist to disk
    });

    console.log(`Message sent to ${queue}`);
  }

  async close() {
    await this.channel.close();
  }
}

/**
 * Consumer Example:
 */

class RabbitMQConsumer {
  constructor(connection) {
    this.connection = connection;
    this.channel = null;
  }

  async connect() {
    this.channel = await this.connection.createChannel();
  }

  async consume(queue, callback) {
    // Assert queue exists
    await this.channel.assertQueue(queue, {
      durable: true
    });

    // Set prefetch (process one at a time)
    await this.channel.prefetch(1);

    // Consume messages
    await this.channel.consume(queue, async (message) => {
      if (message) {
        try {
          const content = JSON.parse(message.content.toString());
          await callback(content);
          
          // Acknowledge message
          this.channel.ack(message);
        } catch (error) {
          console.error('Error processing message:', error);
          // Reject and requeue
          this.channel.nack(message, false, true);
        }
      }
    });

    console.log(`Consuming from ${queue}`);
  }

  async close() {
    await this.channel.close();
  }
}

// ============================================
// 5. EXCHANGE TYPES
// ============================================

/**
 * DIRECT EXCHANGE:
 * - Exact routing key match
 * - One-to-one routing
 */

class DirectExchangeExample {
  async setup(channel) {
    const exchange = 'orders';
    const queue1 = 'order.process';
    const queue2 = 'order.notify';

    await channel.assertExchange(exchange, 'direct', { durable: true });
    await channel.assertQueue(queue1, { durable: true });
    await channel.assertQueue(queue2, { durable: true });

    // Bind queues with routing keys
    await channel.bindQueue(queue1, exchange, 'process');
    await channel.bindQueue(queue2, exchange, 'notify');

    // Publish
    channel.publish(exchange, 'process', Buffer.from(JSON.stringify({ orderId: 1 })));
    channel.publish(exchange, 'notify', Buffer.from(JSON.stringify({ orderId: 1 })));
  }
}

/**
 * TOPIC EXCHANGE:
 * - Pattern-based routing
 * - Wildcards: * (single word), # (multiple words)
 */

class TopicExchangeExample {
  async setup(channel) {
    const exchange = 'events';
    const queue1 = 'user.events';
    const queue2 = 'order.events';
    const queue3 = 'all.events';

    await channel.assertExchange(exchange, 'topic', { durable: true });
    await channel.assertQueue(queue1, { durable: true });
    await channel.assertQueue(queue2, { durable: true });
    await channel.assertQueue(queue3, { durable: true });

    // Bind with patterns
    await channel.bindQueue(queue1, exchange, 'user.*');
    await channel.bindQueue(queue2, exchange, 'order.*');
    await channel.bindQueue(queue3, exchange, '#');

    // Publish
    channel.publish(exchange, 'user.created', Buffer.from(JSON.stringify({ userId: 1 })));
    channel.publish(exchange, 'order.completed', Buffer.from(JSON.stringify({ orderId: 1 })));
  }
}

/**
 * FANOUT EXCHANGE:
 * - Broadcast to all queues
 * - No routing key needed
 */

class FanoutExchangeExample {
  async setup(channel) {
    const exchange = 'notifications';
    const queue1 = 'email.notify';
    const queue2 = 'sms.notify';
    const queue3 = 'push.notify';

    await channel.assertExchange(exchange, 'fanout', { durable: true });
    await channel.assertQueue(queue1, { durable: true });
    await channel.assertQueue(queue2, { durable: true });
    await channel.assertQueue(queue3, { durable: true });

    // Bind all queues
    await channel.bindQueue(queue1, exchange, '');
    await channel.bindQueue(queue2, exchange, '');
    await channel.bindQueue(queue3, exchange, '');

    // Publish (all queues receive)
    channel.publish(exchange, '', Buffer.from(JSON.stringify({ message: 'Hello' })));
  }
}

// ============================================
// 6. COMPLETE EXAMPLE
// ============================================

/**
 * Example: Task Queue with RabbitMQ
 */

class TaskQueueExample {
  async setup() {
    // Connection (conceptual)
    // const connection = await amqp.connect('amqp://localhost');
    // const channel = await connection.createChannel();

    // Create queue
    const queue = 'tasks';
    // await channel.assertQueue(queue, { durable: true });

    // Producer
    const producer = {
      async sendTask(task) {
        // await channel.sendToQueue(queue, Buffer.from(JSON.stringify(task)), {
        //   persistent: true
        // });
        console.log(`Task sent: ${task.type}`);
      }
    };

    // Consumer
    const consumer = {
      async processTasks() {
        // await channel.prefetch(1);
        // await channel.consume(queue, async (message) => {
        //   if (message) {
        //     const task = JSON.parse(message.content.toString());
        //     await this.processTask(task);
        //     channel.ack(message);
        //   }
        // });
      },

      async processTask(task) {
        console.log(`Processing task: ${task.type}`);
        // Process task...
      }
    };

    return { producer, consumer };
  }
}

// ============================================
// 7. BEST PRACTICES
// ============================================

/**
 * BEST PRACTICES:
 * 
 * 1. Use Durable Queues
 *    - Survive broker restarts
 *    - Persist messages
 * 
 * 2. Acknowledge Messages
 *    - ACK on success
 *    - NACK on failure
 *    - Use manual ACK
 * 
 * 3. Set Prefetch
 *    - Control message flow
 *    - Prevent overload
 * 
 * 4. Handle Errors
 *    - Try-catch in consumers
 *    - Dead letter queues
 *    - Retry logic
 * 
 * 5. Connection Management
 *    - Reuse connections
 *    - Handle disconnections
 *    - Connection pooling
 * 
 * 6. Message Format
 *    - Use JSON
 *    - Include metadata
 *    - Version messages
 */

// ============================================
// SUMMARY
// ============================================

/**
 * KEY POINTS:
 * 
 * 1. RabbitMQ: AMQP message broker
 * 2. Exchange types: Direct, Topic, Fanout
 * 3. Durable queues for reliability
 * 4. Manual acknowledgment
 * 5. Prefetch for flow control
 * 6. Dead letter queues for errors
 */

export {
  RabbitMQProducer,
  RabbitMQConsumer,
  DirectExchangeExample,
  TopicExchangeExample,
  FanoutExchangeExample,
  TaskQueueExample
};
