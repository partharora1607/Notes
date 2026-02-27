/**
 * ============================================
 * AI AGENT WITH TOOLS - COMPLETE PROJECT
 * ============================================
 * 
 * This project demonstrates OpenAI Function Calling (Tools API)
 * where an AI agent can call external functions/tools.
 * 
 * Features:
 * - Multiple tools (calculator, weather, search, time)
 * - Function calling with OpenAI
 * - Tool execution and result handling
 * - Multi-step agent reasoning
 * - Express API
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { AIAgent } from './lib/ai-agent.js';
import { ToolRegistry } from './lib/tools.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Serve enhanced UI by default
app.get('/', (req, res) => {
  res.sendFile('chat-ui.html', { root: './public' });
});

// Initialize agent and tools
const toolRegistry = new ToolRegistry();
const agent = new AIAgent({
  openaiApiKey: process.env.OPENAI_API_KEY,
  toolRegistry
});

// ============================================
// API ROUTES
// ============================================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'AI Agent API is running',
    availableTools: toolRegistry.getToolNames()
  });
});

// Chat with agent
app.post('/api/chat', async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Process with agent
    const result = await agent.process(message, conversationHistory);

    res.json({
      response: result.response,
      toolsUsed: result.toolsUsed,
      reasoning: result.reasoning,
      conversationHistory: result.conversationHistory
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get available tools
app.get('/api/tools', (req, res) => {
  const tools = toolRegistry.getAllTools();
  res.json({ tools });
});

// Start server
app.listen(PORT, () => {
  console.log(`🤖 AI Agent server running on http://localhost:${PORT}`);
  console.log(`📝 Available tools: ${toolRegistry.getToolNames().join(', ')}`);
  console.log(`📝 API endpoints:`);
  console.log(`   POST /api/chat - Chat with agent`);
  console.log(`   GET  /api/tools - List available tools`);
});
