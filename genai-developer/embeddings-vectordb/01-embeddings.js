/**
 * ============================================
 * EMBEDDINGS - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - What embeddings are
 * - Text to vector conversion
 * - Similarity search
 * - Use cases
 * - Implementation examples
 */

// ============================================
// 1. WHAT ARE EMBEDDINGS?
// ============================================

/**
 * EMBEDDINGS: Dense vector representations of text
 * 
 * Key Properties:
 * - Similar texts have similar vectors
 * - High-dimensional (usually 384, 768, 1536)
 * - Capture semantic meaning
 * - Can do math on vectors (similarity, clustering)
 */

class EmbeddingsConcept {
  static explain() {
    return {
      definition: 'Dense vector representation of text',
      dimensions: 'Usually 384, 768, 1536, or 3072',
      property: 'Similar texts → similar vectors',
      useCases: [
        'Semantic search',
        'Recommendations',
        'Clustering',
        'Classification',
        'RAG systems'
      ]
    };
  }

  // Visual example
  static example() {
    const texts = [
      "I love programming",
      "I enjoy coding",
      "The cat sat on the mat",
      "The dog lay on the rug"
    ];

    // Conceptual embeddings
    const embeddings = {
      "I love programming": [0.8, 0.7, 0.1, ...], // 384 dimensions
      "I enjoy coding": [0.75, 0.72, 0.15, ...], // Similar to above
      "The cat sat on the mat": [0.1, 0.2, 0.9, ...], // Different
      "The dog lay on the rug": [0.12, 0.18, 0.88, ...] // Similar to cat
    };

    console.log('Embeddings capture semantic similarity:');
    console.log('- "programming" and "coding" are close');
    console.log('- "cat" and "dog" are close');
    console.log('- "programming" and "cat" are far apart');
  }
}

// ============================================
// 2. TEXT TO VECTOR CONVERSION
// ============================================

/**
 * Using OpenAI Embeddings API
 */

class TextToEmbedding {
  // OpenAI embeddings (conceptual)
  static async getEmbedding(text, model = 'text-embedding-ada-002') {
    // In real implementation:
    // const response = await openai.embeddings.create({
    //   model: model,
    //   input: text
    // });
    // return response.data[0].embedding;

    // Conceptual return
    return {
      text,
      embedding: this.generateMockEmbedding(),
      dimensions: 1536,
      model
    };
  }

  // Batch embeddings
  static async getBatchEmbeddings(texts, model = 'text-embedding-ada-002') {
    // const response = await openai.embeddings.create({
    //   model: model,
    //   input: texts
    // });
    // return response.data.map(item => item.embedding);

    return texts.map(text => ({
      text,
      embedding: this.generateMockEmbedding()
    }));
  }

  // Mock embedding generator (for demo)
  static generateMockEmbedding() {
    return Array(1536).fill(0).map(() => Math.random() * 2 - 1);
  }

  // Using different models
  static models = {
    'text-embedding-ada-002': {
      dimensions: 1536,
      cost: 'Low',
      speed: 'Fast',
      useCase: 'General purpose'
    },
    'text-embedding-3-small': {
      dimensions: 1536,
      cost: 'Low',
      speed: 'Fast',
      useCase: 'General purpose (newer)'
    },
    'text-embedding-3-large': {
      dimensions: 3072,
      cost: 'Higher',
      speed: 'Slower',
      useCase: 'Better quality needed'
    }
  };
}

// ============================================
// 3. SIMILARITY SEARCH
// ============================================

class SimilaritySearch {
  // Cosine similarity
  static cosineSimilarity(vecA, vecB) {
    if (vecA.length !== vecB.length) {
      throw new Error('Vectors must have same length');
    }

    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }

    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  // Find most similar
  static findMostSimilar(queryEmbedding, candidateEmbeddings, topK = 5) {
    const similarities = candidateEmbeddings.map((candidate, index) => ({
      index,
      text: candidate.text,
      similarity: this.cosineSimilarity(queryEmbedding, candidate.embedding)
    }));

    // Sort by similarity (highest first)
    similarities.sort((a, b) => b.similarity - a.similarity);

    return similarities.slice(0, topK);
  }

  // Semantic search example
  static async semanticSearch(query, documents) {
    // 1. Get query embedding
    const queryEmbedding = await TextToEmbedding.getEmbedding(query);

    // 2. Get document embeddings
    const documentTexts = documents.map(doc => doc.text);
    const documentEmbeddings = await TextToEmbedding.getBatchEmbeddings(documentTexts);

    // 3. Find most similar
    const candidates = documentEmbeddings.map((emb, i) => ({
      text: documents[i].text,
      embedding: emb.embedding,
      metadata: documents[i].metadata
    }));

    const results = this.findMostSimilar(queryEmbedding.embedding, candidates);

    return results;
  }
}

// ============================================
// 4. USE CASES
// ============================================

class EmbeddingUseCases {
  // Semantic search
  static async semanticSearchExample() {
    const documents = [
      { text: "Python is a programming language", id: 1 },
      { text: "JavaScript is used for web development", id: 2 },
      { text: "Machine learning uses algorithms", id: 3 }
    ];

    const query = "What is coding?";
    const results = await SimilaritySearch.semanticSearch(query, documents);

    console.log('Semantic search results:');
    results.forEach(result => {
      console.log(`- ${result.text} (similarity: ${result.similarity.toFixed(3)})`);
    });
  }

  // Recommendations
  static async recommendationExample() {
    const userPreferences = "I like action movies and sci-fi";
    const movies = [
      { title: "The Matrix", description: "Sci-fi action movie" },
      { title: "Inception", description: "Sci-fi thriller" },
      { title: "The Notebook", description: "Romantic drama" }
    ];

    // Find movies similar to user preferences
    const userEmbedding = await TextToEmbedding.getEmbedding(userPreferences);
    const movieEmbeddings = await TextToEmbedding.getBatchEmbeddings(
      movies.map(m => m.description)
    );

    const recommendations = SimilaritySearch.findMostSimilar(
      userEmbedding.embedding,
      movieEmbeddings.map((emb, i) => ({
        text: movies[i].title,
        embedding: emb.embedding
      }))
    );

    return recommendations;
  }

  // Clustering
  static async clusteringExample() {
    const texts = [
      "I love programming",
      "Coding is fun",
      "The cat is cute",
      "Dogs are friendly",
      "Python is great",
      "JavaScript is versatile"
    ];

    const embeddings = await TextToEmbedding.getBatchEmbeddings(texts);

    // Simple clustering (conceptual)
    const clusters = this.simpleClustering(embeddings);

    return clusters;
  }

  static simpleClustering(embeddings, threshold = 0.7) {
    const clusters = [];
    const used = new Set();

    for (let i = 0; i < embeddings.length; i++) {
      if (used.has(i)) continue;

      const cluster = [i];
      used.add(i);

      for (let j = i + 1; j < embeddings.length; j++) {
        if (used.has(j)) continue;

        const similarity = SimilaritySearch.cosineSimilarity(
          embeddings[i].embedding,
          embeddings[j].embedding
        );

        if (similarity > threshold) {
          cluster.push(j);
          used.add(j);
        }
      }

      clusters.push(cluster);
    }

    return clusters;
  }
}

// ============================================
// 5. IMPLEMENTATION WITH OPENAI
// ============================================

class OpenAIEmbeddings {
  constructor(apiKey) {
    this.apiKey = apiKey;
    // In real implementation:
    // this.openai = new OpenAI({ apiKey });
  }

  async createEmbedding(text, model = 'text-embedding-ada-002') {
    // Real implementation:
    // const response = await this.openai.embeddings.create({
    //   model: model,
    //   input: text
    // });
    // return response.data[0].embedding;

    // Mock
    return {
      embedding: Array(1536).fill(0).map(() => Math.random() * 2 - 1),
      model,
      usage: { prompt_tokens: Math.ceil(text.length / 4), total_tokens: Math.ceil(text.length / 4) }
    };
  }

  async createBatchEmbeddings(texts, model = 'text-embedding-ada-002') {
    // Real implementation:
    // const response = await this.openai.embeddings.create({
    //   model: model,
    //   input: texts
    // });
    // return response.data.map(item => item.embedding);

    return texts.map(text => ({
      text,
      embedding: Array(1536).fill(0).map(() => Math.random() * 2 - 1)
    }));
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Embeddings: Vector representations of text
 * 2. Similar texts → similar vectors
 * 3. Use for semantic search, recommendations, clustering
 * 4. OpenAI provides embedding APIs
 * 5. Cosine similarity for comparing vectors
 * 
 * FOR DEVELOPERS:
 * - Use embeddings for semantic search
 * - Store in vector databases
 * - Use for RAG systems
 * - Batch process for efficiency
 */

export {
  EmbeddingsConcept,
  TextToEmbedding,
  SimilaritySearch,
  EmbeddingUseCases,
  OpenAIEmbeddings
};
