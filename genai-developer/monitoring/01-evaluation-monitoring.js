/**
 * ============================================
 * EVALUATION & MONITORING
 * ============================================
 * 
 * This file covers:
 * - Hallucinations detection
 * - Accuracy checks
 * - Human-in-the-loop
 * - Logging prompts & responses
 * - Cost monitoring
 */

class EvaluationMonitoring {
  // Detect hallucinations
  static detectHallucination(response, sourceDocuments) {
    // Check if response can be verified from sources
    const responseLower = response.toLowerCase();
    const sourcesText = sourceDocuments.map(doc => doc.text.toLowerCase()).join(' ');
    
    // Simple check: if key claims aren't in sources, might be hallucination
    const sentences = response.split(/[.!?]+/);
    const unverified = sentences.filter(sentence => {
      const keyWords = sentence.split(/\s+/).slice(0, 5); // First 5 words
      return !keyWords.some(word => sourcesText.includes(word.toLowerCase()));
    });

    return {
      hasHallucination: unverified.length > sentences.length * 0.5,
      unverifiedSentences: unverified
    };
  }

  // Log interactions
  static logInteraction(prompt, response, metadata = {}) {
    const log = {
      timestamp: new Date().toISOString(),
      prompt,
      response,
      metadata: {
        model: metadata.model || 'gpt-3.5-turbo',
        tokens: metadata.tokens || 0,
        cost: metadata.cost || 0,
        ...metadata
      }
    };

    // In real implementation: Save to database
    console.log('Logged:', log);
    return log;
  }

  // Cost monitoring
  static calculateCost(tokens, model = 'gpt-3.5-turbo') {
    const pricing = {
      'gpt-3.5-turbo': { input: 0.0015, output: 0.002 }, // per 1K tokens
      'gpt-4': { input: 0.03, output: 0.06 },
      'gpt-4-turbo': { input: 0.01, output: 0.03 }
    };

    const rates = pricing[model] || pricing['gpt-3.5-turbo'];
    const inputCost = (tokens.input / 1000) * rates.input;
    const outputCost = (tokens.output / 1000) * rates.output;

    return {
      inputCost,
      outputCost,
      total: inputCost + outputCost,
      tokens: tokens.input + tokens.output
    };
  }

  // Human feedback
  static collectFeedback(interactionId, rating, feedback) {
    return {
      interactionId,
      rating, // 1-5 or thumbs up/down
      feedback,
      timestamp: new Date()
    };
  }
}

export { EvaluationMonitoring };
