"""
============================================
STRINGS - COMPLETE DEEP DIVE
============================================

This file covers:
- String creation
- All string methods
- String formatting
- String operations
- String slicing
- Regular expressions
- Common patterns
"""

# ============================================
# 1. STRING CREATION
# ============================================

# Single quotes
str1 = 'Hello, World!'

# Double quotes
str2 = "Hello, World!"

# Triple quotes (multi-line)
str3 = """This is a
multi-line
string"""

str4 = '''This is also
a multi-line
string'''

# Raw strings (escape sequences ignored)
path = r"C:\Users\Name\Documents"  # Backslashes not escaped

# f-strings (formatted string literals)
name = "John"
age = 25
f_string = f"My name is {name} and I'm {age} years old"

# ============================================
# 2. STRING METHODS - CASE MANIPULATION
# ============================================

text = "Hello, World!"

# upper() - Convert to uppercase
print(text.upper())  # "HELLO, WORLD!"

# lower() - Convert to lowercase
print(text.lower())  # "hello, world!"

# capitalize() - First character uppercase, rest lowercase
print("hello world".capitalize())  # "Hello world"

# title() - First letter of each word uppercase
print("hello world".title())  # "Hello World"

# swapcase() - Swap case
print("Hello World".swapcase())  # "hELLO wORLD"

# casefold() - Aggressive lowercase (for case-insensitive comparison)
print("Hello".casefold())  # "hello"

# ============================================
# 3. STRING METHODS - SEARCHING
# ============================================

text = "Hello, World!"

# find() - Find substring (returns -1 if not found)
print(text.find("World"))  # 7
print(text.find("Python"))  # -1

# rfind() - Find from right
print("hello hello".rfind("hello"))  # 6

# index() - Find substring (raises ValueError if not found)
print(text.index("World"))  # 7
# print(text.index("Python"))  # ValueError!

# rindex() - Find from right
print("hello hello".rindex("hello"))  # 6

# count() - Count occurrences
print("hello hello".count("hello"))  # 2
print("hello hello".count("l"))  # 4

# startswith() - Check if starts with
print(text.startswith("Hello"))  # True
print(text.startswith("World"))  # False

# endswith() - Check if ends with
print(text.endswith("!"))  # True
print(text.endswith("World"))  # False

# ============================================
# 4. STRING METHODS - MODIFICATION
# ============================================

# replace() - Replace substring
text = "Hello, World!"
new_text = text.replace("World", "Python")
print(new_text)  # "Hello, Python!"

# Replace multiple occurrences
text = "hello hello hello"
new_text = text.replace("hello", "hi", 2)  # Replace first 2
print(new_text)  # "hi hi hello"

# strip() - Remove leading/trailing whitespace
text = "  Hello, World!  "
print(text.strip())  # "Hello, World!"

# lstrip() - Remove leading whitespace
print(text.lstrip())  # "Hello, World!  "

# rstrip() - Remove trailing whitespace
print(text.rstrip())  # "  Hello, World!"

# Remove specific characters
text = "!!!Hello, World!!!"
print(text.strip("!"))  # "Hello, World"

# ============================================
# 5. STRING METHODS - SPLITTING AND JOINING
# ============================================

# split() - Split into list
text = "apple,banana,cherry"
fruits = text.split(",")
print(fruits)  # ['apple', 'banana', 'cherry']

# split() with maxsplit
text = "one two three four"
words = text.split(" ", 2)  # Split into 3 parts max
print(words)  # ['one', 'two', 'three four']

# rsplit() - Split from right
text = "one.two.three.four"
parts = text.rsplit(".", 2)
print(parts)  # ['one.two', 'three', 'four']

# splitlines() - Split by line breaks
text = "Line 1\nLine 2\nLine 3"
lines = text.splitlines()
print(lines)  # ['Line 1', 'Line 2', 'Line 3']

# join() - Join iterable with string
words = ["Hello", "World", "Python"]
joined = " ".join(words)
print(joined)  # "Hello World Python"

joined = "-".join(words)
print(joined)  # "Hello-World-Python"

# ============================================
# 6. STRING METHODS - PADDING AND ALIGNMENT
# ============================================

text = "Hello"

# center() - Center with padding
print(text.center(10))  # "  Hello   "
print(text.center(10, "*"))  # "**Hello***"

# ljust() - Left justify
print(text.ljust(10))  # "Hello     "
print(text.ljust(10, "-"))  # "Hello-----"

# rjust() - Right justify
print(text.rjust(10))  # "     Hello"
print(text.rjust(10, "-"))  # "-----Hello"

# zfill() - Zero fill
print("42".zfill(5))  # "00042"
print("-42".zfill(5))  # "-0042"

# ============================================
# 7. STRING FORMATTING
# ============================================

name = "John"
age = 25

# f-strings (Python 3.6+)
message = f"My name is {name} and I'm {age} years old"
print(message)

# Expressions in f-strings
x, y = 10, 20
result = f"{x} + {y} = {x + y}"
print(result)  # "10 + 20 = 30"

# Format specifiers
pi = 3.14159
print(f"Pi: {pi:.2f}")  # "Pi: 3.14"
print(f"Number: {42:05d}")  # "Number: 00042"

# .format() method
message = "My name is {} and I'm {} years old".format(name, age)
message = "My name is {name} and I'm {age} years old".format(name=name, age=age)
message = "My name is {0} and I'm {1} years old".format(name, age)

# % formatting (old style)
message = "My name is %s and I'm %d years old" % (name, age)

# ============================================
# 8. STRING OPERATIONS
# ============================================

# Concatenation
str1 = "Hello"
str2 = "World"
combined = str1 + " " + str2
print(combined)  # "Hello World"

# Repetition
repeated = "Hello" * 3
print(repeated)  # "HelloHelloHello"

# Length
text = "Hello, World!"
print(len(text))  # 13

# Membership
print("World" in text)  # True
print("Python" in text)  # False
print("Python" not in text)  # True

# ============================================
# 9. STRING SLICING
# ============================================

text = "Hello, World!"

# Basic slicing
print(text[0:5])   # "Hello"
print(text[:5])    # "Hello" (from start)
print(text[7:])    # "World!" (to end)
print(text[:])     # "Hello, World!" (full string)

# Negative indices
print(text[-6:])   # "World!" (last 6 characters)
print(text[:-7])   # "Hello," (all except last 7)

# Step
print(text[::2])   # "Hlo ol!" (every 2nd character)
print(text[::-1])   # "!dlroW ,olleH" (reverse)

# ============================================
# 10. STRING METHODS - VALIDATION
# ============================================

# isalnum() - Alphanumeric
print("Hello123".isalnum())  # True
print("Hello 123".isalnum())  # False

# isalpha() - Alphabetic
print("Hello".isalpha())  # True
print("Hello123".isalpha())  # False

# isdigit() - Digits
print("123".isdigit())  # True
print("12.3".isdigit())  # False

# isnumeric() - Numeric characters
print("123".isnumeric())  # True
print("⅓".isnumeric())  # True (Unicode numeric)

# isdecimal() - Decimal characters
print("123".isdecimal())  # True
print("⅓".isdecimal())  # False

# isspace() - Whitespace
print("   ".isspace())  # True
print("Hello".isspace())  # False

# islower() - Lowercase
print("hello".islower())  # True
print("Hello".islower())  # False

# isupper() - Uppercase
print("HELLO".isupper())  # True
print("Hello".isupper())  # False

# istitle() - Title case
print("Hello World".istitle())  # True
print("hello world".istitle())  # False

# isidentifier() - Valid identifier
print("hello".isidentifier())  # True
print("123hello".isidentifier())  # False

# isprintable() - Printable characters
print("Hello".isprintable())  # True
print("\n".isprintable())  # False

# ============================================
# 11. STRING METHODS - ENCODING
# ============================================

# encode() - Encode to bytes
text = "Hello, World!"
encoded = text.encode("utf-8")
print(encoded)  # b'Hello, World!'

# decode() - Decode from bytes
decoded = encoded.decode("utf-8")
print(decoded)  # "Hello, World!"

# ============================================
# 12. STRING METHODS - TRANSLATION
# ============================================

# translate() - Translate characters
text = "Hello, World!"
translation_table = str.maketrans("HW", "hw")
translated = text.translate(translation_table)
print(translated)  # "hello, world!"

# maketrans() with multiple characters
translation_table = str.maketrans("aeiou", "12345")
text = "hello"
translated = text.translate(translation_table)
print(translated)  # "h2ll4"

# ============================================
# 13. REGULAR EXPRESSIONS WITH STRINGS
# ============================================

import re

text = "Contact: john@example.com or jane@test.org"

# findall() - Find all matches
emails = re.findall(r'\b\w+@\w+\.\w+\b', text)
print(emails)  # ['john@example.com', 'jane@test.org']

# search() - Find first match
match = re.search(r'\d+', "I have 42 apples")
if match:
    print(match.group())  # "42"

# sub() - Replace
text = "Hello, World!"
new_text = re.sub(r'World', 'Python', text)
print(new_text)  # "Hello, Python!"

# split() - Split by pattern
text = "apple,banana;cherry:date"
fruits = re.split(r'[,;:]', text)
print(fruits)  # ['apple', 'banana', 'cherry', 'date']

# ============================================
# 14. COMMON STRING PATTERNS
# ============================================

# Reverse string
text = "Hello"
reversed_text = text[::-1]
print(reversed_text)  # "olleH"

# Check palindrome
def is_palindrome(text):
    text = text.lower().replace(" ", "")
    return text == text[::-1]

print(is_palindrome("racecar"))  # True
print(is_palindrome("hello"))    # False

# Count words
text = "Hello world from Python"
word_count = len(text.split())
print(word_count)  # 4

# Remove punctuation
import string
text = "Hello, World!"
clean = text.translate(str.maketrans("", "", string.punctuation))
print(clean)  # "Hello World"

# Extract numbers
text = "I have 42 apples and 3 oranges"
numbers = [int(x) for x in re.findall(r'\d+', text)]
print(numbers)  # [42, 3]

# ============================================
# 15. ALL STRING METHODS SUMMARY
# ============================================

"""
STRING METHODS:
CASE:
- upper(), lower(), capitalize(), title(), swapcase(), casefold()

SEARCHING:
- find(), rfind(), index(), rindex(), count()
- startswith(), endswith()

MODIFICATION:
- replace(), strip(), lstrip(), rstrip()

SPLITTING/JOINING:
- split(), rsplit(), splitlines(), join()

PADDING:
- center(), ljust(), rjust(), zfill()

VALIDATION:
- isalnum(), isalpha(), isdigit(), isnumeric(), isdecimal()
- isspace(), islower(), isupper(), istitle()
- isidentifier(), isprintable()

ENCODING:
- encode(), decode()

TRANSLATION:
- translate(), maketrans()

BUILT-IN FUNCTIONS:
- len(), str(), ord(), chr()
- in, not in operators
"""

# ============================================
# SUMMARY
# ============================================

"""
KEY POINTS:
- Strings are immutable
- Strings are sequences (support indexing, slicing)
- String methods return new strings
- f-strings are preferred for formatting (Python 3.6+)
- Use raw strings for paths/regex
- Strings support many useful methods
- Regular expressions for complex pattern matching
"""
