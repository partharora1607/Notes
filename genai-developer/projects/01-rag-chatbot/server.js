/**
 * ============================================
 * RAG CHATBOT - COMPLETE PROJECT
 * ============================================
 * 
 * This is a complete RAG (Retrieval Augmented Generation) chatbot
 * that can answer questions based on uploaded documents.
 * 
 * Features:
 * - Document ingestion (PDF, TXT)
 * - Text chunking
 * - Embeddings generation
 * - Vector storage (in-memory, easily replaceable with Pinecone)
 * - RAG query endpoint
 * - Simple web UI
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { RAGSystem } from './lib/rag-system.js';
import { DocumentLoader } from './lib/document-loader.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Serve enhanced UI by default
app.get('/', (req, res) => {
  res.sendFile('chat-ui.html', { root: './public' });
});

// Initialize RAG system
const ragSystem = new RAGSystem({
  openaiApiKey: process.env.OPENAI_API_KEY
});

// ============================================
// API ROUTES
// ============================================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'RAG Chatbot API is running' });
});

// Ingest documents
app.post('/api/ingest', async (req, res) => {
  try {
    const { text, metadata = {} } = req.body;
    
    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    // Load and process document
    const documentLoader = new DocumentLoader();
    const chunks = documentLoader.chunkText(text, {
      chunkSize: 500,
      overlap: 50
    });

    // Ingest chunks into RAG system
    const result = await ragSystem.ingest(chunks, metadata);

    res.json({
      success: true,
      chunksProcessed: result.chunksProcessed,
      message: 'Document ingested successfully'
    });
  } catch (error) {
    console.error('Ingestion error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Query endpoint (RAG)
app.post('/api/query', async (req, res) => {
  try {
    const { question, topK = 3 } = req.body;

    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }

    // Query RAG system
    const result = await ragSystem.query(question, { topK });

    res.json({
      answer: result.answer,
      sources: result.sources,
      metadata: {
        tokensUsed: result.tokensUsed,
        model: result.model
      }
    });
  } catch (error) {
    console.error('Query error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get stats
app.get('/api/stats', (req, res) => {
  const stats = ragSystem.getStats();
  res.json(stats);
});

// Clear all documents
app.delete('/api/clear', (req, res) => {
  ragSystem.clear();
  res.json({ success: true, message: 'All documents cleared' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 RAG Chatbot server running on http://localhost:${PORT}`);
  console.log(`📝 API endpoints:`);
  console.log(`   POST /api/ingest - Ingest documents`);
  console.log(`   POST /api/query - Query with RAG`);
  console.log(`   GET  /api/stats - Get statistics`);
  console.log(`   DELETE /api/clear - Clear all documents`);
});
