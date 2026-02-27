/**
 * ============================================
 * RAG SYSTEM - CORE IMPLEMENTATION
 * ============================================
 * 
 * Complete RAG system with:
 * - Embeddings generation
 * - Vector storage (in-memory)
 * - Similarity search
 * - Context augmentation
 * - LLM generation
 */

import OpenAI from 'openai';
import { cosineSimilarity } from './utils.js';

export class RAGSystem {
  constructor(options = {}) {
    this.openai = new OpenAI({ apiKey: options.openaiApiKey });
    this.embeddingsModel = options.embeddingsModel || 'text-embedding-3-small';
    this.llmModel = options.llmModel || 'gpt-3.5-turbo';
    
    // In-memory vector store
    // In production, use Pinecone, Weaviate, or Chroma
    this.vectorStore = [];
    this.stats = {
      documentsIngested: 0,
      totalChunks: 0,
      totalQueries: 0
    };
  }

  /**
   * Ingest documents into the vector store
   */
  async ingest(chunks, metadata = {}) {
    try {
      // Generate embeddings for all chunks
      const texts = chunks.map(chunk => chunk.text || chunk);
      const embeddings = await this.generateEmbeddings(texts);

      // Store chunks with embeddings
      for (let i = 0; i < chunks.length; i++) {
        this.vectorStore.push({
          id: `chunk_${Date.now()}_${i}`,
          text: chunks[i].text || chunks[i],
          embedding: embeddings[i],
          metadata: {
            ...metadata,
            chunkIndex: i,
            timestamp: new Date().toISOString()
          }
        });
      }

      this.stats.documentsIngested++;
      this.stats.totalChunks += chunks.length;

      return {
        chunksProcessed: chunks.length,
        totalChunks: this.stats.totalChunks
      };
    } catch (error) {
      console.error('Ingestion error:', error);
      throw new Error(`Failed to ingest documents: ${error.message}`);
    }
  }

  /**
   * Query the RAG system
   */
  async query(question, options = {}) {
    try {
      const { topK = 3 } = options;
      this.stats.totalQueries++;

      // 1. Generate embedding for the question
      const questionEmbedding = await this.generateEmbeddings([question]);
      const queryVector = questionEmbedding[0];

      // 2. Find similar chunks (retrieval)
      const similarChunks = this.findSimilarChunks(queryVector, topK);

      // 3. Build context from retrieved chunks
      const context = similarChunks
        .map((chunk, idx) => `[${idx + 1}] ${chunk.text}`)
        .join('\n\n');

      // 4. Generate answer using LLM (augmentation + generation)
      const answer = await this.generateAnswer(question, context);

      return {
        answer: answer.text,
        sources: similarChunks.map(chunk => ({
          text: chunk.text,
          metadata: chunk.metadata,
          similarity: chunk.similarity
        })),
        tokensUsed: answer.tokensUsed,
        model: this.llmModel
      };
    } catch (error) {
      console.error('Query error:', error);
      throw new Error(`Failed to query: ${error.message}`);
    }
  }

  /**
   * Generate embeddings using OpenAI
   */
  async generateEmbeddings(texts) {
    try {
      const response = await this.openai.embeddings.create({
        model: this.embeddingsModel,
        input: texts
      });

      return response.data.map(item => item.embedding);
    } catch (error) {
      console.error('Embedding generation error:', error);
      throw new Error(`Failed to generate embeddings: ${error.message}`);
    }
  }

  /**
   * Find similar chunks using cosine similarity
   */
  findSimilarChunks(queryVector, topK) {
    if (this.vectorStore.length === 0) {
      return [];
    }

    // Calculate similarity for all chunks
    const similarities = this.vectorStore.map(chunk => ({
      ...chunk,
      similarity: cosineSimilarity(queryVector, chunk.embedding)
    }));

    // Sort by similarity (highest first)
    similarities.sort((a, b) => b.similarity - a.similarity);

    // Return top K
    return similarities.slice(0, topK);
  }

  /**
   * Generate answer using LLM with context
   */
  async generateAnswer(question, context) {
    try {
      const systemPrompt = `You are a helpful assistant that answers questions based on the provided context.
If the answer is not in the context, say "I don't have enough information to answer this question based on the provided documents."
Always cite which source [1], [2], etc. you used when answering.`;

      const userPrompt = `Context:
${context}

Question: ${question}

Answer based on the context above:`;

      const response = await this.openai.chat.completions.create({
        model: this.llmModel,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.7,
        max_tokens: 500
      });

      return {
        text: response.choices[0].message.content,
        tokensUsed: response.usage.total_tokens
      };
    } catch (error) {
      console.error('LLM generation error:', error);
      throw new Error(`Failed to generate answer: ${error.message}`);
    }
  }

  /**
   * Get statistics
   */
  getStats() {
    return {
      ...this.stats,
      vectorStoreSize: this.vectorStore.length
    };
  }

  /**
   * Clear all documents
   */
  clear() {
    this.vectorStore = [];
    this.stats = {
      documentsIngested: 0,
      totalChunks: 0,
      totalQueries: 0
    };
  }
}
