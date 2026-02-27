/**
 * ============================================
 * DOCUMENT LOADER - TEXT PROCESSING
 * ============================================
 * 
 * Handles document loading and chunking
 */

export class DocumentLoader {
  /**
   * Chunk text into smaller pieces
   */
  chunkText(text, options = {}) {
    const {
      chunkSize = 500,
      overlap = 50,
      strategy = 'fixed' // 'fixed' or 'sentence'
    } = options;

    if (strategy === 'sentence') {
      return this.sentenceBasedChunking(text, chunkSize);
    }

    return this.fixedSizeChunking(text, chunkSize, overlap);
  }

  /**
   * Fixed-size chunking with overlap
   */
  fixedSizeChunking(text, chunkSize, overlap) {
    const chunks = [];
    let start = 0;

    while (start < text.length) {
      const end = Math.min(start + chunkSize, text.length);
      const chunk = text.slice(start, end).trim();

      if (chunk) {
        chunks.push({
          text: chunk,
          start,
          end,
          size: chunk.length
        });
      }

      start = end - overlap;
    }

    return chunks;
  }

  /**
   * Sentence-based chunking (preserves sentence boundaries)
   */
  sentenceBasedChunking(text, maxChunkSize) {
    // Split by sentence endings
    const sentences = text.split(/([.!?]+\s+)/);
    const chunks = [];
    let currentChunk = '';

    for (let i = 0; i < sentences.length; i += 2) {
      const sentence = sentences[i] + (sentences[i + 1] || '');
      
      if ((currentChunk + sentence).length > maxChunkSize && currentChunk) {
        chunks.push({
          text: currentChunk.trim(),
          size: currentChunk.length
        });
        currentChunk = sentence;
      } else {
        currentChunk += sentence;
      }
    }

    if (currentChunk.trim()) {
      chunks.push({
        text: currentChunk.trim(),
        size: currentChunk.length
      });
    }

    return chunks;
  }

  /**
   * Load text from file (for Node.js file system)
   */
  async loadFromFile(filePath) {
    // In a real implementation, you'd use fs.readFile
    // This is a placeholder
    throw new Error('File loading not implemented. Use text directly.');
  }
}
