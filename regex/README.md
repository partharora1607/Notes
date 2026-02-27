# Regular Expressions (Regex) - Complete Guide

A comprehensive guide to Regular Expressions covering fundamentals, intermediate patterns, and practical examples.

## 📚 Table of Contents

### Basics
1. [Regex Fundamentals](./basics/01-regex-fundamentals.js) - What are regex, basic syntax, character classes, quantifiers, anchors, groups, flags

### Intermediate
1. [Advanced Patterns](./intermediate/01-advanced-patterns.js) - Lookahead/lookbehind, backreferences, Unicode, complex validation, performance

### Examples
1. [Practical Examples](./examples/01-practical-examples.js) - Real-world validation, data extraction, text processing, search/replace, parsing

### Quick Reference
1. [Cheat Sheet](./cheat-sheet.md) - Quick reference guide for all regex patterns

---

## 🎯 Key Topics Covered

### Fundamentals
- **What are Regex**: Pattern matching tool
- **Character Classes**: `.`, `[abc]`, `[^abc]`, `\d`, `\w`, `\s`
- **Quantifiers**: `*`, `+`, `?`, `{n}`, `{n,m}`, greedy vs lazy
- **Anchors**: `^`, `$`, `\b` (word boundary)
- **Groups**: Capturing `()`, non-capturing `(?:)`, named `(?<name>)`
- **Alternation**: `|` (OR operator)
- **Flags**: `i` (case-insensitive), `g` (global), `m` (multiline), `s` (dotall)

### Intermediate
- **Lookahead**: `(?=pattern)` positive, `(?!pattern)` negative
- **Lookbehind**: `(?<=pattern)` positive, `(?<!pattern)` negative
- **Backreferences**: `\1`, `\2`, `\k<name>`
- **Unicode**: `\p{L}`, `\p{N}`, `\p{Script=...}`
- **Complex Validation**: Email, credit card, IP address
- **Performance**: Optimization techniques

### Practical Examples
- **Validation**: Email, phone, URL, password, date
- **Extraction**: Emails, URLs, hashtags, mentions, numbers
- **Text Processing**: Remove HTML, normalize, case conversion
- **Search/Replace**: Format phone, mask data, remove duplicates
- **Parsing**: Query strings, CSV, log entries

---

## 🚀 Quick Reference

### Character Classes

```javascript
.          // Any character (except newline)
[abc]      // Any of: a, b, or c
[^abc]     // Not: a, b, or c
[a-z]      // Range: a to z
\d         // Digit (0-9)
\D         // Non-digit
\w         // Word character (a-z, A-Z, 0-9, _)
\W         // Non-word character
\s         // Whitespace
\S         // Non-whitespace
```

### Quantifiers

```javascript
*          // Zero or more (0+)
+          // One or more (1+)
?          // Zero or one (optional)
{n}        // Exactly n times
{n,}       // n or more times
{n,m}      // Between n and m times
*?         // Lazy (non-greedy)
+?         // Lazy (non-greedy)
```

### Anchors

```javascript
^          // Start of string
$          // End of string
\b         // Word boundary
\B         // Non-word boundary
```

### Groups

```javascript
(pattern)          // Capturing group
(?:pattern)        // Non-capturing group
(?<name>pattern)    // Named group
```

### Flags

```javascript
/pattern/i    // Case-insensitive
/pattern/g    // Global (all matches)
/pattern/m    // Multiline
/pattern/s    // Dotall (. matches newline)
/pattern/u    // Unicode
```

---

## 💡 Common Patterns

### Email Validation
```javascript
const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
email.test("user@example.com");  // true
```

### Phone Number
```javascript
const phone = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
phone.test("(555) 123-4567");  // true
```

### URL
```javascript
const url = /^https?:\/\/[\w\-]+(\.[\w\-]+)+([\w\-\.,@?^=%&:/~\+#]*[\w\-\@?^=%&/~\+#])?$/;
url.test("https://example.com");  // true
```

### Password (8+ chars, uppercase, lowercase, number, special)
```javascript
const password = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
password.test("Password123!");  // true
```

### Extract URLs
```javascript
const text = "Visit https://example.com and http://test.org";
const urls = text.match(/https?:\/\/[^\s]+/g);
// ['https://example.com', 'http://test.org']
```

### Remove HTML Tags
```javascript
const html = "<div>Hello <b>World</b></div>";
const text = html.replace(/<[^>]+>/g, '');
// 'Hello World'
```

---

## 🎓 Learning Path

### Step 1: Basics
1. Learn character classes (`.`, `[abc]`, `\d`, `\w`)
2. Learn quantifiers (`*`, `+`, `?`, `{n}`)
3. Learn anchors (`^`, `$`, `\b`)
4. Practice with simple patterns

### Step 2: Groups and Flags
1. Learn capturing groups `()`
2. Learn non-capturing groups `(?:)`
3. Learn flags (`i`, `g`, `m`)
4. Practice with real examples

### Step 3: Intermediate
1. Learn lookahead/lookbehind
2. Learn backreferences
3. Learn Unicode patterns
4. Practice complex validation

### Step 4: Advanced
1. Learn performance optimization
2. Learn complex parsing
3. Build real-world solutions
4. Master regex debugging

---

## 🔧 Tools and Resources

### Online Regex Testers
- [Regex101](https://regex101.com/) - Best for testing and debugging
- [RegExr](https://regexr.com/) - Interactive regex learning
- [RegexPal](https://www.regexpal.com/) - Simple tester

### JavaScript Methods
```javascript
// Test if pattern matches
/pattern/.test(string)

// Find first match
string.match(/pattern/)

// Find all matches
string.match(/pattern/g)

// Replace
string.replace(/pattern/, replacement)

// Search (returns index)
string.search(/pattern/)

// Split
string.split(/pattern/)
```

---

## 📝 Best Practices

1. **Use descriptive patterns**: Comment complex regex
2. **Test thoroughly**: Test edge cases
3. **Escape special characters**: Use `\` for literal characters
4. **Use non-capturing groups**: When you don't need the capture
5. **Compile once**: Reuse compiled regex objects
6. **Avoid catastrophic backtracking**: Don't nest quantifiers
7. **Use anchors**: `^` and `$` for exact matches
8. **Validate input**: Check input before applying regex

---

## 🐛 Common Mistakes

### 1. Forgetting to escape special characters
```javascript
// ❌ Wrong
/./  // Matches any character

// ✅ Right
/\./  // Matches literal dot
```

### 2. Not using anchors for validation
```javascript
// ❌ Wrong (matches "123" in "abc123def")
/\d{3}/

// ✅ Right (exact match)
/^\d{3}$/
```

### 3. Greedy vs lazy quantifiers
```javascript
// ❌ Greedy (matches too much)
/<.*>/  // Matches entire string

// ✅ Lazy (matches minimal)
/<.*?>/  // Matches first tag only
```

### 4. Not handling edge cases
```javascript
// ❌ Doesn't handle empty string
/^.+$/

// ✅ Handles empty string
/^.*$/
```

---

## 🎯 Use Cases

### Validation
- Email addresses
- Phone numbers
- URLs
- Credit cards
- Passwords
- Dates and times
- IP addresses

### Extraction
- Extract emails from text
- Extract URLs from text
- Extract hashtags/mentions
- Extract numbers
- Extract dates

### Processing
- Remove HTML tags
- Normalize whitespace
- Format phone numbers
- Mask sensitive data
- Convert case (camelCase, kebab-case, etc.)

### Parsing
- Parse query strings
- Parse CSV data
- Parse log files
- Parse configuration files

---

## 📚 Additional Resources

- [MDN Regex Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions)
- [Regular-Expressions.info](https://www.regular-expressions.info/)
- [Regex101](https://regex101.com/) - Test and debug regex

---

**Happy Learning! 🚀**

Master regex to become more efficient at text processing, validation, and data extraction!
