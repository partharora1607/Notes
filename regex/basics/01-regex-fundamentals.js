/**
 * ============================================
 * REGULAR EXPRESSIONS - FUNDAMENTALS
 * ============================================
 * 
 * This file covers:
 * - What are Regular Expressions
 * - Basic syntax and patterns
 * - Character classes
 * - Quantifiers
 * - Anchors
 * - Groups and alternation
 * - Escaping special characters
 */

// ============================================
// 1. WHAT ARE REGULAR EXPRESSIONS?
// ============================================

/**
 * REGULAR EXPRESSIONS (Regex):
 * 
 * Definition: Pattern matching tool for strings
 * Purpose: Search, match, replace, and validate text
 * 
 * Why Use Regex:
 * - Validate user input (email, phone, etc.)
 * - Extract data from text
 * - Search and replace patterns
 * - Parse structured data
 * - Clean and format text
 */

// Creating regex in JavaScript
const regex1 = /pattern/;                    // Literal syntax
const regex2 = new RegExp('pattern');        // Constructor syntax
const regex3 = /pattern/flags;               // With flags

// ============================================
// 2. BASIC PATTERNS
// ============================================

class RegexBasics {
  // Literal characters
  static literalMatch() {
    const text = "Hello World";
    const pattern = /Hello/;
    return pattern.test(text);  // true
  }

  // Case sensitivity
  static caseSensitivity() {
    const text = "Hello World";
    const caseSensitive = /hello/;      // false (case-sensitive)
    const caseInsensitive = /hello/i;   // true (i flag)
    
    return {
      sensitive: caseSensitive.test(text),
      insensitive: caseInsensitive.test(text)
    };
  }
}

// ============================================
// 3. CHARACTER CLASSES
// ============================================

class CharacterClasses {
  // Single character
  static singleChar() {
    // Match any single character
    const pattern = /./;  // Matches any character except newline
    
    return {
      example: "a.b".match(/a.b/),  // Matches "aab", "a1b", "a b"
      note: "Dot (.) matches any character"
    };
  }

  // Character sets
  static characterSets() {
    // [abc] - Matches any one of: a, b, or c
    const vowels = /[aeiou]/;
    "hello".match(vowels);  // Matches 'e'
    
    // [a-z] - Character range
    const lowercase = /[a-z]/;
    "Hello123".match(lowercase);  // Matches 'e'
    
    // [0-9] - Digit range
    const digits = /[0-9]/;
    "abc123".match(digits);  // Matches '1'
    
    // [a-zA-Z0-9] - Alphanumeric
    const alphanumeric = /[a-zA-Z0-9]/;
    
    return {
      vowels: vowels,
      lowercase: lowercase,
      digits: digits,
      alphanumeric: alphanumeric
    };
  }

  // Negated character class
  static negatedClass() {
    // [^abc] - Matches anything EXCEPT a, b, or c
    const notVowel = /[^aeiou]/;
    "hello".match(notVowel);  // Matches 'h'
    
    // [^0-9] - Non-digit
    const nonDigit = /[^0-9]/;
    "123abc".match(nonDigit);  // Matches 'a'
    
    return {
      notVowel: notVowel,
      nonDigit: nonDigit
    };
  }

  // Predefined character classes
  static predefinedClasses() {
    return {
      // \d - Digit (0-9)
      digit: /\d/,
      example1: "abc123".match(/\d/),  // '1'
      
      // \D - Non-digit
      nonDigit: /\D/,
      example2: "123abc".match(/\D/),  // 'a'
      
      // \w - Word character (a-z, A-Z, 0-9, _)
      wordChar: /\w/,
      example3: "hello_world".match(/\w/),  // 'h'
      
      // \W - Non-word character
      nonWord: /\W/,
      example4: "hello world".match(/\W/),  // ' ' (space)
      
      // \s - Whitespace (space, tab, newline)
      whitespace: /\s/,
      example5: "hello world".match(/\s/),  // ' '
      
      // \S - Non-whitespace
      nonWhitespace: /\S/,
      example6: "  hello".match(/\S/),  // 'h'
    };
  }
}

// ============================================
// 4. QUANTIFIERS
// ============================================

class Quantifiers {
  // Basic quantifiers
  static basicQuantifiers() {
    return {
      // * - Zero or more (0+)
      zeroOrMore: /a*/,
      example1: "aaa".match(/a*/),      // 'aaa'
      example2: "".match(/a*/),         // '' (matches empty)
      
      // + - One or more (1+)
      oneOrMore: /a+/,
      example3: "aaa".match(/a+/),       // 'aaa'
      example4: "".match(/a+/) === null,  // false (no match)
      
      // ? - Zero or one (optional)
      zeroOrOne: /a?/,
      example5: "a".match(/a?/),         // 'a'
      example6: "".match(/a?/),          // '' (matches empty)
      
      // {n} - Exactly n times
      exactlyN: /a{3}/,
      example7: "aaa".match(/a{3}/),     // 'aaa'
      example8: "aa".match(/a{3}/) === null,  // false
      
      // {n,} - n or more times
      nOrMore: /a{2,}/,
      example9: "aaa".match(/a{2,}/),    // 'aaa'
      
      // {n,m} - Between n and m times
      between: /a{2,4}/,
      example10: "aaa".match(/a{2,4}/),  // 'aaa'
      example11: "aaaaa".match(/a{2,4}/), // 'aaaa' (matches first 4)
    };
  }

  // Greedy vs Lazy
  static greedyVsLazy() {
    const text = "aaa";
    
    return {
      // Greedy (default) - Matches as much as possible
      greedy: text.match(/a+/),        // 'aaa' (all)
      
      // Lazy (?) - Matches as little as possible
      lazy: text.match(/a+?/),         // 'a' (one)
      
      // Example with multiple matches
      greedyMultiple: "aaa bbb".match(/a+.*b+/),      // 'aaa bbb' (greedy)
      lazyMultiple: "aaa bbb".match(/a+.*?b+/),      // 'aaa b' (lazy)
    };
  }
}

// ============================================
// 5. ANCHORS
// ============================================

class Anchors {
  static anchorExamples() {
    return {
      // ^ - Start of string
      start: /^hello/,
      example1: "hello world".match(/^hello/),      // 'hello'
      example2: "world hello".match(/^hello/) === null,  // false
      
      // $ - End of string
      end: /world$/,
      example3: "hello world".match(/world$/),     // 'world'
      example4: "world hello".match(/world$/) === null,  // false
      
      // ^...$ - Exact match
      exact: /^hello$/,
      example5: "hello".match(/^hello$/),           // 'hello'
      example6: "hello world".match(/^hello$/) === null,  // false
      
      // \b - Word boundary
      wordBoundary: /\bhello\b/,
      example7: "hello world".match(/\bhello\b/),  // 'hello'
      example8: "helloworld".match(/\bhello\b/) === null,  // false
      
      // \B - Non-word boundary
      nonWordBoundary: /\Bhello\B/,
      example9: "helloworld".match(/\Bhello\B/),    // 'hello'
    };
  }
}

// ============================================
// 6. GROUPS AND CAPTURING
// ============================================

class Groups {
  // Capturing groups
  static capturingGroups() {
    const text = "John Doe";
    
    // (pattern) - Capturing group
    const pattern = /(\w+)\s+(\w+)/;
    const match = text.match(pattern);
    
    return {
      fullMatch: match[0],      // 'John Doe'
      group1: match[1],          // 'John'
      group2: match[2],          // 'Doe'
      allGroups: match           // ['John Doe', 'John', 'Doe']
    };
  }

  // Non-capturing groups
  static nonCapturingGroups() {
    // (?:pattern) - Non-capturing group
    const pattern = /(?:Mr|Mrs|Ms)\.\s+(\w+)/;
    const match = "Mr. John".match(pattern);
    
    return {
      fullMatch: match[0],       // 'Mr. John'
      captured: match[1],       // 'John' (only this is captured)
      note: "Mr/Mrs/Ms not captured"
    };
  }

  // Named groups (ES2018)
  static namedGroups() {
    // (?<name>pattern) - Named capturing group
    const pattern = /(?<firstName>\w+)\s+(?<lastName>\w+)/;
    const match = "John Doe".match(pattern);
    
    return {
      fullMatch: match[0],
      firstName: match.groups.firstName,  // 'John'
      lastName: match.groups.lastName,    // 'Doe'
      allGroups: match.groups
    };
  }
}

// ============================================
// 7. ALTERNATION
// ============================================

class Alternation {
  static alternationExamples() {
    // | - OR operator
    const pattern = /cat|dog|bird/;
    
    return {
      example1: "I have a cat".match(pattern),      // 'cat'
      example2: "I have a dog".match(pattern),      // 'dog'
      example3: "I have a bird".match(pattern),     // 'bird'
      
      // With groups
      withGroups: /(cat|dog|bird)s?/,
      example4: "I have cats".match(/(cat|dog|bird)s?/),  // 'cats'
    };
  }
}

// ============================================
// 8. ESCAPING SPECIAL CHARACTERS
// ============================================

class Escaping {
  static escapeExamples() {
    // Special characters that need escaping: . * + ? ^ $ { } [ ] ( ) | \
    
    return {
      // Match literal dot
      dot: /\./,
      example1: "file.txt".match(/\.txt/),  // '.txt'
      
      // Match literal asterisk
      asterisk: /\*/,
      example2: "2*2=4".match(/\*/),       // '*'
      
      // Match literal plus
      plus: /\+/,
      example3: "1+1=2".match(/\+/),        // '+'
      
      // Match literal question mark
      question: /\?/,
      example4: "What?".match(/\?/),        // '?'
      
      // Match literal parentheses
      parens: /\(\)/,
      example5: "empty()".match(/\(\)/),   // '()'
      
      // Match literal backslash
      backslash: /\\/,
      example6: "path\\to\\file".match(/\\/),  // '\'
    };
  }
}

// ============================================
// 9. FLAGS
// ============================================

class RegexFlags {
  static flagExamples() {
    return {
      // i - Case insensitive
      caseInsensitive: /hello/i,
      example1: "HELLO".match(/hello/i),   // 'HELLO'
      
      // g - Global (find all matches)
      global: /a/g,
      example2: "aaa".match(/a/g),         // ['a', 'a', 'a']
      example3: "aaa".match(/a/),          // ['a'] (only first)
      
      // m - Multiline (^ and $ match line breaks)
      multiline: /^hello$/m,
      example4: "hello\nworld".match(/^hello$/m),  // 'hello'
      
      // s - Dotall (. matches newline)
      dotall: /hello.world/s,
      example5: "hello\nworld".match(/hello.world/s),  // 'hello\nworld'
      
      // u - Unicode
      unicode: /\u{1F600}/u,
      
      // y - Sticky (matches from lastIndex)
      sticky: /a/y,
      
      // Multiple flags
      multiple: /hello/gi,  // Case insensitive + global
    };
  }
}

// ============================================
// 10. COMMON PATTERNS
// ============================================

class CommonPatterns {
  // Email validation (basic)
  static emailPattern() {
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return {
      pattern: email,
      valid: email.test("user@example.com"),      // true
      invalid: email.test("invalid-email"),       // false
    };
  }

  // Phone number (US format)
  static phonePattern() {
    const phone = /^\(\d{3}\)\s?\d{3}-\d{4}$/;
    return {
      pattern: phone,
      valid: phone.test("(555) 123-4567"),       // true
      invalid: phone.test("555-123-4567"),       // false
    };
  }

  // URL pattern
  static urlPattern() {
    const url = /^https?:\/\/[\w\-]+(\.[\w\-]+)+([\w\-\.,@?^=%&:/~\+#]*[\w\-\@?^=%&/~\+#])?$/;
    return {
      pattern: url,
      valid: url.test("https://example.com"),     // true
      invalid: url.test("not-a-url"),             // false
    };
  }

  // Date pattern (MM/DD/YYYY)
  static datePattern() {
    const date = /^\d{2}\/\d{2}\/\d{4}$/;
    return {
      pattern: date,
      valid: date.test("12/25/2023"),            // true
      invalid: date.test("2023-12-25"),           // false
    };
  }

  // Password (8+ chars, 1 uppercase, 1 lowercase, 1 number)
  static passwordPattern() {
    const password = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return {
      pattern: password,
      valid: password.test("Password123"),        // true
      invalid: password.test("password"),         // false
    };
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY CONCEPTS:
 * 
 * Character Classes:
 * - . (any char), [abc] (set), [^abc] (negated)
 * - \d (digit), \w (word), \s (whitespace)
 * 
 * Quantifiers:
 * - * (0+), + (1+), ? (0 or 1)
 * - {n}, {n,}, {n,m}
 * - Greedy (default) vs Lazy (?)
 * 
 * Anchors:
 * - ^ (start), $ (end), \b (word boundary)
 * 
 * Groups:
 * - (pattern) - Capturing
 * - (?:pattern) - Non-capturing
 * - (?<name>pattern) - Named
 * 
 * Flags:
 * - i (case-insensitive)
 * - g (global)
 * - m (multiline)
 * - s (dotall)
 */

export {
  RegexBasics,
  CharacterClasses,
  Quantifiers,
  Anchors,
  Groups,
  Alternation,
  Escaping,
  RegexFlags,
  CommonPatterns
};
