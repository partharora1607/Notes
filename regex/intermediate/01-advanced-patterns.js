/**
 * ============================================
 * REGULAR EXPRESSIONS - INTERMEDIATE
 * ============================================
 * 
 * This file covers:
 * - Lookahead and Lookbehind
 * - Backreferences
 * - Recursive patterns
 * - Conditional patterns
 * - Unicode and internationalization
 * - Performance optimization
 * - Complex validation patterns
 */

// ============================================
// 1. LOOKAHEAD ASSERTIONS
// ============================================

class Lookahead {
  // Positive lookahead (?=pattern)
  static positiveLookahead() {
    // Match "hello" only if followed by " world"
    const pattern = /hello(?=\s+world)/;
    
    return {
      pattern: pattern,
      example1: "hello world".match(pattern),        // 'hello'
      example2: "hello there".match(pattern) === null, // false
      note: "Matches 'hello' but doesn't consume ' world'"
    };
  }

  // Negative lookahead (?!pattern)
  static negativeLookahead() {
    // Match "hello" only if NOT followed by " world"
    const pattern = /hello(?!\s+world)/;
    
    return {
      pattern: pattern,
      example1: "hello there".match(pattern),         // 'hello'
      example2: "hello world".match(pattern) === null, // false
      note: "Matches 'hello' only if NOT followed by ' world'"
    };
  }

  // Password validation with lookahead
  static passwordValidation() {
    // At least 8 chars, 1 uppercase, 1 lowercase, 1 digit, 1 special
    const password = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    
    return {
      pattern: password,
      valid: password.test("Password123!"),          // true
      invalid: password.test("password"),            // false
      explanation: "Multiple lookaheads check different conditions"
    };
  }
}

// ============================================
// 2. LOOKBEHIND ASSERTIONS
// ============================================

class Lookbehind {
  // Positive lookbehind (?<=pattern)
  static positiveLookbehind() {
    // Match "world" only if preceded by "hello "
    const pattern = /(?<=hello\s)world/;
    
    return {
      pattern: pattern,
      example1: "hello world".match(pattern),         // 'world'
      example2: "hi world".match(pattern) === null,   // false
      note: "Matches 'world' but doesn't consume 'hello '"
    };
  }

  // Negative lookbehind (?<!pattern)
  static negativeLookbehind() {
    // Match "world" only if NOT preceded by "hello "
    const pattern = /(?<!hello\s)world/;
    
    return {
      pattern: pattern,
      example1: "hi world".match(pattern),            // 'world'
      example2: "hello world".match(pattern) === null, // false
      note: "Matches 'world' only if NOT preceded by 'hello '"
    };
  }

  // Extract price without currency symbol
  static extractPrice() {
    // Match number after $ sign
    const pattern = /(?<=\$)\d+\.?\d*/;
    
    return {
      pattern: pattern,
      example: "Price: $29.99".match(pattern),       // '29.99'
      note: "Extracts price without consuming $"
    };
  }
}

// ============================================
// 3. BACKREFERENCES
// ============================================

class Backreferences {
  // Numbered backreferences
  static numberedBackreferences() {
    // Match repeated words
    const pattern = /\b(\w+)\s+\1\b/;
    
    return {
      pattern: pattern,
      example1: "hello hello".match(pattern),         // 'hello hello'
      example2: "hello world".match(pattern) === null, // false
      explanation: "\\1 refers to first capturing group"
    };
  }

  // Named backreferences
  static namedBackreferences() {
    // Match repeated words using named groups
    const pattern = /\b(?<word>\w+)\s+\k<word>\b/;
    
    return {
      pattern: pattern,
      example: "hello hello".match(pattern),          // 'hello hello'
      explanation: "\\k<word> refers to named group 'word'"
    };
  }

  // HTML tag matching
  static htmlTagMatching() {
    // Match opening and closing tags
    const pattern = /<(\w+)>.*?<\/\1>/;
    
    return {
      pattern: pattern,
      example: "<div>content</div>".match(pattern),  // '<div>content</div>'
      explanation: "\\1 ensures closing tag matches opening tag"
    };
  }
}

// ============================================
// 4. CONDITIONAL PATTERNS
// ============================================

class ConditionalPatterns {
  // If-then-else pattern
  static ifThenElse() {
    // Match "Mr" or "Mrs" followed by name, or just name
    const pattern = /(Mr|Mrs)?\s*(?(1)\w+|John|Jane)/;
    
    return {
      pattern: pattern,
      example1: "Mr Smith".match(pattern),
      example2: "John".match(pattern),
      explanation: "(?(1)...) checks if group 1 was matched"
    };
  }
}

// ============================================
// 5. UNICODE AND INTERNATIONALIZATION
// ============================================

class UnicodeRegex {
  // Unicode property escapes
  static unicodeProperties() {
    return {
      // \p{L} - Any letter (any language)
      anyLetter: /\p{L}/u,
      example1: "Hello 世界".match(/\p{L}/u),        // 'H'
      
      // \p{N} - Any number
      anyNumber: /\p{N}/u,
      example2: "123 一二三".match(/\p{N}/u),        // '1'
      
      // \p{Script=Latin} - Specific script
      latinScript: /\p{Script=Latin}/u,
      example3: "Hello".match(/\p{Script=Latin}/u),  // 'H'
      
      // \p{Script=Han} - Chinese characters
      chinese: /\p{Script=Han}/u,
      example4: "你好".match(/\p{Script=Han}/u),     // '你'
      
      // Emoji matching
      emoji: /\p{Emoji}/u,
      example5: "Hello 😀".match(/\p{Emoji}/u),      // '😀'
    };
  }

  // Multilingual word matching
  static multilingualWords() {
    // Match words in any language
    const pattern = /\p{L}+/u;
    
    return {
      pattern: pattern,
      example: "Hello 世界 مرحبا".match(/\p{L}+/gu), // ['Hello', '世界', 'مرحبا']
      note: "Matches words in any language"
    };
  }
}

// ============================================
// 6. COMPLEX VALIDATION PATTERNS
// ============================================

class ComplexValidation {
  // Email validation (more robust)
  static robustEmail() {
    const email = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    
    return {
      pattern: email,
      valid: email.test("user.name+tag@example.co.uk"),
      invalid: email.test("invalid@"),
      note: "RFC 5322 compliant email validation"
    };
  }

  // Credit card validation (Luhn algorithm pattern)
  static creditCard() {
    // Basic pattern (Luhn check requires code)
    const card = /^(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|3[47][0-9]{13})$/;
    
    return {
      pattern: card,
      visa: card.test("4111111111111111"),
      mastercard: card.test("5555555555554444"),
      amex: card.test("378282246310005"),
      note: "Pattern only, Luhn algorithm needed for full validation"
    };
  }

  // IPv4 address
  static ipv4Address() {
    const ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    
    return {
      pattern: ipv4,
      valid: ipv4.test("192.168.1.1"),
      invalid: ipv4.test("999.999.999.999"),
      note: "Validates 0-255 range for each octet"
    };
  }

  // Time validation (24-hour format)
  static time24Hour() {
    const time = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
    
    return {
      pattern: time,
      valid: time.test("23:59"),
      invalid: time.test("24:00"),
      note: "Validates hours (0-23) and minutes (0-59)"
    };
  }
}

// ============================================
// 7. TEXT PROCESSING PATTERNS
// ============================================

class TextProcessing {
  // Extract all URLs
  static extractUrls() {
    const urlPattern = /https?:\/\/[^\s]+/g;
    const text = "Visit https://example.com and http://test.org";
    
    return {
      pattern: urlPattern,
      matches: text.match(urlPattern),  // ['https://example.com', 'http://test.org']
    };
  }

  // Extract hashtags
  static extractHashtags() {
    const hashtag = /#\w+/g;
    const text = "Check out #javascript #regex #coding";
    
    return {
      pattern: hashtag,
      matches: text.match(hashtag),  // ['#javascript', '#regex', '#coding']
    };
  }

  // Extract mentions
  static extractMentions() {
    const mention = /@\w+/g;
    const text = "Hey @john and @jane, check this out!";
    
    return {
      pattern: mention,
      matches: text.match(mention),  // ['@john', '@jane']
    };
  }

  // Remove HTML tags
  static removeHtmlTags() {
    const html = "<div>Hello <b>World</b></div>";
    const cleaned = html.replace(/<[^>]+>/g, '');
    
    return {
      original: html,
      cleaned: cleaned,  // 'Hello World'
      pattern: /<[^>]+>/g
    };
  }

  // Extract numbers
  static extractNumbers() {
    const text = "Price: $29.99, Quantity: 5";
    const numbers = text.match(/\d+\.?\d*/g);
    
    return {
      text: text,
      numbers: numbers,  // ['29.99', '5']
    };
  }
}

// ============================================
// 8. REPLACEMENT PATTERNS
// ============================================

class ReplacementPatterns {
  // Replace with captured groups
  static replaceWithGroups() {
    const text = "John Doe";
    const replaced = text.replace(/(\w+)\s+(\w+)/, '$2, $1');
    
    return {
      original: text,
      replaced: replaced,  // 'Doe, John'
      explanation: "$1 and $2 refer to captured groups"
    };
  }

  // Replace with function
  static replaceWithFunction() {
    const text = "hello world";
    const replaced = text.replace(/\b\w/g, (match) => match.toUpperCase());
    
    return {
      original: text,
      replaced: replaced,  // 'Hello World'
      explanation: "Function receives match and returns replacement"
    };
  }

  // Mask sensitive data
  static maskData() {
    // Mask credit card (show last 4 digits)
    const card = "4111111111111111";
    const masked = card.replace(/\d(?=\d{4})/g, '*');
    
    return {
      original: card,
      masked: masked,  // '************1111'
    };
  }

  // Format phone number
  static formatPhone() {
    const phone = "5551234567";
    const formatted = phone.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
    
    return {
      original: phone,
      formatted: formatted,  // '(555) 123-4567'
    };
  }
}

// ============================================
// 9. PERFORMANCE OPTIMIZATION
// ============================================

class PerformanceOptimization {
  // Compile regex once
  static compileOnce() {
    // Bad: Creates new regex each time
    function badExample(text) {
      return /pattern/.test(text);  // New regex each call
    }
    
    // Good: Reuse compiled regex
    const compiledRegex = /pattern/;
    function goodExample(text) {
      return compiledRegex.test(text);  // Reuses regex
    }
    
    return {
      bad: badExample,
      good: goodExample,
      note: "Compile regex once, reuse it"
    };
  }

  // Use non-capturing groups when possible
  static nonCapturingGroups() {
    // If you don't need the captured value, use (?:)
    const withCapture = /(cat|dog)/;      // Slower (captures)
    const withoutCapture = /(?:cat|dog)/; // Faster (doesn't capture)
    
    return {
      withCapture: withCapture,
      withoutCapture: withoutCapture,
      note: "Non-capturing groups are faster"
    };
  }

  // Avoid catastrophic backtracking
  static avoidBacktracking() {
    // Bad: Can cause catastrophic backtracking
    const bad = /(a+)+b/;
    
    // Good: More specific
    const good = /a+b/;
    
    return {
      bad: bad,
      good: good,
      note: "Avoid nested quantifiers on same pattern"
    };
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * ADVANCED CONCEPTS:
 * 
 * Lookahead/Lookbehind:
 * - (?=pattern) - Positive lookahead
 * - (?!pattern) - Negative lookahead
 * - (?<=pattern) - Positive lookbehind
 * - (?<!pattern) - Negative lookbehind
 * 
 * Backreferences:
 * - \1, \2 - Numbered backreferences
 * - \k<name> - Named backreferences
 * 
 * Unicode:
 * - \p{L} - Any letter
 * - \p{N} - Any number
 * - \p{Script=...} - Specific script
 * 
 * Performance:
 * - Compile once, reuse
 * - Use non-capturing groups
 * - Avoid nested quantifiers
 */

export {
  Lookahead,
  Lookbehind,
  Backreferences,
  ConditionalPatterns,
  UnicodeRegex,
  ComplexValidation,
  TextProcessing,
  ReplacementPatterns,
  PerformanceOptimization
};
