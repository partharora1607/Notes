/**
 * ============================================
 * E-COMMERCE SYSTEM WITH MESSAGE QUEUES
 * ============================================
 * 
 * Complete example showing message queues in e-commerce
 */

class ECommerceSystem {
  constructor(broker) {
    this.broker = broker;
    this.setupQueues();
    this.setupConsumers();
  }

  setupQueues() {
    this.broker.createQueue('orders');
    this.broker.createQueue('payments');
    this.broker.createQueue('inventory');
    this.broker.createQueue('notifications');
    this.broker.createQueue('shipping');
  }

  setupConsumers() {
    // Order processor
    this.broker.subscribe('orders', async (message) => {
      const order = message.data;
      console.log(`Processing order: ${order.id}`);
      
      // Trigger payment
      this.broker.publish('payments', {
        orderId: order.id,
        amount: order.amount
      });
    });

    // Payment processor
    this.broker.subscribe('payments', async (message) => {
      console.log(`Processing payment for order: ${message.data.orderId}`);
      // Process payment...
      
      // Trigger inventory update
      this.broker.publish('inventory', {
        orderId: message.data.orderId,
        items: message.data.items
      });
    });

    // Inventory processor
    this.broker.subscribe('inventory', async (message) => {
      console.log(`Updating inventory for order: ${message.data.orderId}`);
      // Update inventory...
      
      // Trigger shipping
      this.broker.publish('shipping', {
        orderId: message.data.orderId
      });
    });

    // Shipping processor
    this.broker.subscribe('shipping', async (message) => {
      console.log(`Shipping order: ${message.data.orderId}`);
      // Create shipping label...
      
      // Send notification
      this.broker.publish('notifications', {
        type: 'order.shipped',
        orderId: message.data.orderId
      });
    });

    // Notification service
    this.broker.subscribe('notifications', async (message) => {
      console.log(`Sending notification: ${message.data.type}`);
      // Send email/SMS...
    });
  }

  // Create order
  createOrder(orderData) {
    this.broker.publish('orders', {
      id: orderData.id,
      items: orderData.items,
      amount: orderData.amount,
      customerId: orderData.customerId
    });
    return { success: true, orderId: orderData.id };
  }
}

// Usage
// const broker = new MessageBroker();
// const ecommerce = new ECommerceSystem(broker);
// ecommerce.createOrder({ id: 'ORD001', items: ['item1'], amount: 100, customerId: 1 });

export { ECommerceSystem };
