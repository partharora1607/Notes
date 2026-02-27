/**
 * ============================================
 * NLP FOUNDATIONS - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Tokenization (word / subword)
 * - Embeddings (semantic meaning)
 * - Cosine similarity
 * - Attention mechanism (high level)
 * - Transformers (why they replaced RNNs)
 * - Context window & token limits
 * 
 * Focus: Practical understanding for GenAI developers
 */

// ============================================
// 1. TOKENIZATION
// ============================================

/**
 * TOKENIZATION: Breaking text into smaller units (tokens)
 * 
 * Why needed: Models work with numbers, not text
 * 
 * Types:
 * - Word-level: Each word = one token
 * - Subword-level: Words split into parts (BPE, WordPiece)
 * - Character-level: Each character = one token
 */

class Tokenization {
  // Word-level tokenization
  static wordLevel(text) {
    // Simple: split by spaces
    return text.toLowerCase().split(/\s+/);
  }

  // Example
  static wordLevelExample() {
    const text = "Hello world, how are you?";
    const tokens = this.wordLevel(text);
    // ["hello", "world,", "how", "are", "you?"]
    // Problem: Punctuation attached, vocabulary too large
    return tokens;
  }

  // Subword tokenization (BPE - Byte Pair Encoding)
  static subwordLevel(text) {
    // Words split into subwords
    // "unhappiness" → ["un", "happi", "ness"]
    // Benefits:
    // - Handles unknown words
    // - Smaller vocabulary
    // - Better for morphologically rich languages
    
    const tokens = [];
    // Simplified BPE example
    const words = text.split(/\s+/);
    
    for (let word of words) {
      // Split into subwords (simplified)
      if (word.length > 4) {
        tokens.push(word.substring(0, 3));
        tokens.push(word.substring(3));
      } else {
        tokens.push(word);
      }
    }
    
    return tokens;
  }

  // Real-world: GPT tokenization
  static gptTokenization(text) {
    // GPT uses BPE (Byte Pair Encoding)
    // "Hello" might be: ["Hello"] (1 token)
    // "unhappiness" might be: ["un", "happi", "ness"] (3 tokens)
    
    // Token counts vary:
    // - Short words: 1 token
    // - Long words: multiple tokens
    // - Punctuation: often separate tokens
    
    console.log('GPT tokenization:');
    console.log('- Uses BPE (subword)');
    console.log('- ~4 characters per token on average');
    console.log('- "Hello world" ≈ 2 tokens');
    console.log('- "Hello world!" ≈ 3 tokens (punctuation)');
    
    return text.split(/\s+/); // Simplified
  }

  // Count tokens (important for API limits)
  static countTokens(text) {
    // Rough estimate: ~4 characters per token
    // Actual: Use tokenizer library
    return Math.ceil(text.length / 4);
  }
}

// ============================================
// 2. EMBEDDINGS
// ============================================

/**
 * EMBEDDINGS: Converting text to vectors (numbers)
 * 
 * Why: Models need numbers, not text
 * 
 * Key idea: Similar words have similar vectors
 * 
 * Dimensions: Usually 384, 768, 1536, etc.
 */

class Embeddings {
  // Conceptual: Text → Vector
  static textToVector(text) {
    // In reality, uses trained model
    // Returns array of numbers (vector)
    
    // Example: "cat" → [0.2, 0.8, 0.1, 0.5, ...] (384 dimensions)
    // Example: "dog" → [0.3, 0.7, 0.2, 0.4, ...] (similar to cat!)
    
    return {
      text,
      vector: this.generateEmbedding(text),
      dimensions: 384
    };
  }

  // Simplified embedding generation
  static generateEmbedding(text) {
    // In reality: Use model like OpenAI's text-embedding-ada-002
    // For demo: random vector (not real)
    const dimensions = 384;
    return Array(dimensions).fill(0).map(() => Math.random());
  }

  // Semantic similarity
  static demonstrateSimilarity() {
    const cat = this.textToVector("cat");
    const dog = this.textToVector("dog");
    const airplane = this.textToVector("airplane");
    
    // cat and dog should be similar (both animals)
    const catDogSimilarity = this.cosineSimilarity(cat.vector, dog.vector);
    const catAirplaneSimilarity = this.cosineSimilarity(cat.vector, airplane.vector);
    
    console.log('Similarity scores:');
    console.log(`cat vs dog: ${catDogSimilarity.toFixed(3)} (high - both animals)`);
    console.log(`cat vs airplane: ${catAirplaneSimilarity.toFixed(3)} (low - different)`);
  }

  // Use cases
  static useCases = {
    semanticSearch: 'Find documents similar to query',
    recommendations: 'Find similar items',
    clustering: 'Group similar texts',
    classification: 'Classify by similarity'
  };
}

// ============================================
// 3. COSINE SIMILARITY
// ============================================

/**
 * COSINE SIMILARITY: Measure similarity between vectors
 * 
 * Range: -1 to 1
 * - 1: Identical
 * - 0: Orthogonal (unrelated)
 * - -1: Opposite
 * 
 * Why cosine: Measures angle, not magnitude
 */

class CosineSimilarity {
  // Calculate cosine similarity
  static calculate(vectorA, vectorB) {
    if (vectorA.length !== vectorB.length) {
      throw new Error('Vectors must have same length');
    }

    // Dot product
    const dotProduct = vectorA.reduce((sum, a, i) => sum + a * vectorB[i], 0);

    // Magnitudes
    const magnitudeA = Math.sqrt(vectorA.reduce((sum, a) => sum + a * a, 0));
    const magnitudeB = Math.sqrt(vectorB.reduce((sum, b) => sum + b * b, 0));

    // Cosine similarity
    return dotProduct / (magnitudeA * magnitudeB);
  }

  // Find most similar
  static findMostSimilar(queryVector, candidateVectors) {
    const similarities = candidateVectors.map((vector, index) => ({
      index,
      similarity: this.calculate(queryVector, vector)
    }));

    // Sort by similarity (highest first)
    similarities.sort((a, b) => b.similarity - a.similarity);

    return similarities[0]; // Most similar
  }

  // Example
  static example() {
    const query = [0.8, 0.6, 0.4];
    const candidates = [
      [0.7, 0.5, 0.3], // Similar
      [0.2, 0.1, 0.9], // Different
      [0.9, 0.7, 0.5]  // Very similar
    ];

    const results = candidates.map((candidate, i) => ({
      index: i,
      similarity: this.calculate(query, candidate)
    }));

    console.log('Similarity results:', results);
    // Index 2 should have highest similarity
  }
}

// ============================================
// 4. ATTENTION MECHANISM (High Level)
// ============================================

/**
 * ATTENTION: Model focuses on relevant parts of input
 * 
 * Analogy: Reading a sentence, you pay attention to important words
 * 
 * Key idea: Not all words are equally important
 */

class AttentionMechanism {
  static explain() {
    console.log('Attention Mechanism:');
    console.log('');
    console.log('Problem:');
    console.log('- "The cat sat on the mat"');
    console.log('- Question: "What sat on the mat?"');
    console.log('- Answer: "cat"');
    console.log('');
    console.log('Attention:');
    console.log('- Model learns to focus on "cat"');
    console.log('- Gives higher weight to relevant words');
    console.log('- Ignores less important words');
  }

  // Simplified attention (conceptual)
  static attention(input, query) {
    // Calculate attention weights
    const weights = input.map(word => {
      // Simplified: relevance score
      return this.relevanceScore(word, query);
    });

    // Normalize weights (sum to 1)
    const sum = weights.reduce((a, b) => a + b, 0);
    const normalized = weights.map(w => w / sum);

    // Weighted combination
    return {
      weights: normalized,
      output: this.weightedSum(input, normalized)
    };
  }

  static relevanceScore(word, query) {
    // Simplified relevance
    if (word === query) return 1.0;
    if (word.includes(query)) return 0.7;
    return 0.1;
  }

  static weightedSum(input, weights) {
    // Combine input with attention weights
    return input.map((word, i) => ({
      word,
      weight: weights[i]
    }));
  }
}

// ============================================
// 5. TRANSFORMERS (Why they replaced RNNs)
// ============================================

/**
 * RNN PROBLEMS:
 * - Sequential processing (slow)
 * - Vanishing gradients (can't learn long dependencies)
 * - Hard to parallelize
 * 
 * TRANSFORMER ADVANTAGES:
 * - Parallel processing (fast)
 * - Attention mechanism (handles long dependencies)
 * - Better performance
 */

class Transformers {
  static whyTransformers() {
    console.log('Why Transformers replaced RNNs:');
    console.log('');
    console.log('RNN Problems:');
    console.log('1. Sequential: Process word by word (slow)');
    console.log('2. Vanishing gradients: Can\'t learn long dependencies');
    console.log('3. Hard to parallelize: Must wait for previous step');
    console.log('');
    console.log('Transformer Advantages:');
    console.log('1. Parallel: Process all words at once');
    console.log('2. Attention: Can focus on any word, any distance');
    console.log('3. Better performance: State-of-the-art results');
  }

  // Transformer architecture (simplified)
  static transformerArchitecture() {
    return {
      // Input
      input: 'Text tokens',
      
      // Embedding layer
      embeddings: 'Convert tokens to vectors',
      
      // Encoder (self-attention)
      encoder: {
        selfAttention: 'Words attend to each other',
        feedForward: 'Process attended information',
        layers: 'Multiple layers (12, 24, etc.)'
      },
      
      // Decoder (for generation)
      decoder: {
        maskedAttention: 'Attend to previous words only',
        crossAttention: 'Attend to encoder output',
        feedForward: 'Generate next token'
      },
      
      // Output
      output: 'Next token prediction'
    };
  }

  // Self-attention (key concept)
  static selfAttention() {
    console.log('Self-Attention:');
    console.log('- Each word attends to all other words');
    console.log('- "The cat sat on the mat"');
    console.log('- "cat" can attend to "sat", "mat", etc.');
    console.log('- Learns relationships between words');
  }
}

// ============================================
// 6. CONTEXT WINDOW & TOKEN LIMITS
// ============================================

/**
 * CONTEXT WINDOW: Maximum tokens model can process
 * 
 * Why important: Determines how much text you can send
 * 
 * Token limits vary by model
 */

class ContextWindow {
  static modelLimits = {
    'gpt-3.5-turbo': 4096, // ~3000 words
    'gpt-4': 8192, // ~6000 words
    'gpt-4-turbo': 128000, // ~96000 words
    'claude-3-opus': 200000, // ~150000 words
    'claude-3-sonnet': 200000,
    'llama-2': 4096,
    'mistral-7b': 8192
  };

  // Calculate if text fits
  static fitsInContext(text, model = 'gpt-3.5-turbo') {
    const tokenCount = this.estimateTokens(text);
    const limit = this.modelLimits[model] || 4096;
    
    return {
      tokenCount,
      limit,
      fits: tokenCount < limit,
      remaining: limit - tokenCount
    };
  }

  static estimateTokens(text) {
    // Rough estimate: ~4 characters per token
    return Math.ceil(text.length / 4);
  }

  // Strategies for long documents
  static strategies = {
    chunking: 'Split document into chunks',
    summarization: 'Summarize and send summary',
    retrieval: 'Use RAG to retrieve relevant parts',
    streaming: 'Process in chunks and combine'
  };

  // Chunking example
  static chunkText(text, chunkSize = 1000, overlap = 200) {
    const chunks = [];
    let start = 0;

    while (start < text.length) {
      const end = Math.min(start + chunkSize, text.length);
      chunks.push(text.slice(start, end));
      start = end - overlap; // Overlap for context
    }

    return chunks;
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Tokenization: Text → Tokens (word/subword)
 * 2. Embeddings: Text → Vectors (semantic meaning)
 * 3. Cosine Similarity: Measure vector similarity
 * 4. Attention: Focus on relevant parts
 * 5. Transformers: Parallel processing, better than RNNs
 * 6. Context Window: Token limits vary by model
 * 
 * FOR GENAI DEVELOPERS:
 * - Understand tokenization for API limits
 * - Use embeddings for semantic search
 * - Know context limits for your model
 * - Understand attention conceptually
 */

export {
  Tokenization,
  Embeddings,
  CosineSimilarity,
  AttentionMechanism,
  Transformers,
  ContextWindow
};
