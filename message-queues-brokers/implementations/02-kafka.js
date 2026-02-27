/**
 * ============================================
 * APACHE KAFKA IMPLEMENTATION
 * ============================================
 * 
 * This file covers:
 * - What is Kafka
 * - Key concepts
 * - Producer/Consumer examples
 * - Topics and partitions
 * - Use cases
 */

// ============================================
// 1. WHAT IS KAFKA?
// ============================================

/**
 * APACHE KAFKA: Distributed event streaming platform
 * 
 * Features:
 * - High throughput
 * - Distributed and scalable
 * - Fault-tolerant
 * - Event streaming
 * - Real-time processing
 * 
 * Use Cases:
 * - Event streaming
 * - Log aggregation
 * - Real-time analytics
 * - Microservices communication
 * - Big data pipelines
 */

// ============================================
// 2. KEY CONCEPTS
// ============================================

/**
 * CONCEPTS:
 * 
 * 1. Topic: Category/stream of messages
 * 2. Partition: Topic split into partitions
 * 3. Producer: Publishes messages
 * 4. Consumer: Subscribes to topics
 * 5. Consumer Group: Multiple consumers
 * 6. Broker: Kafka server
 * 7. Offset: Message position
 */

// ============================================
// 3. PRODUCER EXAMPLE
// ============================================

class KafkaProducer {
  constructor() {
    // In real implementation:
    // this.producer = kafka.producer({ brokers: ['localhost:9092'] });
  }

  async connect() {
    // await this.producer.connect();
    console.log('Kafka producer connected');
  }

  async sendMessage(topic, message, partition = null) {
    // await this.producer.send({
    //   topic,
    //   messages: [{
    //     key: message.key || null,
    //     value: JSON.stringify(message.value),
    //     partition
    //   }]
    // });
    console.log(`Message sent to topic ${topic}:`, message);
  }

  async sendBatch(topic, messages) {
    // await this.producer.send({
    //   topic,
    //   messages: messages.map(msg => ({
    //     key: msg.key,
    //     value: JSON.stringify(msg.value)
    //   }))
    // });
    console.log(`Batch sent to topic ${topic}: ${messages.length} messages`);
  }

  async close() {
    // await this.producer.disconnect();
    console.log('Kafka producer disconnected');
  }
}

// ============================================
// 4. CONSUMER EXAMPLE
// ============================================

class KafkaConsumer {
  constructor(groupId) {
    this.groupId = groupId;
    // In real implementation:
    // this.consumer = kafka.consumer({ 
    //   groupId,
    //   brokers: ['localhost:9092']
    // });
  }

  async connect() {
    // await this.consumer.connect();
    console.log('Kafka consumer connected');
  }

  async subscribe(topics) {
    // await this.consumer.subscribe({ topics });
    console.log(`Subscribed to topics: ${topics.join(', ')}`);
  }

  async consume(callback) {
    // await this.consumer.run({
    //   eachMessage: async ({ topic, partition, message }) => {
    //     const value = JSON.parse(message.value.toString());
    //     await callback({
    //       topic,
    //       partition,
    //       offset: message.offset,
    //       key: message.key?.toString(),
    //       value
    //     });
    //   }
    // });
  }

  async close() {
    // await this.consumer.disconnect();
    console.log('Kafka consumer disconnected');
  }
}

// ============================================
// 5. EXAMPLE: EVENT STREAMING
// ============================================

class EventStreamingSystem {
  constructor() {
    this.producer = new KafkaProducer();
    this.consumers = [];
  }

  async setup() {
    await this.producer.connect();
  }

  // Publish event
  async publishEvent(eventType, eventData) {
    await this.producer.sendMessage('events', {
      key: eventType,
      value: {
        type: eventType,
        data: eventData,
        timestamp: new Date()
      }
    });
  }

  // Consumer for analytics
  async setupAnalyticsConsumer() {
    const consumer = new KafkaConsumer('analytics-group');
    await consumer.connect();
    await consumer.subscribe(['events']);
    
    await consumer.consume(async (message) => {
      console.log(`[Analytics] Processing event: ${message.value.type}`);
      // Process for analytics
    });

    this.consumers.push(consumer);
  }

  // Consumer for notifications
  async setupNotificationConsumer() {
    const consumer = new KafkaConsumer('notification-group');
    await consumer.connect();
    await consumer.subscribe(['events']);
    
    await consumer.consume(async (message) => {
      if (message.value.type === 'user.created') {
        console.log(`[Notification] Sending welcome to user`);
      }
    });

    this.consumers.push(consumer);
  }
}

// ============================================
// 6. EXAMPLE: LOG AGGREGATION
// ============================================

class LogAggregationSystem {
  constructor() {
    this.producer = new KafkaProducer();
  }

  async setup() {
    await this.producer.connect();
  }

  // Send log
  async log(level, message, metadata = {}) {
    await this.producer.sendMessage('logs', {
      key: level,
      value: {
        level,
        message,
        metadata,
        service: 'user-service',
        timestamp: new Date()
      }
    });
  }

  // Consumer for storage
  async setupLogStorageConsumer() {
    const consumer = new KafkaConsumer('log-storage-group');
    await consumer.connect();
    await consumer.subscribe(['logs']);
    
    await consumer.consume(async (message) => {
      // Store in database
      console.log(`[Storage] Storing log: ${message.value.level}`);
    });
  }

  // Consumer for alerting
  async setupAlertConsumer() {
    const consumer = new KafkaConsumer('alert-group');
    await consumer.connect();
    await consumer.subscribe(['logs']);
    
    await consumer.consume(async (message) => {
      if (message.value.level === 'ERROR') {
        console.log(`[Alert] Error detected: ${message.value.message}`);
      }
    });
  }
}

// ============================================
// 7. PARTITIONS AND SCALING
// ============================================

/**
 * PARTITIONS:
 * - Topic split into partitions
 * - Parallel processing
 * - Ordering within partition
 * - Load distribution
 */

class PartitionedTopicExample {
  async setup() {
    const producer = new KafkaProducer();
    await producer.connect();

    // Send to specific partition
    await producer.sendMessage('orders', {
      value: { orderId: 1, userId: 100 }
    }, 0); // Partition 0

    await producer.sendMessage('orders', {
      value: { orderId: 2, userId: 200 }
    }, 1); // Partition 1

    // Consumer group with multiple consumers
    // Each consumer handles different partitions
  }
}

// ============================================
// 8. KAFKA vs RABBITMQ
// ============================================

/**
 * KAFKA:
 * - Event streaming
 * - High throughput
 * - Distributed
 * - Long retention
 * - Replay capability
 * 
 * RABBITMQ:
 * - Message queuing
 * - Complex routing
 * - Lower latency
 * - Flexible patterns
 * - Management UI
 * 
 * CHOOSE KAFKA WHEN:
 * - Event streaming
 * - High throughput
 * - Need replay
 * - Big data
 * 
 * CHOOSE RABBITMQ WHEN:
 * - Task queues
 * - Complex routing
 * - Lower latency
 * - Traditional messaging
 */

// ============================================
// SUMMARY
// ============================================

/**
 * KEY POINTS:
 * 
 * 1. Kafka: Event streaming platform
 * 2. Topics and partitions for scaling
 * 3. Consumer groups for parallel processing
 * 4. High throughput and fault tolerance
 * 5. Use for event streaming, analytics, big data
 */

export {
  KafkaProducer,
  KafkaConsumer,
  EventStreamingSystem,
  LogAggregationSystem,
  PartitionedTopicExample
};
