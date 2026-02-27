/**
 * ============================================
 * WEBHOOKS - COMPLETE GUIDE
 * ============================================
 * 
 * This file covers:
 * - What are webhooks
 * - Incoming webhooks
 * - Outgoing webhooks
 * - Webhook security
 * - Retry mechanisms
 * - Webhook best practices
 */

// ============================================
// 1. WHAT ARE WEBHOOKS?
// ============================================

/**
 * WEBHOOKS: HTTP callbacks for event notifications
 * 
 * Types:
 * - Incoming: Receive webhooks from external services
 * - Outgoing: Send webhooks to external services
 * 
 * Use Cases:
 * - Payment notifications (Stripe, PayPal)
 * - Git repository events (GitHub, GitLab)
 * - Third-party integrations
 * - Event-driven architectures
 */

// ============================================
// 2. INCOMING WEBHOOKS
// ============================================

class IncomingWebhooks {
  // Basic webhook endpoint
  static basicEndpoint() {
    return {
      example: `
app.post('/webhooks/stripe', express.raw({ type: 'application/json' }), (req, res) => {
  const sig = req.headers['stripe-signature'];
  const payload = req.body;
  
  try {
    // Verify webhook signature
    const event = stripe.webhooks.constructEvent(
      payload,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
    
    // Handle event
    switch (event.type) {
      case 'payment_intent.succeeded':
        handlePaymentSuccess(event.data.object);
        break;
      case 'payment_intent.failed':
        handlePaymentFailure(event.data.object);
        break;
      default:
        console.log(\`Unhandled event type: \${event.type}\`);
    }
    
    res.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(400).send(\`Webhook Error: \${error.message}\`);
  }
});`
    };
  }

  // Webhook verification
  static webhookVerification() {
    const crypto = require('crypto');
    
    return {
      example: `
function verifyWebhookSignature(payload, signature, secret) {
  const hmac = crypto.createHmac('sha256', secret);
  const digest = hmac.update(payload).digest('hex');
  const expectedSignature = \`sha256=\${digest}\`;
  
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}

app.post('/webhooks/github', express.raw({ type: 'application/json' }), (req, res) => {
  const signature = req.headers['x-hub-signature-256'];
  const payload = JSON.stringify(req.body);
  
  if (!verifyWebhookSignature(payload, signature, process.env.GITHUB_WEBHOOK_SECRET)) {
    return res.status(401).send('Invalid signature');
  }
  
  // Process webhook
  const event = req.body;
  handleGitHubEvent(event);
  
  res.json({ received: true });
});`
    };
  }
}

// ============================================
// 3. OUTGOING WEBHOOKS
// ============================================

class OutgoingWebhooks {
  // Send webhook
  static sendWebhook() {
    const axios = require('axios');
    const crypto = require('crypto');
    
    return {
      example: `
async function sendWebhook(url, event, data, secret) {
  const payload = {
    event,
    data,
    timestamp: new Date().toISOString()
  };
  
  // Create signature
  const signature = createSignature(JSON.stringify(payload), secret);
  
  try {
    const response = await axios.post(url, payload, {
      headers: {
        'Content-Type': 'application/json',
        'X-Webhook-Signature': signature,
        'X-Webhook-Event': event
      },
      timeout: 5000
    });
    
    return { success: true, status: response.status };
  } catch (error) {
    throw new Error(\`Webhook delivery failed: \${error.message}\`);
  }
}

function createSignature(payload, secret) {
  const hmac = crypto.createHmac('sha256', secret);
  return hmac.update(payload).digest('hex');
}`
    };
  }

  // Webhook queue with retry
  static webhookQueue() {
    return {
      example: `
class WebhookQueue {
  constructor() {
    this.queue = [];
    this.processing = false;
  }
  
  async add(url, event, data, secret, retries = 3) {
    this.queue.push({ url, event, data, secret, retries });
    if (!this.processing) {
      this.process();
    }
  }
  
  async process() {
    this.processing = true;
    
    while (this.queue.length > 0) {
      const webhook = this.queue.shift();
      
      try {
        await sendWebhook(webhook.url, webhook.event, webhook.data, webhook.secret);
        console.log('Webhook delivered:', webhook.event);
      } catch (error) {
        console.error('Webhook failed:', error);
        
        if (webhook.retries > 0) {
          // Retry with exponential backoff
          const delay = Math.pow(2, 3 - webhook.retries) * 1000;
          setTimeout(() => {
            this.queue.push({
              ...webhook,
              retries: webhook.retries - 1
            });
          }, delay);
        } else {
          // Max retries reached, log for manual review
          console.error('Webhook failed after max retries:', webhook);
        }
      }
    }
    
    this.processing = false;
  }
}`
    };
  }
}

// ============================================
// 4. WEBHOOK SECURITY
// ============================================

class WebhookSecurity {
  static bestPractices() {
    return {
      signature: [
        'Always verify webhook signatures',
        'Use HMAC-SHA256',
        'Compare signatures securely (timing-safe)',
        'Store secrets securely'
      ],
      https: [
        'Only accept webhooks over HTTPS',
        'Validate SSL certificates',
        'Use TLS 1.2+'
      ],
      idempotency: [
        'Handle duplicate webhooks',
        'Use idempotency keys',
        'Check if event already processed',
        'Store processed event IDs'
      ],
      validation: [
        'Validate webhook payload',
        'Check required fields',
        'Validate data types',
        'Sanitize input'
      ]
    };
  }
}

// ============================================
// 5. WEBHOOK BEST PRACTICES
// ============================================

class WebhookBestPractices {
  static practices() {
    return {
      design: [
        'Use clear event names',
        'Include all necessary data',
        'Version your webhooks',
        'Document webhook format'
      ],
      reliability: [
        'Implement retry mechanism',
        'Use exponential backoff',
        'Log all webhook attempts',
        'Monitor webhook delivery'
      ],
      performance: [
        'Process webhooks asynchronously',
        'Use queues for webhook delivery',
        'Don\'t block on webhook processing',
        'Set appropriate timeouts'
      ]
    };
  }
}

module.exports = {
  IncomingWebhooks,
  OutgoingWebhooks,
  WebhookSecurity,
  WebhookBestPractices
};
