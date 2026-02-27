"""
============================================
LISTS - COMPLETE DEEP DIVE
============================================

This file covers:
- List creation and basics
- All list methods
- List operations
- List comprehensions
- List slicing
- List manipulation
- Performance considerations
- Common patterns
"""

# ============================================
# 1. LIST CREATION
# ============================================

# Empty list
empty_list = []
empty_list2 = list()

# List with elements
numbers = [1, 2, 3, 4, 5]
fruits = ["apple", "banana", "cherry"]
mixed = [1, "hello", 3.14, True, [1, 2, 3]]

# List from iterable
from_range = list(range(5))  # [0, 1, 2, 3, 4]
from_string = list("hello")  # ['h', 'e', 'l', 'l', 'o']
from_tuple = list((1, 2, 3))  # [1, 2, 3]

# List comprehension
squares = [x**2 for x in range(10)]  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]

# ============================================
# 2. LIST METHODS - ADDING ELEMENTS
# ============================================

# append() - Add single element to end
numbers = [1, 2, 3]
numbers.append(4)
print(numbers)  # [1, 2, 3, 4]

# extend() - Add multiple elements
numbers.extend([5, 6, 7])
print(numbers)  # [1, 2, 3, 4, 5, 6, 7]

# insert() - Insert at specific index
numbers.insert(0, 0)  # Insert 0 at index 0
print(numbers)  # [0, 1, 2, 3, 4, 5, 6, 7]

numbers.insert(2, 1.5)  # Insert 1.5 at index 2
print(numbers)  # [0, 1, 1.5, 2, 3, 4, 5, 6, 7]

# += operator (similar to extend)
numbers += [8, 9]
print(numbers)  # [0, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9]

# ============================================
# 3. LIST METHODS - REMOVING ELEMENTS
# ============================================

# remove() - Remove first occurrence of value
numbers = [1, 2, 3, 2, 4]
numbers.remove(2)  # Removes first 2
print(numbers)  # [1, 3, 2, 4]

# pop() - Remove and return element at index
numbers = [1, 2, 3, 4, 5]
popped = numbers.pop()  # Removes last element
print(popped)  # 5
print(numbers)  # [1, 2, 3, 4]

popped = numbers.pop(0)  # Removes element at index 0
print(popped)  # 1
print(numbers)  # [2, 3, 4]

# pop() with negative index
numbers = [1, 2, 3, 4, 5]
popped = numbers.pop(-2)  # Removes second to last
print(popped)  # 4
print(numbers)  # [1, 2, 3, 5]

# clear() - Remove all elements
numbers = [1, 2, 3]
numbers.clear()
print(numbers)  # []

# del statement
numbers = [1, 2, 3, 4, 5]
del numbers[0]  # Delete element at index 0
print(numbers)  # [2, 3, 4, 5]

del numbers[1:3]  # Delete slice
print(numbers)  # [2, 5]

del numbers[:]  # Delete all elements (same as clear())
print(numbers)  # []

# ============================================
# 4. LIST METHODS - SEARCHING AND COUNTING
# ============================================

# index() - Find index of first occurrence
numbers = [10, 20, 30, 20, 40]
idx = numbers.index(20)
print(idx)  # 1

# index() with start and end
idx = numbers.index(20, 2)  # Start searching from index 2
print(idx)  # 3

idx = numbers.index(20, 1, 3)  # Search between index 1 and 3
print(idx)  # 1

# count() - Count occurrences
numbers = [1, 2, 2, 3, 2, 4]
count = numbers.count(2)
print(count)  # 3

# in operator - Check membership
numbers = [1, 2, 3, 4, 5]
print(3 in numbers)  # True
print(10 in numbers)  # False

# not in operator
print(10 not in numbers)  # True

# ============================================
# 5. LIST METHODS - SORTING AND REVERSING
# ============================================

# sort() - Sort in place
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
numbers.sort()
print(numbers)  # [1, 1, 2, 3, 4, 5, 6, 9]

# sort() reverse
numbers.sort(reverse=True)
print(numbers)  # [9, 6, 5, 4, 3, 2, 1, 1]

# sort() with key function
words = ["apple", "banana", "cherry", "date"]
words.sort(key=len)  # Sort by length
print(words)  # ['date', 'apple', 'banana', 'cherry']

# sorted() - Return new sorted list
numbers = [3, 1, 4, 1, 5]
sorted_nums = sorted(numbers)
print(sorted_nums)  # [1, 1, 3, 4, 5]
print(numbers)  # [3, 1, 4, 1, 5] (original unchanged)

# reverse() - Reverse in place
numbers = [1, 2, 3, 4, 5]
numbers.reverse()
print(numbers)  # [5, 4, 3, 2, 1]

# reversed() - Return reversed iterator
numbers = [1, 2, 3, 4, 5]
reversed_nums = list(reversed(numbers))
print(reversed_nums)  # [5, 4, 3, 2, 1]
print(numbers)  # [1, 2, 3, 4, 5] (original unchanged)

# Slicing for reverse
numbers = [1, 2, 3, 4, 5]
reversed_slice = numbers[::-1]
print(reversed_slice)  # [5, 4, 3, 2, 1]

# ============================================
# 6. LIST SLICING
# ============================================

numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

# Basic slicing [start:end]
print(numbers[2:5])  # [2, 3, 4] (index 2 to 4, end not included)

# Slice from start
print(numbers[:5])  # [0, 1, 2, 3, 4]

# Slice to end
print(numbers[5:])  # [5, 6, 7, 8, 9]

# Full slice (copy)
print(numbers[:])  # [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

# Negative indices
print(numbers[-3:])  # [7, 8, 9] (last 3 elements)
print(numbers[:-3])  # [0, 1, 2, 3, 4, 5, 6] (all except last 3)

# Step in slicing
print(numbers[::2])  # [0, 2, 4, 6, 8] (every 2nd element)
print(numbers[1::2])  # [1, 3, 5, 7, 9] (every 2nd starting from 1)
print(numbers[::-1])  # [9, 8, 7, 6, 5, 4, 3, 2, 1, 0] (reverse)

# Slice assignment
numbers = [0, 1, 2, 3, 4, 5]
numbers[1:4] = [10, 20, 30]
print(numbers)  # [0, 10, 20, 30, 4, 5]

# Slice deletion
numbers = [0, 1, 2, 3, 4, 5]
del numbers[1:4]
print(numbers)  # [0, 4, 5]

# ============================================
# 7. LIST COMPREHENSIONS
# ============================================

# Basic comprehension
squares = [x**2 for x in range(10)]
print(squares)  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]

# Comprehension with condition
evens = [x for x in range(20) if x % 2 == 0]
print(evens)  # [0, 2, 4, 6, 8, 10, 12, 14, 16, 18]

# Comprehension with if-else
result = ["Even" if x % 2 == 0 else "Odd" for x in range(10)]
print(result)  # ['Even', 'Odd', 'Even', 'Odd', ...]

# Nested comprehension
matrix = [[i*j for j in range(1, 4)] for i in range(1, 4)]
print(matrix)  # [[1, 2, 3], [2, 4, 6], [3, 6, 9]]

# Flatten nested list
nested = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flattened = [num for row in nested for num in row]
print(flattened)  # [1, 2, 3, 4, 5, 6, 7, 8, 9]

# Multiple conditions
numbers = [x for x in range(20) if x % 2 == 0 if x % 3 == 0]
print(numbers)  # [0, 6, 12, 18]

# ============================================
# 8. LIST OPERATIONS
# ============================================

# Concatenation
list1 = [1, 2, 3]
list2 = [4, 5, 6]
combined = list1 + list2
print(combined)  # [1, 2, 3, 4, 5, 6]

# Repetition
repeated = [1, 2] * 3
print(repeated)  # [1, 2, 1, 2, 1, 2]

# Length
numbers = [1, 2, 3, 4, 5]
print(len(numbers))  # 5

# Min and Max
numbers = [3, 1, 4, 1, 5, 9, 2, 6]
print(min(numbers))  # 1
print(max(numbers))  # 9

# Sum
print(sum(numbers))  # 31

# Any and All
numbers = [1, 2, 3, 0, 5]
print(any(numbers))  # True (at least one truthy)
print(all(numbers))  # False (0 is falsy)

# ============================================
# 9. LIST COPYING
# ============================================

# Shallow copy (reference)
original = [1, 2, 3]
reference = original
reference.append(4)
print(original)  # [1, 2, 3, 4] (original changed!)

# Shallow copy (methods)
original = [1, 2, 3]
copy1 = original.copy()
copy2 = list(original)
copy3 = original[:]
copy1.append(4)
print(original)  # [1, 2, 3] (original unchanged)

# Deep copy for nested lists
import copy
nested = [[1, 2, 3], [4, 5, 6]]
shallow = copy.copy(nested)
deep = copy.deepcopy(nested)

shallow[0].append(7)
print(nested)  # [[1, 2, 3, 7], [4, 5, 6]] (original changed!)
print(deep)    # [[1, 2, 3], [4, 5, 6]] (deep copy unchanged)

deep[0].append(8)
print(nested)  # [[1, 2, 3, 7], [4, 5, 6]] (original unchanged)

# ============================================
# 10. LIST ITERATION
# ============================================

# Basic iteration
numbers = [1, 2, 3, 4, 5]
for num in numbers:
    print(num)

# Iteration with index
for index, num in enumerate(numbers):
    print(f"Index {index}: {num}")

# Iteration with start index
for index, num in enumerate(numbers, start=1):
    print(f"Position {index}: {num}")

# Iteration in reverse
for num in reversed(numbers):
    print(num)

# Iteration with zip
names = ["Alice", "Bob", "Charlie"]
ages = [25, 30, 35]
for name, age in zip(names, ages):
    print(f"{name} is {age} years old")

# ============================================
# 11. LIST FILTERING AND MAPPING
# ============================================

# filter() function
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
evens = list(filter(lambda x: x % 2 == 0, numbers))
print(evens)  # [2, 4, 6, 8, 10]

# map() function
numbers = [1, 2, 3, 4, 5]
squares = list(map(lambda x: x**2, numbers))
print(squares)  # [1, 4, 9, 16, 25]

# List comprehension (preferred over filter/map)
evens = [x for x in numbers if x % 2 == 0]
squares = [x**2 for x in numbers]

# ============================================
# 12. COMMON LIST PATTERNS
# ============================================

# Remove duplicates (preserve order)
numbers = [1, 2, 2, 3, 3, 3, 4, 5]
unique = []
for num in numbers:
    if num not in unique:
        unique.append(num)
print(unique)  # [1, 2, 3, 4, 5]

# Or using dict.fromkeys (Python 3.7+)
unique = list(dict.fromkeys(numbers))
print(unique)  # [1, 2, 3, 4, 5]

# Chunk list into smaller lists
def chunk_list(lst, chunk_size):
    return [lst[i:i+chunk_size] for i in range(0, len(lst), chunk_size)]

numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9]
chunks = chunk_list(numbers, 3)
print(chunks)  # [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

# Flatten list of lists
nested = [[1, 2, 3], [4, 5], [6, 7, 8, 9]]
flattened = [item for sublist in nested for item in sublist]
print(flattened)  # [1, 2, 3, 4, 5, 6, 7, 8, 9]

# Group elements
from collections import defaultdict
data = [("apple", "fruit"), ("banana", "fruit"), ("carrot", "vegetable")]
grouped = defaultdict(list)
for item, category in data:
    grouped[category].append(item)
print(dict(grouped))  # {'fruit': ['apple', 'banana'], 'vegetable': ['carrot']}

# ============================================
# 13. PERFORMANCE CONSIDERATIONS
# ============================================

# Time complexity
"""
Operation          Average Case    Worst Case
------------------------------------------------
Access             O(1)            O(1)
Search             O(n)            O(n)
Insert (end)       O(1)            O(1)
Insert (beginning) O(n)            O(n)
Delete (end)       O(1)            O(1)
Delete (beginning) O(n)            O(n)
Delete (middle)    O(n)            O(n)
"""

# Use append() instead of insert(0) for adding to beginning
# Use collections.deque for frequent insertions/deletions at both ends

# ============================================
# 14. ALL LIST METHODS SUMMARY
# ============================================

"""
LIST METHODS:
- append(x)          - Add x to end
- extend(iterable)   - Add all items from iterable
- insert(i, x)       - Insert x at index i
- remove(x)          - Remove first occurrence of x
- pop([i])           - Remove and return item at index i (default last)
- clear()            - Remove all items
- index(x[, start[, end]]) - Return index of first occurrence
- count(x)            - Return number of occurrences
- sort(key=None, reverse=False) - Sort in place
- reverse()          - Reverse in place
- copy()             - Return shallow copy

BUILT-IN FUNCTIONS:
- len(list)          - Length
- min(list)          - Minimum value
- max(list)          - Maximum value
- sum(list)          - Sum of elements
- sorted(list)       - Return new sorted list
- reversed(list)     - Return reversed iterator
- any(list)          - True if any element is truthy
- all(list)          - True if all elements are truthy
- enumerate(list)    - Return (index, value) pairs
- zip(*lists)        - Combine multiple lists
"""

# ============================================
# SUMMARY
# ============================================

"""
KEY POINTS:
- Lists are mutable (can be changed)
- Lists are ordered (maintain insertion order)
- Lists allow duplicates
- Lists can contain any type of elements
- Lists support indexing and slicing
- List comprehensions are efficient and readable
- Use copy() or [:] for shallow copy
- Use deepcopy() for nested lists
- append() is O(1), insert() is O(n)
- Prefer list comprehensions over map/filter
"""
