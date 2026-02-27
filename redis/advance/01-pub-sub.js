/**
 * ============================================
 * REDIS PUB/SUB (PUBLISH-SUBSCRIBE)
 * ============================================
 * 
 * 1. What is Pub/Sub
 * 2. Publishing Messages
 * 3. Subscribing to Channels
 * 4. Pattern Subscriptions
 * 5. Multiple Examples
 */

const redis = require('redis');

// ============================================
// 1. WHAT IS PUB/SUB
// ============================================

/**
 * PUB/SUB:
 * 
 * Publish-Subscribe messaging pattern.
 * Publishers send messages to channels.
 * Subscribers receive messages from channels.
 * 
 * Use Cases:
 * - Real-time notifications
 * - Event streaming
 * - Chat systems
 * - Microservices communication
 */

// ============================================
// 2. PUBLISHING MESSAGES
// ============================================

/**
 * PUBLISH:
 * 
 * Send message to a channel.
 */

// Create Publisher Client
const publisher = redis.createClient();

// Publish Message
const publishMessage = async (channel, message) => {
  const subscribers = await publisher.publish(channel, message);
  return subscribers;  // Number of subscribers that received the message
};

// ============================================
// 3. SUBSCRIBING TO CHANNELS
// ============================================

/**
 * SUBSCRIBE:
 * 
 * Receive messages from channels.
 */

// Create Subscriber Client
const subscriber = redis.createClient();

// Subscribe to Channel
const subscribeToChannel = async (channel) => {
  await subscriber.subscribe(channel, (message, channel) => {
    console.log(`Received message from ${channel}: ${message}`);
  });
};

// Subscribe to Multiple Channels
const subscribeToMultiple = async (channels) => {
  await subscriber.subscribe(channels, (message, channel) => {
    console.log(`Received from ${channel}: ${message}`);
  });
};

// ============================================
// 4. PATTERN SUBSCRIPTIONS
// ============================================

/**
 * PSUBSCRIBE:
 * 
 * Subscribe to channels matching a pattern.
 */

// Pattern Subscribe
const patternSubscribe = async () => {
  await subscriber.pSubscribe('news:*', (message, channel) => {
    console.log(`Received from ${channel}: ${message}`);
  });
};

// ============================================
// 5. COMPLETE PUB/SUB EXAMPLE
// ============================================

/**
 * EXAMPLE: Real-time Notifications
 */

// Publisher
const publishNotification = async (userId, notification) => {
  await publisher.publish(
    `notifications:${userId}`,
    JSON.stringify(notification)
  );
};

// Subscriber
const subscribeToNotifications = async (userId) => {
  await subscriber.subscribe(`notifications:${userId}`, (message) => {
    const notification = JSON.parse(message);
    console.log('Notification:', notification);
  });
};

/**
 * EXAMPLE: Chat System
 */

// Publish Chat Message
const sendChatMessage = async (roomId, userId, message) => {
  await publisher.publish(
    `chat:${roomId}`,
    JSON.stringify({
      userId,
      message,
      timestamp: Date.now()
    })
  );
};

// Subscribe to Chat Room
const joinChatRoom = async (roomId) => {
  await subscriber.subscribe(`chat:${roomId}`, (message) => {
    const chatMessage = JSON.parse(message);
    console.log(`${chatMessage.userId}: ${chatMessage.message}`);
  });
};

// ============================================
// SUMMARY
// ============================================

/**
 * PUB/SUB SUMMARY:
 * 
 * 1. Publish: publisher.publish(channel, message)
 * 2. Subscribe: subscriber.subscribe(channel, callback)
 * 3. Pattern: subscriber.pSubscribe(pattern, callback)
 * 4. Use Cases: Notifications, chat, events
 */