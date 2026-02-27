/**
 * ============================================
 * REDIS MESSAGE QUEUE
 * ============================================
 * 
 * This file covers:
 * - Redis Pub/Sub
 * - Redis Lists as queues
 * - Redis Streams
 * - Examples
 */

// ============================================
// 1. REDIS PUB/SUB
// ============================================

class RedisPubSub {
  constructor(redisClient) {
    this.client = redisClient;
    this.subscribers = new Map();
  }

  // Publish message
  async publish(channel, message) {
    // await this.client.publish(channel, JSON.stringify(message));
    console.log(`Published to ${channel}:`, message);
  }

  // Subscribe to channel
  async subscribe(channel, callback) {
    // const subscriber = this.client.duplicate();
    // await subscriber.connect();
    // await subscriber.subscribe(channel, (message) => {
    //   callback(JSON.parse(message));
    // });
    console.log(`Subscribed to ${channel}`);
  }
}

// ============================================
// 2. REDIS LISTS AS QUEUES
// ============================================

class RedisQueue {
  constructor(redisClient) {
    this.client = redisClient;
  }

  // Push to queue (right push)
  async enqueue(queueName, message) {
    // await this.client.rPush(queueName, JSON.stringify(message));
    console.log(`Enqueued to ${queueName}:`, message);
  }

  // Pop from queue (left pop)
  async dequeue(queueName) {
    // const message = await this.client.lPop(queueName);
    // return message ? JSON.parse(message) : null;
    return { id: 1, data: 'message' };
  }

  // Blocking pop (wait for message)
  async blockingDequeue(queueName, timeout = 0) {
    // const message = await this.client.blPop(queueName, timeout);
    // return message ? JSON.parse(message.element) : null;
    return { id: 1, data: 'message' };
  }

  // Get queue length
  async length(queueName) {
    // return await this.client.lLen(queueName);
    return 10;
  }
}

// ============================================
// 3. REDIS STREAMS
// ============================================

class RedisStreams {
  constructor(redisClient) {
    this.client = redisClient;
  }

  // Add message to stream
  async add(streamName, fields) {
    // await this.client.xAdd(streamName, '*', fields);
    console.log(`Added to stream ${streamName}:`, fields);
  }

  // Read from stream
  async read(streamName, count = 10) {
    // const messages = await this.client.xRead(
    //   { key: streamName, id: '0' },
    //   { COUNT: count }
    // );
    // return messages;
    return [];
  }

  // Consumer group
  async createGroup(streamName, groupName) {
    // await this.client.xGroupCreate(streamName, groupName, '0');
    console.log(`Created group ${groupName} for stream ${streamName}`);
  }

  // Read from consumer group
  async readGroup(streamName, groupName, consumerName, count = 10) {
    // const messages = await this.client.xReadGroup(
    //   groupName,
    //   consumerName,
    //   { key: streamName, id: '>' },
    //   { COUNT: count }
    // );
    // return messages;
    return [];
  }

  // Acknowledge message
  async acknowledge(streamName, groupName, messageId) {
    // await this.client.xAck(streamName, groupName, messageId);
    console.log(`Acknowledged message ${messageId}`);
  }
}

// ============================================
// 4. EXAMPLE: TASK QUEUE WITH REDIS
// ============================================

class RedisTaskQueue {
  constructor(redisClient) {
    this.queue = new RedisQueue(redisClient);
    this.queueName = 'tasks';
  }

  // Producer
  async addTask(task) {
    await this.queue.enqueue(this.queueName, {
      id: Date.now(),
      type: task.type,
      data: task.data
    });
  }

  // Consumer
  async processTasks(workerId) {
    while (true) {
      const task = await this.queue.blockingDequeue(this.queueName, 10);
      if (task) {
        console.log(`Worker ${workerId} processing:`, task);
        // Process task...
      }
    }
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY POINTS:
 * 
 * 1. Redis Pub/Sub: Simple pub/sub
 * 2. Redis Lists: Simple queues
 * 3. Redis Streams: Advanced messaging
 * 4. Fast and lightweight
 * 5. Good for caching + messaging
 */

export {
  RedisPubSub,
  RedisQueue,
  RedisStreams,
  RedisTaskQueue
};
