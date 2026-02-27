/**
 * ============================================
 * STRING - Complete Guide to JavaScript Strings
 * ============================================
 * 
 * Strings are sequences of characters. They are immutable in JavaScript.
 * All string methods return new strings without modifying the original.
 */

// ============================================
// 1. CREATING STRINGS
// ============================================

// String literal (single quotes)
const str1 = 'Hello World';
console.log('Single quotes:', str1);

// String literal (double quotes)
const str2 = "Hello World";
console.log('Double quotes:', str2);

// Template literals (backticks) - ES6
const str3 = `Hello World`;
console.log('Template literal:', str3);

// String constructor
const str4 = new String('Hello World');
console.log('String constructor:', str4);

// Template literals with interpolation
const name = 'John';
const age = 30;
const str5 = `My name is ${name} and I'm ${age} years old`;
console.log('Interpolation:', str5);

// Multi-line strings with template literals
const multiLine = `
  Line 1
  Line 2
  Line 3
`;
console.log('Multi-line:', multiLine);

// ============================================
// 2. STRING LENGTH
// ============================================

const lengthStr = 'Hello';
console.log('\n--- String Length ---');
console.log('Length:', lengthStr.length); // 5

// ============================================
// 3. ACCESSING CHARACTERS
// ============================================

const accessStr = 'Hello';

// Bracket notation
console.log('\n--- Accessing Characters ---');
console.log('First char:', accessStr[0]); // 'H'
console.log('Last char:', accessStr[accessStr.length - 1]); // 'o'

// charAt() method
console.log('charAt(0):', accessStr.charAt(0)); // 'H'
console.log('charAt(10):', accessStr.charAt(10)); // '' (empty string, not undefined)

// charCodeAt() - Get character code
console.log('charCodeAt(0):', accessStr.charCodeAt(0)); // 72 (H)

// at() method (ES2022) - Supports negative indices
console.log('at(0):', accessStr.at(0)); // 'H'
console.log('at(-1):', accessStr.at(-1)); // 'o'
console.log('at(-2):', accessStr.at(-2)); // 'l'

// ============================================
// 4. STRING SEARCHING
// ============================================

const searchStr = 'Hello World Hello';

// indexOf() - Find first occurrence
console.log('\n--- String Searching ---');
console.log('indexOf("Hello"):', searchStr.indexOf('Hello')); // 0
console.log('indexOf("World"):', searchStr.indexOf('World')); // 6
console.log('indexOf("xyz"):', searchStr.indexOf('xyz')); // -1 (not found)

// indexOf() with start position
console.log('indexOf("Hello", 1):', searchStr.indexOf('Hello', 1)); // 12

// lastIndexOf() - Find last occurrence
console.log('lastIndexOf("Hello"):', searchStr.lastIndexOf('Hello')); // 12

// search() - Search with regex
console.log('search(/World/):', searchStr.search(/World/)); // 6
console.log('search(/xyz/):', searchStr.search(/xyz/)); // -1

// includes() - Check if string contains substring
console.log('includes("World"):', searchStr.includes('World')); // true
console.log('includes("xyz"):', searchStr.includes('xyz')); // false

// startsWith() - Check if string starts with
console.log('startsWith("Hello"):', searchStr.startsWith('Hello')); // true
console.log('startsWith("World"):', searchStr.startsWith('World')); // false

// endsWith() - Check if string ends with
console.log('endsWith("Hello"):', searchStr.endsWith('Hello')); // true
console.log('endsWith("World"):', searchStr.endsWith('World')); // false

// ============================================
// 5. STRING EXTRACTION
// ============================================

const extractStr = 'Hello World';

// slice() - Extract substring (start, end)
console.log('\n--- String Extraction ---');
console.log('slice(0, 5):', extractStr.slice(0, 5)); // 'Hello'
console.log('slice(6):', extractStr.slice(6)); // 'World'
console.log('slice(-5):', extractStr.slice(-5)); // 'World' (from end)
console.log('slice(0, -6):', extractStr.slice(0, -6)); // 'Hello'

// substring() - Extract substring (start, end)
console.log('substring(0, 5):', extractStr.substring(0, 5)); // 'Hello'
console.log('substring(6):', extractStr.substring(6)); // 'World'
// Note: substring() swaps arguments if start > end

// substr() - Extract substring (start, length) - DEPRECATED
console.log('substr(0, 5):', extractStr.substr(0, 5)); // 'Hello'

// ============================================
// 6. STRING MODIFICATION
// ============================================

const modifyStr = 'Hello World';

// toUpperCase() - Convert to uppercase
console.log('\n--- String Modification ---');
console.log('toUpperCase():', modifyStr.toUpperCase()); // 'HELLO WORLD'

// toLowerCase() - Convert to lowercase
console.log('toLowerCase():', modifyStr.toLowerCase()); // 'hello world'

// replace() - Replace first occurrence
console.log('replace("World", "Universe"):', modifyStr.replace('World', 'Universe'));

// replaceAll() - Replace all occurrences (ES2021)
const replaceAllStr = 'Hello World Hello';
console.log('replaceAll("Hello", "Hi"):', replaceAllStr.replaceAll('Hello', 'Hi'));

// replace() with regex (global flag)
console.log('replace(/Hello/g, "Hi"):', replaceAllStr.replace(/Hello/g, 'Hi'));

// ============================================
// 7. STRING SPLITTING AND JOINING
// ============================================

const splitStr = 'apple,banana,orange';

// split() - Split string into array
console.log('\n--- Splitting and Joining ---');
console.log('split(","):', splitStr.split(',')); // ['apple', 'banana', 'orange']
console.log('split(""):', 'hello'.split('')); // ['h', 'e', 'l', 'l', 'o']
console.log('split(",", 2):', splitStr.split(',', 2)); // ['apple', 'banana'] (limit)

// join() - Join array into string (Array method, but related)
const arr = ['apple', 'banana', 'orange'];
console.log('join(","):', arr.join(',')); // 'apple,banana,orange'
console.log('join(" - "):', arr.join(' - ')); // 'apple - banana - orange'

// ============================================
// 8. STRING TRIMMING
// ============================================

const trimStr = '  Hello World  ';

// trim() - Remove whitespace from both ends
console.log('\n--- String Trimming ---');
console.log('trim():', trimStr.trim()); // 'Hello World'

// trimStart() / trimLeft() - Remove from start
console.log('trimStart():', trimStr.trimStart()); // 'Hello World  '

// trimEnd() / trimRight() - Remove from end
console.log('trimEnd():', trimStr.trimEnd()); // '  Hello World'

// ============================================
// 9. STRING PADDING
// ============================================

const padStr = '5';

// padStart() - Pad at start
console.log('\n--- String Padding ---');
console.log('padStart(3, "0"):', padStr.padStart(3, '0')); // '005'
console.log('padStart(5, "*"):', padStr.padStart(5, '*')); // '****5'

// padEnd() - Pad at end
console.log('padEnd(3, "0"):', padStr.padEnd(3, '0')); // '500'
console.log('padEnd(5, "*"):', padStr.padEnd(5, '*')); // '5****'

// ============================================
// 10. STRING REPETITION
// ============================================

// repeat() - Repeat string
console.log('\n--- String Repetition ---');
console.log('repeat(3):', 'Hello '.repeat(3)); // 'Hello Hello Hello '
console.log('repeat(0):', 'Hello'.repeat(0)); // ''

// ============================================
// 11. STRING COMPARISON
// ============================================

const strA = 'apple';
const strB = 'banana';
const strC = 'Apple';

// Comparison operators
console.log('\n--- String Comparison ---');
console.log('strA < strB:', strA < strB); // true (lexicographic)
console.log('strA > strB:', strA > strB); // false
console.log('strA === strB:', strA === strB); // false
/**
Strings are primitives in JavaScript
Primitives are compared by value, not by reference
You cannot observe or rely on string references in JS */

// Case-sensitive comparison
console.log('strA === strC:', strA === strC); // false
console.log('strA.toLowerCase() === strC.toLowerCase():', 
  strA.toLowerCase() === strC.toLowerCase()); // true

// localeCompare() - Compare with locale
console.log('localeCompare():', strA.localeCompare(strB)); // -1 (a comes before b)
console.log('localeCompare():', strB.localeCompare(strA)); // 1 (b comes after a)
console.log('localeCompare():', strA.localeCompare(strA)); // 0 (equal)

// ============================================
// 12. STRING CONVERSION
// ============================================

// toString() - Convert to string
const num = 123;
console.log('\n--- String Conversion ---');
console.log('toString():', num.toString()); // '123'
console.log('String():', String(num)); // '123'
console.log('Template literal:', `${num}`); // '123'

// String.fromCharCode() - Create from character codes
console.log('fromCharCode(72, 101, 108, 108, 111):', 
  String.fromCharCode(72, 101, 108, 108, 111)); // 'Hello'

// String.fromCodePoint() - Create from code points (supports Unicode)
console.log('fromCodePoint(128512):', String.fromCodePoint(128512)); // 😀

// ============================================
// 13. TEMPLATE LITERALS ADVANCED
// ============================================

// Tagged templates
function tag(strings, ...values) {
  console.log('Strings:', strings);
  console.log('Values:', values);
  return strings.reduce((result, str, i) => {
    return result + str + (values[i] || '');
  }, '');
}

const name2 = 'John';
const age2 = 30;
const tagged = tag`Hello, ${name2}! You are ${age2} years old.`;
console.log('\n--- Tagged Templates ---');
console.log('Tagged result:', tagged);

// Raw strings (access to raw string without escape processing)
function raw(strings) {
  return strings.raw[0];
}
console.log('Raw:', raw`Hello\nWorld`); // 'Hello\nWorld' (literal \n)

// ============================================
// 14. REGULAR EXPRESSIONS WITH STRINGS
// ============================================

const regexStr = 'Hello World Hello';

// match() - Match regex pattern
console.log('\n--- Regular Expressions ---');
console.log('match(/Hello/g):', regexStr.match(/Hello/g)); // ['Hello', 'Hello']
console.log('match(/xyz/):', regexStr.match(/xyz/)); // null

// matchAll() - Match all occurrences (returns iterator)
const matches = regexStr.matchAll(/Hello/g);
console.log('matchAll():', Array.from(matches));

// test() - Test if pattern matches (RegExp method)
const pattern = /Hello/;
console.log('test():', pattern.test(regexStr)); // true

// ============================================
// 15. PRACTICAL EXAMPLES
// ============================================

// Example 1: Capitalize first letter
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
console.log('\n--- Practical Examples ---');
console.log('Capitalize:', capitalize('hello')); // 'Hello'

// Example 2: Reverse string
function reverseString(str) {
  return str.split('').reverse().join('');
}
console.log('Reverse:', reverseString('hello')); // 'olleh'

// Example 3: Check if palindrome
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}
console.log('Is palindrome "racecar":', isPalindrome('racecar')); // true
console.log('Is palindrome "hello":', isPalindrome('hello')); // false

// Example 4: Count words
function countWords(str) {
  return str.trim().split(/\s+/).filter(word => word.length > 0).length;
}
console.log('Word count:', countWords('Hello World JavaScript')); // 3

// Example 5: Truncate string
function truncate(str, maxLength) {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + '...';
}
console.log('Truncate:', truncate('Hello World', 8)); // 'Hello...'

// Example 6: Extract domain from URL
function extractDomain(url) {
  const match = url.match(/https?:\/\/([^\/]+)/);
  return match ? match[1] : null;
}
console.log('Domain:', extractDomain('https://www.example.com/path')); // 'www.example.com'

// Example 7: Format phone number
function formatPhoneNumber(str) {
  const cleaned = str.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  return match ? `(${match[1]}) ${match[2]}-${match[3]}` : str;
}
console.log('Phone:', formatPhoneNumber('1234567890')); // '(123) 456-7890'

// Example 8: Slugify (URL-friendly string)
function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
console.log('Slugify:', slugify('Hello World! JavaScript')); // 'hello-world-javascript'

// ============================================
// SUMMARY
// ============================================
/*
Key String Methods:

Creation:
- 'string' or "string" - String literals
- `template` - Template literals
- new String() - String constructor

Access:
- str[index] - Bracket notation
- str.charAt(index) - Get character
- str.charCodeAt(index) - Get character code
- str.at(index) - Get character (supports negative)

Search:
- indexOf() - Find first occurrence
- lastIndexOf() - Find last occurrence
- search() - Search with regex
- includes() - Check if contains
- startsWith() - Check if starts with
- endsWith() - Check if ends with

Extraction:
- slice() - Extract substring
- substring() - Extract substring
- substr() - Extract substring (deprecated)

Modification:
- toUpperCase() - Convert to uppercase
- toLowerCase() - Convert to lowercase
- replace() - Replace first occurrence
- replaceAll() - Replace all occurrences

Splitting/Joining:
- split() - Split into array
- join() - Join array (Array method)

Trimming:
- trim() - Remove whitespace
- trimStart() / trimLeft() - Remove from start
- trimEnd() / trimRight() - Remove from end

Padding:
- padStart() - Pad at start
- padEnd() - Pad at end

Other:
- repeat() - Repeat string
- localeCompare() - Compare strings
- match() - Match regex
- matchAll() - Match all occurrences

Important Notes:
- Strings are immutable
- All methods return new strings
- Template literals support interpolation
- Use template literals for multi-line strings
*/
