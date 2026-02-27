"""
============================================
DICTIONARIES - COMPLETE DEEP DIVE
============================================

This file covers:
- Dictionary creation
- All dictionary methods
- Dictionary operations
- Dictionary comprehensions
- Dictionary views
- Nested dictionaries
- Common patterns
- Performance considerations
"""

# ============================================
# 1. DICTIONARY CREATION
# ============================================

# Empty dictionary
empty_dict = {}
empty_dict2 = dict()

# Dictionary with key-value pairs
person = {
    "name": "John",
    "age": 25,
    "city": "New York"
}

# Dictionary from keyword arguments
person2 = dict(name="Jane", age=30, city="Boston")

# Dictionary from list of tuples
person3 = dict([("name", "Bob"), ("age", 35), ("city", "Chicago")])

# Dictionary from two lists
keys = ["name", "age", "city"]
values = ["Alice", 28, "Seattle"]
person4 = dict(zip(keys, values))

# Dictionary comprehension
squares = {x: x**2 for x in range(5)}  # {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}

# ============================================
# 2. ACCESSING VALUES
# ============================================

person = {"name": "John", "age": 25, "city": "New York"}

# Using square brackets (raises KeyError if key doesn't exist)
name = person["name"]  # "John"
# age = person["email"]  # KeyError!

# Using get() method (returns None or default if key doesn't exist)
name = person.get("name")  # "John"
email = person.get("email")  # None
email = person.get("email", "N/A")  # "N/A" (default value)

# Using setdefault() (returns value if exists, sets default if not)
city = person.setdefault("city", "Unknown")  # "New York" (already exists)
country = person.setdefault("country", "USA")  # "USA" (set and returned)
print(person)  # {'name': 'John', 'age': 25, 'city': 'New York', 'country': 'USA'}

# ============================================
# 3. MODIFYING DICTIONARIES
# ============================================

person = {"name": "John", "age": 25}

# Adding/updating single key
person["city"] = "New York"  # Add new key
person["age"] = 26  # Update existing key

# update() - Add/update multiple keys
person.update({"city": "Boston", "country": "USA"})
person.update(city="Seattle", zipcode="98101")  # Keyword arguments

# Merging dictionaries (Python 3.9+)
dict1 = {"a": 1, "b": 2}
dict2 = {"c": 3, "d": 4}
merged = dict1 | dict2  # {'a': 1, 'b': 2, 'c': 3, 'd': 4}

# In-place merge (Python 3.9+)
dict1 |= dict2  # dict1 now contains merged result

# ============================================
# 4. REMOVING ELEMENTS
# ============================================

person = {"name": "John", "age": 25, "city": "New York"}

# del statement
del person["age"]
# del person["email"]  # KeyError if key doesn't exist

# pop() - Remove and return value
age = person.pop("age", None)  # Returns None if key doesn't exist
# age = person.pop("age")  # KeyError if key doesn't exist

# popitem() - Remove and return last (key, value) pair (Python 3.7+)
key, value = person.popitem()  # Removes and returns last item

# clear() - Remove all items
person.clear()  # {}

# ============================================
# 5. DICTIONARY METHODS - KEYS, VALUES, ITEMS
# ============================================

person = {"name": "John", "age": 25, "city": "New York"}

# keys() - Return view of all keys
keys = person.keys()  # dict_keys(['name', 'age', 'city'])
print(list(keys))  # ['name', 'age', 'city']

# values() - Return view of all values
values = person.values()  # dict_values(['John', 25, 'New York'])
print(list(values))  # ['John', 25, 'New York']

# items() - Return view of all (key, value) pairs
items = person.items()  # dict_items([('name', 'John'), ('age', 25), ('city', 'New York')])
print(list(items))  # [('name', 'John'), ('age', 25), ('city', 'New York')]

# Views are dynamic (reflect changes)
keys = person.keys()
person["email"] = "john@example.com"
print(list(keys))  # ['name', 'age', 'city', 'email'] (updated!)

# ============================================
# 6. DICTIONARY ITERATION
# ============================================

person = {"name": "John", "age": 25, "city": "New York"}

# Iterate over keys (default)
for key in person:
    print(f"{key}: {person[key]}")

# Iterate over keys explicitly
for key in person.keys():
    print(key)

# Iterate over values
for value in person.values():
    print(value)

# Iterate over key-value pairs
for key, value in person.items():
    print(f"{key}: {value}")

# ============================================
# 7. DICTIONARY COMPREHENSIONS
# ============================================

# Basic comprehension
squares = {x: x**2 for x in range(5)}
print(squares)  # {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}

# Comprehension with condition
evens = {x: x**2 for x in range(10) if x % 2 == 0}
print(evens)  # {0: 0, 2: 4, 4: 16, 6: 36, 8: 64}

# Comprehension from another dictionary
original = {"a": 1, "b": 2, "c": 3}
doubled = {k: v*2 for k, v in original.items()}
print(doubled)  # {'a': 2, 'b': 4, 'c': 6}

# Comprehension with transformation
names = ["John", "Jane", "Bob"]
name_lengths = {name: len(name) for name in names}
print(name_lengths)  # {'John': 4, 'Jane': 4, 'Bob': 3}

# Nested comprehension
matrix = {(i, j): i*j for i in range(3) for j in range(3)}
print(matrix)  # {(0, 0): 0, (0, 1): 0, (0, 2): 0, (1, 0): 0, ...}

# ============================================
# 8. NESTED DICTIONARIES
# ============================================

# Creating nested dictionary
students = {
    "student1": {"name": "John", "age": 20, "grades": [85, 90, 88]},
    "student2": {"name": "Jane", "age": 21, "grades": [92, 88, 95]},
    "student3": {"name": "Bob", "age": 19, "grades": [78, 82, 80]}
}

# Accessing nested values
print(students["student1"]["name"])  # "John"
print(students["student1"]["grades"][0])  # 85

# Modifying nested values
students["student1"]["age"] = 21
students["student1"]["grades"].append(90)

# Safe access with get()
age = students.get("student1", {}).get("age", 0)

# ============================================
# 9. DICTIONARY OPERATIONS
# ============================================

# Length
person = {"name": "John", "age": 25}
print(len(person))  # 2

# Membership testing
print("name" in person)  # True
print("email" in person)  # False
print("email" not in person)  # True

# Comparison (Python 3.7+ maintains insertion order)
dict1 = {"a": 1, "b": 2}
dict2 = {"b": 2, "a": 1}
print(dict1 == dict2)  # True (order doesn't matter for equality)

# ============================================
# 10. DICTIONARY FROM KEYS
# ============================================

# fromkeys() - Create dictionary from keys with default value
keys = ["name", "age", "city"]
person = dict.fromkeys(keys)
print(person)  # {'name': None, 'age': None, 'city': None}

person = dict.fromkeys(keys, "N/A")
print(person)  # {'name': 'N/A', 'age': 'N/A', 'city': 'N/A'}

# ============================================
# 11. COMMON PATTERNS
# ============================================

# Invert dictionary (swap keys and values)
original = {"a": 1, "b": 2, "c": 3}
inverted = {v: k for k, v in original.items()}
print(inverted)  # {1: 'a', 2: 'b', 3: 'c'}

# Group items by value
data = [("apple", "fruit"), ("banana", "fruit"), ("carrot", "vegetable")]
from collections import defaultdict
grouped = defaultdict(list)
for item, category in data:
    grouped[category].append(item)
print(dict(grouped))  # {'fruit': ['apple', 'banana'], 'vegetable': ['carrot']}

# Count occurrences
words = ["apple", "banana", "apple", "cherry", "banana", "apple"]
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1
print(counts)  # {'apple': 3, 'banana': 2, 'cherry': 1}

# Merge multiple dictionaries
dict1 = {"a": 1, "b": 2}
dict2 = {"c": 3, "d": 4}
dict3 = {"e": 5, "f": 6}

# Method 1: Using update()
merged = {}
merged.update(dict1)
merged.update(dict2)
merged.update(dict3)

# Method 2: Using unpacking (Python 3.5+)
merged = {**dict1, **dict2, **dict3}

# Method 3: Using | operator (Python 3.9+)
merged = dict1 | dict2 | dict3

# Filter dictionary
numbers = {"a": 1, "b": 2, "c": 3, "d": 4, "e": 5}
evens = {k: v for k, v in numbers.items() if v % 2 == 0}
print(evens)  # {'b': 2, 'd': 4}

# Sort dictionary by value
scores = {"Alice": 85, "Bob": 92, "Charlie": 78, "Diana": 95}
sorted_scores = dict(sorted(scores.items(), key=lambda x: x[1], reverse=True))
print(sorted_scores)  # {'Diana': 95, 'Bob': 92, 'Alice': 85, 'Charlie': 78}

# Sort dictionary by key
sorted_by_key = dict(sorted(scores.items()))
print(sorted_by_key)  # {'Alice': 85, 'Bob': 92, 'Charlie': 78, 'Diana': 95}

# ============================================
# 12. DICTIONARY COPYING
# ============================================

# Shallow copy
original = {"a": 1, "b": [1, 2, 3]}
copy1 = original.copy()
copy2 = dict(original)
copy3 = {**original}

copy1["b"].append(4)
print(original)  # {'a': 1, 'b': [1, 2, 3, 4]} (nested list changed!)

# Deep copy
import copy
deep_copy = copy.deepcopy(original)
deep_copy["b"].append(5)
print(original)  # {'a': 1, 'b': [1, 2, 3, 4]} (original unchanged)

# ============================================
# 13. PERFORMANCE CONSIDERATIONS
# ============================================

# Time complexity
"""
Operation          Average Case    Worst Case
------------------------------------------------
Access             O(1)            O(n) - hash collision
Search             O(1)            O(n)
Insert             O(1)            O(n)
Delete             O(1)            O(n)
"""

# Dictionary is faster than list for lookups
# Use dictionary when you need key-value pairs
# Use dictionary for counting/frequency
# Use dictionary for caching/memoization

# ============================================
# 14. ALL DICTIONARY METHODS SUMMARY
# ============================================

"""
DICTIONARY METHODS:
- clear()                    - Remove all items
- copy()                     - Return shallow copy
- fromkeys(keys[, value])    - Create dict from keys
- get(key[, default])        - Get value, return default if missing
- items()                    - Return view of (key, value) pairs
- keys()                     - Return view of keys
- pop(key[, default])        - Remove and return value
- popitem()                  - Remove and return (key, value) pair
- setdefault(key[, default]) - Get value, set default if missing
- update([other])            - Update with key-value pairs
- values()                   - Return view of values

BUILT-IN FUNCTIONS:
- len(dict)                  - Number of items
- del dict[key]              - Delete key
- key in dict                - Membership test
- dict[key]                  - Access value
- dict[key] = value          - Set value
"""

# ============================================
# SUMMARY
# ============================================

"""
KEY POINTS:
- Dictionaries are mutable
- Dictionaries are unordered (Python < 3.7) / ordered (Python 3.7+)
- Keys must be immutable (strings, numbers, tuples)
- Values can be any type
- Dictionary comprehensions are efficient
- Use get() for safe access
- Use items() for iteration
- O(1) average case for operations
- Use for key-value mappings, counting, caching
"""
