/**
 * ============================================
 * RAG IMPLEMENTATION - COMPLETE EXAMPLE
 * ============================================
 * 
 * This file covers:
 * - Complete RAG implementation
 * - Chunking strategies
 * - Query optimization
 * - Error handling
 * - Real-world example
 */

// ============================================
// 1. CHUNKING STRATEGIES
// ============================================

class ChunkingStrategies {
  // Fixed-size chunking
  static fixedSizeChunking(text, chunkSize = 500, overlap = 50) {
    const chunks = [];
    let start = 0;

    while (start < text.length) {
      const end = Math.min(start + chunkSize, text.length);
      const chunk = text.slice(start, end);
      
      chunks.push({
        text: chunk,
        start,
        end,
        size: chunk.length
      });

      start = end - overlap;
    }

    return chunks;
  }

  // Sentence-based chunking
  static sentenceBasedChunking(text, maxChunkSize = 500) {
    const sentences = text.split(/[.!?]+\s+/);
    const chunks = [];
    let currentChunk = '';

    for (const sentence of sentences) {
      if ((currentChunk + sentence).length > maxChunkSize && currentChunk) {
        chunks.push(currentChunk.trim());
        currentChunk = sentence;
      } else {
        currentChunk += (currentChunk ? '. ' : '') + sentence;
      }
    }

    if (currentChunk) {
      chunks.push(currentChunk.trim());
    }

    return chunks;
  }

  // Paragraph-based chunking
  static paragraphBasedChunking(text, maxChunkSize = 1000) {
    const paragraphs = text.split(/\n\n+/);
    const chunks = [];
    let currentChunk = '';

    for (const paragraph of paragraphs) {
      if ((currentChunk + paragraph).length > maxChunkSize && currentChunk) {
        chunks.push(currentChunk.trim());
        currentChunk = paragraph;
      } else {
        currentChunk += (currentChunk ? '\n\n' : '') + paragraph;
      }
    }

    if (currentChunk) {
      chunks.push(currentChunk.trim());
    }

    return chunks;
  }

  // Recursive chunking (tries different strategies)
  static recursiveChunking(text, chunkSize = 500) {
    // Try paragraph first
    if (text.length <= chunkSize) {
      return [text];
    }

    const paragraphs = text.split(/\n\n+/);
    if (paragraphs.length > 1) {
      const chunks = [];
      for (const para of paragraphs) {
        if (para.length <= chunkSize) {
          chunks.push(para);
        } else {
          // Recursively chunk
          chunks.push(...this.recursiveChunking(para, chunkSize));
        }
      }
      return chunks;
    }

    // Try sentences
    const sentences = text.split(/[.!?]+\s+/);
    if (sentences.length > 1) {
      return this.sentenceBasedChunking(text, chunkSize);
    }

    // Fall back to fixed size
    return this.fixedSizeChunking(text, chunkSize);
  }
}

// ============================================
// 2. COMPLETE RAG SYSTEM
// ============================================

class RAGSystem {
  constructor(embeddingModel, vectorDB, llm) {
    this.embeddingModel = embeddingModel;
    this.vectorDB = vectorDB;
    this.llm = llm;
    this.chunker = new ChunkingStrategies();
  }

  // Index documents
  async indexDocuments(documents, chunkingStrategy = 'recursive') {
    console.log('Indexing documents...');

    const allChunks = [];

    for (const doc of documents) {
      // Chunk document
      let chunks;
      switch (chunkingStrategy) {
        case 'fixed':
          chunks = this.chunker.fixedSizeChunking(doc.text);
          break;
        case 'sentence':
          chunks = this.chunker.sentenceBasedChunking(doc.text);
          break;
        case 'paragraph':
          chunks = this.chunker.paragraphBasedChunking(doc.text);
          break;
        default:
          chunks = this.chunker.recursiveChunking(doc.text);
      }

      // Generate embeddings
      const chunkTexts = chunks.map(c => typeof c === 'string' ? c : c.text);
      const embeddings = await this.embeddingModel.createBatchEmbeddings(chunkTexts);

      // Prepare for storage
      for (let i = 0; i < chunks.length; i++) {
        allChunks.push({
          id: `${doc.id}-chunk-${i}`,
          text: chunkTexts[i],
          embedding: embeddings[i].embedding,
          metadata: {
            source: doc.id,
            chunkIndex: i,
            ...doc.metadata
          }
        });
      }
    }

    // Store in vector DB
    await this.vectorDB.upsert(allChunks);

    console.log(`Indexed ${allChunks.length} chunks from ${documents.length} documents`);
    return { chunksIndexed: allChunks.length };
  }

  // Query system
  async query(question, topK = 5, includeMetadata = true) {
    console.log(`Querying: ${question}`);

    try {
      // 1. Embed question
      const queryEmbedding = await this.embeddingModel.createEmbedding(question);

      // 2. Retrieve relevant chunks
      const results = await this.vectorDB.query({
        vector: queryEmbedding.embedding,
        topK: topK,
        includeMetadata: includeMetadata
      });

      // 3. Extract chunks
      const relevantChunks = results.matches.map(match => ({
        text: match.metadata.text || match.text,
        score: match.score,
        source: match.metadata.source,
        metadata: match.metadata
      }));

      // 4. Build context
      const context = relevantChunks
        .map((chunk, i) => `[${i + 1}] ${chunk.text}`)
        .join('\n\n');

      // 5. Generate answer
      const prompt = this.buildPrompt(question, context);
      const answer = await this.llm.generate(prompt);

      return {
        answer,
        sources: relevantChunks.map(c => ({
          source: c.source,
          score: c.score,
          text: c.text.substring(0, 200) + '...'
        })),
        context: relevantChunks
      };
    } catch (error) {
      console.error('Error in RAG query:', error);
      throw error;
    }
  }

  // Build prompt
  buildPrompt(question, context) {
    return `You are a helpful assistant. Answer the question based on the provided context.

Context:
${context}

Question: ${question}

Instructions:
- Answer based only on the context provided
- If the answer is not in the context, say "I don't have enough information to answer this question"
- Cite sources using [1], [2], etc.
- Be concise and accurate

Answer:`;
  }
}

// ============================================
// 3. PDF RAG EXAMPLE
// ============================================

class PDFRAGSystem {
  constructor(ragSystem) {
    this.rag = ragSystem;
  }

  // Load PDF (conceptual - would use pdf-parse or similar)
  async loadPDF(pdfPath) {
    // In real implementation:
    // const pdf = await pdfParse(pdfPath);
    // return {
    //   text: pdf.text,
    //   metadata: {
    //     filename: pdfPath,
    //     pages: pdf.numpages
    //   }
    // };

    return {
      text: 'Sample PDF text content...',
      metadata: {
        filename: pdfPath,
        pages: 10
      }
    };
  }

  // Process PDF
  async processPDF(pdfPath) {
    console.log(`Processing PDF: ${pdfPath}`);

    // Load PDF
    const pdf = await this.loadPDF(pdfPath);

    // Index
    await this.rag.indexDocuments([{
      id: pdfPath,
      text: pdf.text,
      metadata: pdf.metadata
    }]);

    console.log('PDF indexed successfully');
  }

  // Ask question about PDF
  async askQuestion(question) {
    return await this.rag.query(question);
  }
}

// ============================================
// 4. CHATBOT OVER DOCUMENTS
// ============================================

class DocumentChatbot {
  constructor(ragSystem) {
    this.rag = ragSystem;
    this.conversationHistory = [];
  }

  // Chat with context
  async chat(userMessage) {
    // Add to history
    this.conversationHistory.push({
      role: 'user',
      content: userMessage
    });

    // Query RAG system
    const result = await this.rag.query(userMessage);

    // Add response to history
    this.conversationHistory.push({
      role: 'assistant',
      content: result.answer
    });

    return {
      answer: result.answer,
      sources: result.sources,
      history: this.conversationHistory
    };
  }

  // Clear history
  clearHistory() {
    this.conversationHistory = [];
  }
}

// ============================================
// 5. OPTIMIZATION TECHNIQUES
// ============================================

class RAGOptimization {
  // Hybrid search (keyword + semantic)
  static hybridSearch(query, vectorDB, keywordIndex) {
    // Semantic search
    const semanticResults = vectorDB.query(query);
    
    // Keyword search
    const keywordResults = keywordIndex.search(query);
    
    // Combine and rerank
    return this.combineResults(semanticResults, keywordResults);
  }

  // Reranking
  static rerank(query, candidates, topK = 5) {
    // Use cross-encoder or LLM for reranking
    // More accurate than initial retrieval
    
    const scores = candidates.map(candidate => ({
      ...candidate,
      rerankScore: this.calculateRerankScore(query, candidate.text)
    }));

    scores.sort((a, b) => b.rerankScore - a.rerankScore);
    return scores.slice(0, topK);
  }

  static calculateRerankScore(query, text) {
    // Simplified - in reality use cross-encoder model
    return Math.random(); // Placeholder
  }

  static combineResults(semantic, keyword) {
    // Combine and deduplicate
    const combined = [...semantic, ...keyword];
    const unique = new Map();

    for (const result of combined) {
      const key = result.id || result.text;
      if (!unique.has(key) || unique.get(key).score < result.score) {
        unique.set(key, result);
      }
    }

    return Array.from(unique.values());
  }

  // Query expansion
  static expandQuery(query) {
    // Generate related queries
    const expanded = [
      query,
      `${query} explanation`,
      `What is ${query}`,
      `${query} details`
    ];

    return expanded;
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Chunking: Fixed, sentence, paragraph, recursive
 * 2. RAG System: Index → Query → Retrieve → Generate
 * 3. PDF RAG: Load PDF → Index → Query
 * 4. Chatbot: Add conversation history
 * 5. Optimization: Hybrid search, reranking, query expansion
 * 
 * FOR DEVELOPERS:
 * - Choose chunking strategy based on document type
 * - Test retrieval quality
 * - Optimize with reranking
 * - Handle errors gracefully
 */

export {
  ChunkingStrategies,
  RAGSystem,
  PDFRAGSystem,
  DocumentChatbot,
  RAGOptimization
};
