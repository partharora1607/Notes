/**
 * ============================================
 * SECURITY & SAFETY FOR GENAI
 * ============================================
 * 
 * This file covers:
 * - Prompt injection
 * - Jailbreaking
 * - Data leakage
 * - PII handling
 * - Output moderation
 */

class GenAISecurity {
  // Prompt injection prevention
  static sanitizeInput(input) {
    const dangerousPatterns = [
      /ignore previous instructions/gi,
      /forget that you are/gi,
      /you are now/gi,
      /system prompt/gi
    ];

    let sanitized = input;
    for (const pattern of dangerousPatterns) {
      sanitized = sanitized.replace(pattern, '[filtered]');
    }
    return sanitized;
  }

  // PII detection and redaction
  static redactPII(text) {
    // Email
    text = text.replace(/\b[\w.-]+@[\w.-]+\.\w+\b/g, '[EMAIL]');
    // Phone
    text = text.replace(/\b\d{3}-\d{3}-\d{4}\b/g, '[PHONE]');
    // SSN
    text = text.replace(/\b\d{3}-\d{2}-\d{4}\b/g, '[SSN]');
    return text;
  }

  // Output moderation
  static moderateOutput(output) {
    const blockedTerms = ['violence', 'hate', 'illegal'];
    const lowerOutput = output.toLowerCase();
    
    for (const term of blockedTerms) {
      if (lowerOutput.includes(term)) {
        return { safe: false, reason: `Contains blocked term: ${term}` };
      }
    }
    
    return { safe: true };
  }
}

export { GenAISecurity };
