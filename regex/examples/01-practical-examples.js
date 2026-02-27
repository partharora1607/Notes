/**
 * ============================================
 * REGULAR EXPRESSIONS - PRACTICAL EXAMPLES
 * ============================================
 * 
 * This file covers:
 * - Real-world validation examples
 * - Data extraction examples
 * - Text processing examples
 * - Search and replace examples
 * - Common use cases
 */

// ============================================
// 1. VALIDATION EXAMPLES
// ============================================

class ValidationExamples {
  // Email validation
  static validateEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
  }

  // Phone number (multiple formats)
  static validatePhone(phone) {
    // Supports: (555) 123-4567, 555-123-4567, 555.123.4567, 5551234567
    const pattern = /^[\d\s\-\(\)\.]+$/;
    const digits = phone.replace(/\D/g, '');
    return digits.length === 10 && pattern.test(phone);
  }

  // URL validation
  static validateURL(url) {
    const pattern = /^https?:\/\/[\w\-]+(\.[\w\-]+)+([\w\-\.,@?^=%&:/~\+#]*[\w\-\@?^=%&/~\+#])?$/;
    return pattern.test(url);
  }

  // Credit card (basic format)
  static validateCreditCard(card) {
    // Remove spaces and dashes
    const cleaned = card.replace(/[\s\-]/g, '');
    // Check if 13-19 digits
    return /^\d{13,19}$/.test(cleaned);
  }

  // Password strength
  static validatePassword(password) {
    // At least 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special
    const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    return pattern.test(password);
  }

  // Date validation (MM/DD/YYYY)
  static validateDate(date) {
    const pattern = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const match = date.match(pattern);
    
    if (!match) return false;
    
    const [, month, day, year] = match.map(Number);
    
    // Basic validation (not checking leap years, etc.)
    if (month < 1 || month > 12) return false;
    if (day < 1 || day > 31) return false;
    if (year < 1900 || year > 2100) return false;
    
    return true;
  }

  // Username validation (3-20 chars, alphanumeric + underscore)
  static validateUsername(username) {
    const pattern = /^[a-zA-Z0-9_]{3,20}$/;
    return pattern.test(username);
  }

  // Hex color code
  static validateHexColor(color) {
    const pattern = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    return pattern.test(color);
  }

  // IP address
  static validateIP(ip) {
    const pattern = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    return pattern.test(ip);
  }
}

// ============================================
// 2. DATA EXTRACTION EXAMPLES
// ============================================

class ExtractionExamples {
  // Extract email addresses
  static extractEmails(text) {
    const pattern = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
    return text.match(pattern) || [];
  }

  // Extract phone numbers
  static extractPhones(text) {
    const pattern = /[\d\s\-\(\)\.]{10,}/g;
    return text.match(pattern) || [];
  }

  // Extract URLs
  static extractURLs(text) {
    const pattern = /https?:\/\/[^\s]+/g;
    return text.match(pattern) || [];
  }

  // Extract hashtags
  static extractHashtags(text) {
    const pattern = /#\w+/g;
    return text.match(pattern) || [];
  }

  // Extract mentions
  static extractMentions(text) {
    const pattern = /@\w+/g;
    return text.match(pattern) || [];
  }

  // Extract numbers (integers and decimals)
  static extractNumbers(text) {
    const pattern = /-?\d+\.?\d*/g;
    return text.match(pattern) || [];
  }

  // Extract dates (MM/DD/YYYY format)
  static extractDates(text) {
    const pattern = /\b\d{2}\/\d{2}\/\d{4}\b/g;
    return text.match(pattern) || [];
  }

  // Extract words (excluding punctuation)
  static extractWords(text) {
    const pattern = /\b\w+\b/g;
    return text.match(pattern) || [];
  }

  // Extract sentences
  static extractSentences(text) {
    const pattern = /[^.!?]+[.!?]+/g;
    return text.match(pattern) || [];
  }

  // Extract HTML attributes
  static extractHtmlAttributes(html) {
    const pattern = /(\w+)="([^"]*)"/g;
    const attributes = {};
    let match;
    
    while ((match = pattern.exec(html)) !== null) {
      attributes[match[1]] = match[2];
    }
    
    return attributes;
  }
}

// ============================================
// 3. TEXT PROCESSING EXAMPLES
// ============================================

class TextProcessingExamples {
  // Remove HTML tags
  static removeHtmlTags(html) {
    return html.replace(/<[^>]+>/g, '');
  }

  // Remove extra whitespace
  static removeExtraWhitespace(text) {
    return text.replace(/\s+/g, ' ').trim();
  }

  // Remove special characters (keep alphanumeric and spaces)
  static removeSpecialChars(text) {
    return text.replace(/[^a-zA-Z0-9\s]/g, '');
  }

  // Convert to title case
  static toTitleCase(text) {
    return text.replace(/\b\w/g, (char) => char.toUpperCase());
  }

  // Convert to camelCase
  static toCamelCase(text) {
    return text
      .replace(/\s+(.)/g, (_, char) => char.toUpperCase())
      .replace(/^\w/, (char) => char.toLowerCase());
  }

  // Convert to kebab-case
  static toKebabCase(text) {
    return text
      .replace(/([A-Z])/g, '-$1')
      .toLowerCase()
      .replace(/^-/, '');
  }

  // Convert to snake_case
  static toSnakeCase(text) {
    return text
      .replace(/([A-Z])/g, '_$1')
      .toLowerCase()
      .replace(/^_/, '');
  }

  // Truncate text to word boundary
  static truncate(text, maxLength) {
    if (text.length <= maxLength) return text;
    const truncated = text.substring(0, maxLength);
    return truncated.replace(/\s+\S*$/, '') + '...';
  }

  // Extract first sentence
  static extractFirstSentence(text) {
    const match = text.match(/^[^.!?]+[.!?]/);
    return match ? match[0] : text;
  }

  // Count words
  static countWords(text) {
    const words = text.match(/\b\w+\b/g);
    return words ? words.length : 0;
  }
}

// ============================================
// 4. SEARCH AND REPLACE EXAMPLES
// ============================================

class SearchReplaceExamples {
  // Replace multiple spaces with single space
  static normalizeSpaces(text) {
    return text.replace(/\s+/g, ' ');
  }

  // Replace line breaks with spaces
  static removeLineBreaks(text) {
    return text.replace(/\n+/g, ' ');
  }

  // Format phone number
  static formatPhone(phone) {
    const digits = phone.replace(/\D/g, '');
    if (digits.length !== 10) return phone;
    return digits.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
  }

  // Format credit card (mask all but last 4)
  static maskCreditCard(card) {
    const digits = card.replace(/\D/g, '');
    if (digits.length < 4) return card;
    return digits.replace(/\d(?=\d{4})/g, '*');
  }

  // Mask email (show first 2 and domain)
  static maskEmail(email) {
    return email.replace(/(.{2})(.*)(@.*)/, (match, start, middle, domain) => {
      return start + '*'.repeat(Math.min(middle.length, 10)) + domain;
    });
  }

  // Remove duplicate words
  static removeDuplicateWords(text) {
    return text.replace(/\b(\w+)\s+\1\b/gi, '$1');
  }

  // Swap first and last name
  static swapNames(name) {
    return name.replace(/(\w+)\s+(\w+)/, '$2, $1');
  }

  // Add commas to numbers
  static addCommasToNumber(number) {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  // Remove URLs
  static removeURLs(text) {
    return text.replace(/https?:\/\/[^\s]+/g, '');
  }

  // Remove email addresses
  static removeEmails(text) {
    return text.replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g, '');
  }
}

// ============================================
// 5. PARSING EXAMPLES
// ============================================

class ParsingExamples {
  // Parse query string
  static parseQueryString(queryString) {
    const params = {};
    queryString.replace(/([^&=]+)=([^&]*)/g, (match, key, value) => {
      params[decodeURIComponent(key)] = decodeURIComponent(value);
    });
    return params;
  }

  // Parse CSV line
  static parseCSVLine(line) {
    const pattern = /("([^"]|"")*"|[^,]+)(,|$)/g;
    const fields = [];
    let match;
    
    while ((match = pattern.exec(line)) !== null) {
      let field = match[1];
      // Remove quotes and handle escaped quotes
      if (field.startsWith('"') && field.endsWith('"')) {
        field = field.slice(1, -1).replace(/""/g, '"');
      }
      fields.push(field);
    }
    
    return fields;
  }

  // Parse log entry
  static parseLogEntry(log) {
    // Format: [2023-12-25 10:30:45] ERROR: Message here
    const pattern = /\[(\d{4}-\d{2}-\d{2})\s+(\d{2}:\d{2}:\d{2})\]\s+(\w+):\s+(.+)/;
    const match = log.match(pattern);
    
    if (!match) return null;
    
    return {
      date: match[1],
      time: match[2],
      level: match[3],
      message: match[4]
    };
  }

  // Parse name (first, middle, last)
  static parseName(name) {
    const pattern = /^(\w+)(?:\s+(\w+))?\s+(\w+)$/;
    const match = name.match(pattern);
    
    if (!match) return null;
    
    return {
      first: match[1],
      middle: match[2] || null,
      last: match[3]
    };
  }
}

// ============================================
// 6. COMPLETE USE CASE EXAMPLES
// ============================================

class UseCaseExamples {
  // Clean user input
  static cleanUserInput(input) {
    return input
      .trim()                           // Remove leading/trailing spaces
      .replace(/\s+/g, ' ')             // Normalize spaces
      .replace(/[<>]/g, '')             // Remove HTML brackets
      .replace(/[^\w\s\-.,!?]/g, '');   // Remove special chars (keep basic punctuation)
  }

  // Extract domain from URL
  static extractDomain(url) {
    const match = url.match(/https?:\/\/(?:www\.)?([^\/]+)/);
    return match ? match[1] : null;
  }

  // Validate and format phone
  static validateAndFormatPhone(phone) {
    const digits = phone.replace(/\D/g, '');
    
    if (digits.length === 10) {
      return digits.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
    }
    
    return null; // Invalid
  }

  // Extract code blocks from markdown
  static extractCodeBlocks(markdown) {
    const pattern = /```(\w+)?\n([\s\S]*?)```/g;
    const blocks = [];
    let match;
    
    while ((match = pattern.exec(markdown)) !== null) {
      blocks.push({
        language: match[1] || 'text',
        code: match[2]
      });
    }
    
    return blocks;
  }

  // Validate password strength with feedback
  static validatePasswordStrength(password) {
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[@$!%*?&]/.test(password)
    };
    
    const score = Object.values(checks).filter(Boolean).length;
    const strength = score < 3 ? 'weak' : score < 5 ? 'medium' : 'strong';
    
    return {
      valid: score >= 4,
      strength: strength,
      checks: checks,
      feedback: Object.entries(checks)
        .filter(([_, passed]) => !passed)
        .map(([key]) => `Missing ${key}`)
    };
  }

  // Extract metadata from text
  static extractMetadata(text) {
    return {
      wordCount: (text.match(/\b\w+\b/g) || []).length,
      sentenceCount: (text.match(/[^.!?]+[.!?]+/g) || []).length,
      paragraphCount: (text.match(/\n\s*\n/g) || []).length + 1,
      hasEmail: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/.test(text),
      hasURL: /https?:\/\/[^\s]+/.test(text),
      hasPhone: /\d{3}[-.\s]?\d{3}[-.\s]?\d{4}/.test(text)
    };
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * PRACTICAL PATTERNS:
 * 
 * Validation:
 * - Email, phone, URL, credit card
 * - Password strength
 * - Date, time, IP address
 * 
 * Extraction:
 * - Emails, phones, URLs
 * - Hashtags, mentions
 * - Numbers, dates, words
 * 
 * Processing:
 * - Remove HTML tags
 * - Normalize whitespace
 * - Case conversion
 * - Truncation
 * 
 * Search/Replace:
 * - Format phone numbers
 * - Mask sensitive data
 * - Remove duplicates
 * - Add formatting
 */

export {
  ValidationExamples,
  ExtractionExamples,
  TextProcessingExamples,
  SearchReplaceExamples,
  ParsingExamples,
  UseCaseExamples
};
