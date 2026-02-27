/**
 * ============================================
 * GENAI + BACKEND - OPENAI API INTEGRATION
 * ============================================
 * 
 * This file covers:
 * - OpenAI API setup
 * - Streaming responses
 * - Rate limiting
 * - Error handling
 * - Node.js/Express examples
 */

const OpenAI = require('openai');

class OpenAIIntegration {
  constructor(apiKey) {
    this.client = new OpenAI({ apiKey });
  }

  // Basic completion
  async complete(prompt, options = {}) {
    try {
      const response = await this.client.chat.completions.create({
        model: options.model || 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: options.temperature || 0.7,
        max_tokens: options.maxTokens || 500
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API error:', error);
      throw error;
    }
  }

  // Streaming
  async stream(prompt, options = {}) {
    const stream = await this.client.chat.completions.create({
      model: options.model || 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      stream: true
    });

    return stream;
  }

  // With retry logic
  async completeWithRetry(prompt, maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await this.complete(prompt);
      } catch (error) {
        if (i === maxRetries - 1) throw error;
        await this.delay(1000 * (i + 1)); // Exponential backoff
      }
    }
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Express.js example
class ExpressGenAI {
  constructor(app, openai) {
    this.app = app;
    this.openai = openai;
    this.setupRoutes();
  }

  setupRoutes() {
    // Chat endpoint
    this.app.post('/api/chat', async (req, res) => {
      try {
        const { message } = req.body;
        const response = await this.openai.complete(message);
        res.json({ response });
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    });

    // Streaming endpoint
    this.app.post('/api/chat/stream', async (req, res) => {
      try {
        const { message } = req.body;
        res.setHeader('Content-Type', 'text/event-stream');
        
        const stream = await this.openai.stream(message);
        for await (const chunk of stream) {
          const content = chunk.choices[0]?.delta?.content || '';
          res.write(`data: ${JSON.stringify({ content })}\n\n`);
        }
        res.end();
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    });
  }
}

export { OpenAIIntegration, ExpressGenAI };
