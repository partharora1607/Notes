/**
 * ============================================
 * POINT-TO-POINT MESSAGING PATTERN
 * ============================================
 * 
 * This file covers:
 * - What is Point-to-Point
 * - How it works
 * - Use cases
 * - Examples
 */

// ============================================
// 1. WHAT IS POINT-TO-POINT?
// ============================================

/**
 * POINT-TO-POINT: One producer sends message to one consumer
 * 
 * Characteristics:
 * - One-to-one communication
 * - Message consumed by single consumer
 * - FIFO (First In First Out)
 * - Load balancing across consumers
 * - Each message processed once
 * 
 * Analogy:
 * Like a task queue - one task goes to one worker
 */

// ============================================
// 2. BASIC IMPLEMENTATION
// ============================================

class PointToPointQueue {
  constructor(name) {
    this.name = name;
    this.messages = [];
    this.consumers = [];
  }

  // Producer sends message
  send(message) {
    this.messages.push({
      id: Date.now(),
      data: message,
      timestamp: new Date()
    });
    console.log(`Message sent to queue ${this.name}`);
    this.distribute();
  }

  // Consumer registers
  subscribe(consumerId, callback) {
    this.consumers.push({ id: consumerId, callback });
    console.log(`Consumer ${consumerId} subscribed to ${this.name}`);
    this.distribute();
  }

  // Distribute messages to consumers (round-robin)
  distribute() {
    while (this.messages.length > 0 && this.consumers.length > 0) {
      const message = this.messages.shift();
      const consumer = this.consumers[0]; // Round-robin
      
      // Move to end for round-robin
      this.consumers.push(this.consumers.shift());
      
      consumer.callback(message);
    }
  }
}

// ============================================
// 3. USE CASES
// ============================================

/**
 * USE CASES:
 * 
 * 1. Task Queues
 *    - Background jobs
 *    - Image processing
 *    - Email sending
 * 
 * 2. Order Processing
 *    - One order, one processor
 *    - Sequential processing
 * 
 * 3. Work Distribution
 *    - Load balancing
 *    - Parallel processing
 * 
 * 4. Request-Response
 *    - RPC calls
 *    - Service requests
 */

// ============================================
// 4. EXAMPLE: TASK QUEUE
// ============================================

class TaskQueue {
  constructor() {
    this.queue = new PointToPointQueue('tasks');
    this.setupConsumers();
  }

  // Producer: Add task
  addTask(task) {
    this.queue.send({
      type: task.type,
      data: task.data,
      priority: task.priority || 0
    });
  }

  // Consumer: Process task
  setupConsumers() {
    // Worker 1
    this.queue.subscribe('worker-1', async (message) => {
      console.log(`Worker 1 processing: ${message.data.type}`);
      await this.processTask(message.data);
    });

    // Worker 2
    this.queue.subscribe('worker-2', async (message) => {
      console.log(`Worker 2 processing: ${message.data.type}`);
      await this.processTask(message.data);
    });

    // Worker 3
    this.queue.subscribe('worker-3', async (message) => {
      console.log(`Worker 3 processing: ${message.data.type}`);
      await this.processTask(message.data);
    });
  }

  async processTask(task) {
    switch (task.type) {
      case 'email':
        await this.sendEmail(task.data);
        break;
      case 'image':
        await this.processImage(task.data);
        break;
      case 'report':
        await this.generateReport(task.data);
        break;
    }
  }

  async sendEmail(data) {
    console.log(`Sending email to ${data.to}`);
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  async processImage(data) {
    console.log(`Processing image ${data.url}`);
    await new Promise(resolve => setTimeout(resolve, 2000));
  }

  async generateReport(data) {
    console.log(`Generating report for ${data.userId}`);
    await new Promise(resolve => setTimeout(resolve, 3000));
  }
}

// Usage
const taskQueue = new TaskQueue();

// Add tasks
taskQueue.addTask({ type: 'email', data: { to: 'user@example.com' } });
taskQueue.addTask({ type: 'image', data: { url: 'image.jpg' } });
taskQueue.addTask({ type: 'report', data: { userId: 123 } });
taskQueue.addTask({ type: 'email', data: { to: 'admin@example.com' } });

// ============================================
// 5. EXAMPLE: ORDER PROCESSING
// ============================================

class OrderProcessingQueue {
  constructor() {
    this.queue = new PointToPointQueue('orders');
    this.setupProcessors();
  }

  // Producer: Create order
  createOrder(order) {
    this.queue.send({
      orderId: order.id,
      items: order.items,
      amount: order.amount,
      customerId: order.customerId
    });
    return { success: true, orderId: order.id };
  }

  // Consumer: Process order
  setupProcessors() {
    // Multiple processors for load balancing
    for (let i = 1; i <= 3; i++) {
      this.queue.subscribe(`processor-${i}`, async (message) => {
        await this.processOrder(message.data);
      });
    }
  }

  async processOrder(order) {
    console.log(`Processing order ${order.orderId}`);
    
    // Step 1: Validate
    await this.validateOrder(order);
    
    // Step 2: Process payment
    await this.processPayment(order);
    
    // Step 3: Update inventory
    await this.updateInventory(order);
    
    // Step 4: Send confirmation
    await this.sendConfirmation(order);
    
    console.log(`Order ${order.orderId} processed successfully`);
  }

  async validateOrder(order) {
    console.log(`Validating order ${order.orderId}`);
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  async processPayment(order) {
    console.log(`Processing payment for order ${order.orderId}`);
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  async updateInventory(order) {
    console.log(`Updating inventory for order ${order.orderId}`);
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  async sendConfirmation(order) {
    console.log(`Sending confirmation for order ${order.orderId}`);
    await new Promise(resolve => setTimeout(resolve, 300));
  }
}

// Usage
const orderQueue = new OrderProcessingQueue();

orderQueue.createOrder({
  id: 'ORD001',
  items: ['item1', 'item2'],
  amount: 100,
  customerId: 1
});

orderQueue.createOrder({
  id: 'ORD002',
  items: ['item3'],
  amount: 50,
  customerId: 2
});

// ============================================
// 6. LOAD BALANCING WITH MULTIPLE CONSUMERS
// ============================================

class LoadBalancedQueue {
  constructor() {
    this.queue = new PointToPointQueue('work');
    this.consumerStats = new Map();
  }

  addWork(work) {
    this.queue.send(work);
  }

  setupConsumers(count) {
    for (let i = 1; i <= count; i++) {
      const consumerId = `consumer-${i}`;
      this.consumerStats.set(consumerId, { processed: 0 });
      
      this.queue.subscribe(consumerId, async (message) => {
        const stats = this.consumerStats.get(consumerId);
        stats.processed++;
        
        console.log(`${consumerId} processing work ${message.data.id}`);
        await this.doWork(message.data);
        console.log(`${consumerId} completed. Total processed: ${stats.processed}`);
      });
    }
  }

  async doWork(work) {
    // Simulate work
    await new Promise(resolve => setTimeout(resolve, work.duration || 1000));
  }

  getStats() {
    return Array.from(this.consumerStats.entries()).map(([id, stats]) => ({
      consumer: id,
      processed: stats.processed
    }));
  }
}

// Usage
const lbQueue = new LoadBalancedQueue();
lbQueue.setupConsumers(5); // 5 workers

// Add work
for (let i = 1; i <= 20; i++) {
  lbQueue.addWork({ id: i, duration: 500 });
}

// Check stats after processing
setTimeout(() => {
  console.log('Consumer Stats:', lbQueue.getStats());
}, 15000);

// ============================================
// 7. PRIORITY QUEUE (VARIATION)
// ============================================

class PriorityPointToPointQueue {
  constructor(name) {
    this.name = name;
    this.messages = [];
    this.consumers = [];
  }

  send(message, priority = 0) {
    const msg = {
      id: Date.now(),
      data: message,
      priority,
      timestamp: new Date()
    };

    // Insert based on priority
    let inserted = false;
    for (let i = 0; i < this.messages.length; i++) {
      if (priority > this.messages[i].priority) {
        this.messages.splice(i, 0, msg);
        inserted = true;
        break;
      }
    }

    if (!inserted) {
      this.messages.push(msg);
    }

    this.distribute();
  }

  subscribe(consumerId, callback) {
    this.consumers.push({ id: consumerId, callback });
    this.distribute();
  }

  distribute() {
    while (this.messages.length > 0 && this.consumers.length > 0) {
      const message = this.messages.shift();
      const consumer = this.consumers[0];
      this.consumers.push(this.consumers.shift());
      consumer.callback(message);
    }
  }
}

// Usage
const priorityQueue = new PriorityPointToPointQueue();

priorityQueue.subscribe('worker', (message) => {
  console.log(`Processing priority ${message.priority}: ${message.data.task}`);
});

priorityQueue.send({ task: 'Low priority task' }, 1);
priorityQueue.send({ task: 'High priority task' }, 10);
priorityQueue.send({ task: 'Medium priority task' }, 5);

// High priority processed first

// ============================================
// SUMMARY
// ============================================

/**
 * KEY POINTS:
 * 
 * 1. Point-to-Point: One producer, one consumer per message
 * 2. Load balancing: Multiple consumers share work
 * 3. FIFO: Messages processed in order
 * 4. Use cases: Task queues, order processing, work distribution
 * 5. Each message consumed once
 * 
 * BENEFITS:
 * - Load balancing
 * - Guaranteed delivery
 * - Order preservation
 * - Scalability
 */

export {
  PointToPointQueue,
  TaskQueue,
  OrderProcessingQueue,
  LoadBalancedQueue,
  PriorityPointToPointQueue
};
