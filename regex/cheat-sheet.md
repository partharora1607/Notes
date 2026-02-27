# Regex Cheat Sheet - Quick Reference

## 📋 Character Classes

| Pattern | Matches | Example |
|---------|---------|---------|
| `.` | Any character (except newline) | `a.b` matches `aab`, `a1b` |
| `[abc]` | Any of: a, b, or c | `[aeiou]` matches vowels |
| `[^abc]` | Not: a, b, or c | `[^0-9]` matches non-digits |
| `[a-z]` | Range: a to z | `[a-z]` matches lowercase |
| `[0-9]` | Range: 0 to 9 | `[0-9]` matches digits |
| `\d` | Digit (0-9) | `\d` matches `5` |
| `\D` | Non-digit | `\D` matches `a` |
| `\w` | Word char (a-z, A-Z, 0-9, _) | `\w` matches `a`, `1`, `_` |
| `\W` | Non-word char | `\W` matches ` `, `!` |
| `\s` | Whitespace | `\s` matches space, tab |
| `\S` | Non-whitespace | `\S` matches `a`, `1` |

## 🔢 Quantifiers

| Pattern | Matches | Example |
|---------|---------|---------|
| `*` | Zero or more (0+) | `a*` matches `""`, `a`, `aaa` |
| `+` | One or more (1+) | `a+` matches `a`, `aaa` |
| `?` | Zero or one (optional) | `a?` matches `""`, `a` |
| `{n}` | Exactly n times | `a{3}` matches `aaa` |
| `{n,}` | n or more times | `a{2,}` matches `aa`, `aaa` |
| `{n,m}` | Between n and m times | `a{2,4}` matches `aa`, `aaa`, `aaaa` |
| `*?` | Lazy (non-greedy) | `a*?` matches minimal |
| `+?` | Lazy (non-greedy) | `a+?` matches minimal |

## 📍 Anchors

| Pattern | Matches | Example |
|---------|---------|---------|
| `^` | Start of string | `^hello` matches start |
| `$` | End of string | `world$` matches end |
| `\b` | Word boundary | `\bword\b` matches whole word |
| `\B` | Non-word boundary | `\Bword\B` matches in middle |

## 👥 Groups

| Pattern | Matches | Example |
|---------|---------|---------|
| `(pattern)` | Capturing group | `(\w+)` captures word |
| `(?:pattern)` | Non-capturing group | `(?:cat\|dog)` doesn't capture |
| `(?<name>pattern)` | Named group | `(?<year>\d{4})` named capture |
| `\1`, `\2` | Backreference | `(\w+)\s+\1` repeated word |
| `\k<name>` | Named backreference | `(?<word>\w+)\s+\k<word>` |

## 🔍 Lookahead/Lookbehind

| Pattern | Matches | Example |
|---------|---------|---------|
| `(?=pattern)` | Positive lookahead | `hello(?=\sworld)` |
| `(?!pattern)` | Negative lookahead | `hello(?!\sworld)` |
| `(?<=pattern)` | Positive lookbehind | `(?<=hello\s)world` |
| `(?<!pattern)` | Negative lookbehind | `(?<!hello\s)world` |

## 🚩 Flags

| Flag | Meaning | Example |
|------|---------|---------|
| `i` | Case-insensitive | `/hello/i` matches `HELLO` |
| `g` | Global (all matches) | `/a/g` finds all `a` |
| `m` | Multiline | `^` and `$` match line breaks |
| `s` | Dotall | `.` matches newline |
| `u` | Unicode | `\p{L}` matches any letter |
| `y` | Sticky | Matches from lastIndex |

## 🔤 Alternation

| Pattern | Matches | Example |
|---------|---------|---------|
| `\|` | OR operator | `cat\|dog\|bird` |

## 🔧 Common Patterns

### Email
```javascript
/^[^\s@]+@[^\s@]+\.[^\s@]+$/
```

### Phone (US)
```javascript
/^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/
```

### URL
```javascript
/^https?:\/\/[\w\-]+(\.[\w\-]+)+/
```

### Password (8+ chars, upper, lower, number, special)
```javascript
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/
```

### Date (MM/DD/YYYY)
```javascript
/^\d{2}\/\d{2}\/\d{4}$/
```

### IP Address
```javascript
/^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/
```

### Hex Color
```javascript
/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/
```

## 📝 JavaScript Methods

```javascript
// Test
/pattern/.test(string)           // Returns true/false

// Match
string.match(/pattern/)          // Returns first match
string.match(/pattern/g)         // Returns all matches

// Replace
string.replace(/pattern/, 'new') // Replace first
string.replace(/pattern/g, 'new') // Replace all

// Search
string.search(/pattern/)         // Returns index

// Split
string.split(/pattern/)         // Split by pattern
```

## 🎯 Quick Examples

```javascript
// Extract emails
text.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g)

// Extract URLs
text.match(/https?:\/\/[^\s]+/g)

// Extract hashtags
text.match(/#\w+/g)

// Remove HTML tags
html.replace(/<[^>]+>/g, '')

// Format phone
phone.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3')

// Mask credit card
card.replace(/\d(?=\d{4})/g, '*')
```

## ⚠️ Common Mistakes

1. **Forget to escape**: Use `\.` not `.` for literal dot
2. **Missing anchors**: Use `^` and `$` for exact matches
3. **Greedy quantifiers**: Use `*?` for lazy matching
4. **Not handling empty**: Consider edge cases

---

**Print this and keep it handy! 📌**
