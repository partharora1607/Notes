/**
 * ============================================
 * AWS SQS (SIMPLE QUEUE SERVICE)
 * ============================================
 * 
 * This file covers:
 * - What is AWS SQS
 * - Standard vs FIFO queues
 * - Examples
 * - Best practices
 */

// ============================================
// 1. WHAT IS AWS SQS?
// ============================================

/**
 * AWS SQS: Managed message queuing service
 * 
 * Features:
 * - Fully managed
 * - Auto-scaling
 * - Serverless
 * - Pay-per-use
 * - Integration with AWS services
 * 
 * Queue Types:
 * - Standard: High throughput, best-effort ordering
 * - FIFO: Exactly-once, ordered delivery
 */

// ============================================
// 2. STANDARD QUEUE EXAMPLE
// ============================================

class AWSSQSStandard {
  constructor(sqsClient) {
    this.sqs = sqsClient;
    this.queueUrl = null;
  }

  async createQueue(queueName) {
    // const params = {
    //   QueueName: queueName
    // };
    // const result = await this.sqs.createQueue(params).promise();
    // this.queueUrl = result.QueueUrl;
    this.queueUrl = `https://sqs.region.amazonaws.com/account/${queueName}`;
    console.log(`Queue created: ${this.queueUrl}`);
  }

  async sendMessage(message) {
    // const params = {
    //   QueueUrl: this.queueUrl,
    //   MessageBody: JSON.stringify(message)
    // };
    // await this.sqs.sendMessage(params).promise();
    console.log(`Message sent:`, message);
  }

  async receiveMessages(maxMessages = 10) {
    // const params = {
    //   QueueUrl: this.queueUrl,
    //   MaxNumberOfMessages: maxMessages,
    //   WaitTimeSeconds: 20 // Long polling
    // };
    // const result = await this.sqs.receiveMessage(params).promise();
    // return result.Messages || [];
    return [];
  }

  async deleteMessage(receiptHandle) {
    // await this.sqs.deleteMessage({
    //   QueueUrl: this.queueUrl,
    //   ReceiptHandle: receiptHandle
    // }).promise();
    console.log(`Message deleted`);
  }
}

// ============================================
// 3. FIFO QUEUE EXAMPLE
// ============================================

class AWSSQSFIFO {
  constructor(sqsClient) {
    this.sqs = sqsClient;
    this.queueUrl = null;
  }

  async createQueue(queueName) {
    // const params = {
    //   QueueName: `${queueName}.fifo`,
    //   Attributes: {
    //     FifoQueue: 'true',
    //     ContentBasedDeduplication: 'true'
    //   }
    // };
    // const result = await this.sqs.createQueue(params).promise();
    this.queueUrl = `https://sqs.region.amazonaws.com/account/${queueName}.fifo`;
    console.log(`FIFO Queue created: ${this.queueUrl}`);
  }

  async sendMessage(message, messageGroupId, messageDeduplicationId) {
    // const params = {
    //   QueueUrl: this.queueUrl,
    //   MessageBody: JSON.stringify(message),
    //   MessageGroupId: messageGroupId, // Required for FIFO
    //   MessageDeduplicationId: messageDeduplicationId
    // };
    // await this.sqs.sendMessage(params).promise();
    console.log(`FIFO Message sent:`, message);
  }
}

// ============================================
// 4. EXAMPLE: ORDER PROCESSING
// ============================================

class SQSOrderProcessing {
  constructor(sqs) {
    this.sqs = new AWSSQSStandard(sqs);
  }

  async setup() {
    await this.sqs.createQueue('orders');
  }

  async createOrder(order) {
    await this.sqs.sendMessage({
      type: 'order.created',
      orderId: order.id,
      amount: order.amount
    });
  }

  async processOrders() {
    while (true) {
      const messages = await this.sqs.receiveMessages();
      
      for (const message of messages) {
        try {
          const order = JSON.parse(message.Body);
          await this.processOrder(order);
          await this.sqs.deleteMessage(message.ReceiptHandle);
        } catch (error) {
          console.error('Error processing order:', error);
        }
      }
    }
  }

  async processOrder(order) {
    console.log(`Processing order: ${order.orderId}`);
    // Process order...
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY POINTS:
 * 
 * 1. AWS SQS: Managed queue service
 * 2. Standard: High throughput
 * 3. FIFO: Ordered, exactly-once
 * 4. Long polling for efficiency
 * 5. Auto-scaling and serverless
 */

export {
  AWSSQSStandard,
  AWSSQSFIFO,
  SQSOrderProcessing
};
