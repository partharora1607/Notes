/**
 * ============================================
 * RAG (RETRIEVAL AUGMENTED GENERATION) - FUNDAMENTALS
 * ============================================
 * 
 * This file covers:
 * - What is RAG and why needed
 * - RAG vs Fine-tuning
 * - RAG architecture
 * - Complete RAG flow
 */

// ============================================
// 1. WHAT IS RAG?
// ============================================

/**
 * RAG: Retrieval Augmented Generation
 * 
 * Definition: Technique that combines retrieval (search) with generation (LLM)
 * 
 * Key Idea: Give LLM access to external knowledge base
 * 
 * Why Needed:
 * - LLMs have training cutoff (don't know recent info)
 * - LLMs can hallucinate
 * - LLMs don't have access to private documents
 * - RAG provides accurate, up-to-date information
 */

class RAGConcept {
  static explain() {
    return {
      definition: 'Retrieval Augmented Generation - combines search with LLM',
      problem: 'LLMs have limited knowledge, can hallucinate',
      solution: 'Retrieve relevant info, then generate with that context',
      benefits: [
        'Access to up-to-date information',
        'Reduces hallucinations',
        'Can use private documents',
        'More accurate answers'
      ]
    };
  }

  // Without RAG
  static withoutRAG() {
    const question = "What's the latest news about AI?";
    
    console.log('Without RAG:');
    console.log(`Question: ${question}`);
    console.log('LLM Response: Based on training data (may be outdated)');
    console.log('Problem: No access to latest information');
  }

  // With RAG
  static withRAG() {
    const question = "What's the latest news about AI?";
    
    console.log('With RAG:');
    console.log(`Question: ${question}`);
    console.log('Step 1: Retrieve relevant documents from knowledge base');
    console.log('Step 2: Use retrieved docs as context');
    console.log('Step 3: LLM generates answer based on retrieved context');
    console.log('Result: Accurate, up-to-date answer');
  }
}

// ============================================
// 2. WHY RAG IS NEEDED
// ============================================

class WhyRAG {
  static problems = {
    knowledgeCutoff: {
      problem: 'LLMs have training cutoff date',
      example: 'GPT-4 trained on data up to April 2023',
      solution: 'RAG retrieves latest information'
    },
    hallucinations: {
      problem: 'LLMs can make up information',
      example: 'May invent facts when uncertain',
      solution: 'RAG grounds answers in retrieved documents'
    },
    privateData: {
      problem: 'LLMs don\'t have access to private documents',
      example: 'Company documents, personal files',
      solution: 'RAG can use any document collection'
    },
    specificity: {
      problem: 'LLMs may not have domain-specific knowledge',
      example: 'Medical records, legal documents',
      solution: 'RAG uses domain-specific knowledge base'
    }
  };

  static benefits = [
    'Accurate answers from documents',
    'Up-to-date information',
    'Reduced hallucinations',
    'Domain-specific knowledge',
    'Cost-effective (no fine-tuning needed)'
  ];
}

// ============================================
// 3. RAG vs FINE-TUNING
// ============================================

class RAGvsFineTuning {
  static comparison = {
    RAG: {
      cost: 'Lower (just API calls)',
      setup: 'Faster (days)',
      data: 'Any documents',
      updates: 'Easy (add/remove documents)',
      useCase: 'Q&A over documents, knowledge bases',
      bestFor: 'Most use cases'
    },
    fineTuning: {
      cost: 'Higher (training costs)',
      setup: 'Slower (weeks)',
      data: 'Structured training data needed',
      updates: 'Hard (retrain model)',
      useCase: 'Specific format/style, consistent behavior',
      bestFor: 'Specialized tasks'
    }
  };

  static whenToUse() {
    return {
      useRAG: [
        'Q&A over documents',
        'Need up-to-date information',
        'Want to use private documents',
        'Quick setup needed',
        'Documents change frequently'
      ],
      useFineTuning: [
        'Need specific output format',
        'Want consistent style',
        'Have large training dataset',
        'Format doesn\'t change often',
        'Cost optimization for specific task'
      ],
      useBoth: [
        'Fine-tune for format/style',
        'RAG for knowledge/content'
      ]
    };
  }
}

// ============================================
// 4. RAG ARCHITECTURE
// ============================================

class RAGArchitecture {
  static components = {
    documentStore: {
      description: 'Where documents are stored',
      examples: ['Vector database', 'File system', 'Database']
    },
    embeddingModel: {
      description: 'Converts text to vectors',
      examples: ['OpenAI embeddings', 'Sentence transformers']
    },
    retrievalSystem: {
      description: 'Finds relevant documents',
      examples: ['Vector similarity search', 'Hybrid search']
    },
    llm: {
      description: 'Generates answer from context',
      examples: ['GPT-4', 'Claude', 'LLaMA']
    }
  };

  static flow() {
    return {
      step1: 'Load documents',
      step2: 'Split into chunks',
      step3: 'Generate embeddings',
      step4: 'Store in vector database',
      step5: 'User asks question',
      step6: 'Embed question',
      step7: 'Retrieve similar chunks',
      step8: 'Combine chunks as context',
      step9: 'Send to LLM with context',
      step10: 'LLM generates answer'
    };
  }
}

// ============================================
// 5. COMPLETE RAG FLOW
// ============================================

class CompleteRAGFlow {
  // Step 1: Document Loading
  static async loadDocuments(documents) {
    console.log('Step 1: Load documents');
    return documents.map((doc, i) => ({
      id: i,
      text: doc,
      metadata: { source: `doc-${i}` }
    }));
  }

  // Step 2: Chunking
  static chunkDocuments(documents, chunkSize = 500, overlap = 50) {
    console.log('Step 2: Chunk documents');
    const chunks = [];

    for (const doc of documents) {
      const text = doc.text;
      let start = 0;

      while (start < text.length) {
        const end = Math.min(start + chunkSize, text.length);
        const chunk = text.slice(start, end);

        chunks.push({
          id: `${doc.id}-chunk-${chunks.length}`,
          text: chunk,
          metadata: {
            ...doc.metadata,
            chunkIndex: chunks.length,
            start,
            end
          }
        });

        start = end - overlap;
      }
    }

    return chunks;
  }

  // Step 3: Generate Embeddings
  static async generateEmbeddings(chunks) {
    console.log('Step 3: Generate embeddings');
    // In real implementation: Use OpenAI or other embedding model
    return chunks.map(chunk => ({
      ...chunk,
      embedding: Array(1536).fill(0).map(() => Math.random() * 2 - 1)
    }));
  }

  // Step 4: Store in Vector DB
  static async storeInVectorDB(chunksWithEmbeddings, vectorDB) {
    console.log('Step 4: Store in vector database');
    // In real implementation: Use Pinecone, Chroma, etc.
    for (const chunk of chunksWithEmbeddings) {
      await vectorDB.upsert({
        id: chunk.id,
        vector: chunk.embedding,
        metadata: chunk.metadata
      });
    }
    return { stored: chunksWithEmbeddings.length };
  }

  // Step 5-7: Query and Retrieve
  static async retrieveRelevantChunks(query, vectorDB, topK = 5) {
    console.log('Step 5-7: Query and retrieve');
    
    // Embed query
    const queryEmbedding = Array(1536).fill(0).map(() => Math.random() * 2 - 1);
    
    // Search vector DB
    const results = await vectorDB.query({
      vector: queryEmbedding,
      topK: topK
    });

    return results.matches.map(match => ({
      text: match.metadata.text,
      score: match.score,
      metadata: match.metadata
    }));
  }

  // Step 8-10: Generate Answer
  static async generateAnswer(query, relevantChunks, llm) {
    console.log('Step 8-10: Generate answer with LLM');
    
    // Combine chunks as context
    const context = relevantChunks
      .map(chunk => chunk.text)
      .join('\n\n');

    // Create prompt
    const prompt = `Context:
${context}

Question: ${query}

Answer based on the context above:`;

    // Call LLM
    const answer = await llm.generate(prompt);
    
    return {
      answer,
      sources: relevantChunks.map(c => c.metadata.source)
    };
  }

  // Complete RAG pipeline
  static async ragPipeline(query, documents, vectorDB, llm) {
    // Indexing phase (done once)
    const loadedDocs = await this.loadDocuments(documents);
    const chunks = this.chunkDocuments(loadedDocs);
    const chunksWithEmbeddings = await this.generateEmbeddings(chunks);
    await this.storeInVectorDB(chunksWithEmbeddings, vectorDB);

    // Query phase
    const relevantChunks = await this.retrieveRelevantChunks(query, vectorDB);
    const result = await this.generateAnswer(query, relevantChunks, llm);

    return result;
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. RAG: Retrieval + Generation
 * 2. Why: Access to latest info, reduce hallucinations
 * 3. Flow: Load → Chunk → Embed → Store → Query → Retrieve → Generate
 * 4. vs Fine-tuning: RAG is faster, cheaper, easier to update
 * 5. Best for: Q&A over documents, knowledge bases
 * 
 * FOR DEVELOPERS:
 * - RAG is most important GenAI pattern
 * - Use for document Q&A systems
 * - Combine with vector databases
 * - Test retrieval quality
 */

export {
  RAGConcept,
  WhyRAG,
  RAGvsFineTuning,
  RAGArchitecture,
  CompleteRAGFlow
};
