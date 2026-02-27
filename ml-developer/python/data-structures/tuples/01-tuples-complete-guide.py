"""
============================================
TUPLES - COMPLETE DEEP DIVE
============================================

This file covers:
- Tuple creation
- Tuple operations
- Tuple methods
- Tuple unpacking
- Named tuples
- Tuple vs List
- Common patterns
"""

# ============================================
# 1. TUPLE CREATION
# ============================================

# Empty tuple
empty_tuple = ()
empty_tuple2 = tuple()

# Tuple with elements
coordinates = (10, 20)
point = 10, 20  # Parentheses optional
single = (42,)  # Comma needed for single element
# single = (42)  # This is just 42, not a tuple!

# Tuple from iterable
from_list = tuple([1, 2, 3])  # (1, 2, 3)
from_string = tuple("hello")  # ('h', 'e', 'l', 'l', 'o')
from_range = tuple(range(5))  # (0, 1, 2, 3, 4)

# Tuple comprehension (generator expression)
squares = tuple(x**2 for x in range(5))  # (0, 1, 4, 9, 16)

# ============================================
# 2. TUPLE OPERATIONS
# ============================================

# Accessing elements
point = (10, 20, 30)
print(point[0])   # 10
print(point[1])   # 20
print(point[-1])  # 30 (last element)

# Slicing
numbers = (0, 1, 2, 3, 4, 5, 6, 7, 8, 9)
print(numbers[2:5])   # (2, 3, 4)
print(numbers[:5])    # (0, 1, 2, 3, 4)
print(numbers[5:])    # (5, 6, 7, 8, 9)
print(numbers[::2])   # (0, 2, 4, 6, 8)
print(numbers[::-1])  # (9, 8, 7, 6, 5, 4, 3, 2, 1, 0)

# Concatenation
tuple1 = (1, 2, 3)
tuple2 = (4, 5, 6)
combined = tuple1 + tuple2
print(combined)  # (1, 2, 3, 4, 5, 6)

# Repetition
repeated = (1, 2) * 3
print(repeated)  # (1, 2, 1, 2, 1, 2)

# Length
point = (10, 20, 30)
print(len(point))  # 3

# Membership
numbers = (1, 2, 3, 4, 5)
print(3 in numbers)   # True
print(10 in numbers)  # False
print(10 not in numbers)  # True

# ============================================
# 3. TUPLE METHODS
# ============================================

# count() - Count occurrences
numbers = (1, 2, 2, 3, 2, 4)
count = numbers.count(2)
print(count)  # 3

# index() - Find index of first occurrence
numbers = (10, 20, 30, 20, 40)
idx = numbers.index(20)
print(idx)  # 1

# index() with start and end
idx = numbers.index(20, 2)  # Start searching from index 2
print(idx)  # 3

idx = numbers.index(20, 1, 3)  # Search between index 1 and 3
print(idx)  # 1

# ============================================
# 4. TUPLE UNPACKING
# ============================================

# Basic unpacking
point = (10, 20)
x, y = point
print(x, y)  # 10 20

# Multiple assignment
a, b, c = 1, 2, 3
print(a, b, c)  # 1 2 3

# Extended unpacking
numbers = (1, 2, 3, 4, 5)
first, *middle, last = numbers
print(first)   # 1
print(middle)  # [2, 3, 4]
print(last)    # 5

# Ignoring values
point = (10, 20, 30)
x, _, z = point  # Ignore middle value
print(x, z)  # 10 30

# Unpacking in loops
points = [(1, 2), (3, 4), (5, 6)]
for x, y in points:
    print(f"x={x}, y={y}")

# Unpacking in function calls
def add(x, y):
    return x + y

point = (10, 20)
result = add(*point)  # Unpack tuple as arguments
print(result)  # 30

# ============================================
# 5. NAMED TUPLES
# ============================================

from collections import namedtuple

# Create named tuple class
Point = namedtuple('Point', ['x', 'y'])
Color = namedtuple('Color', 'red green blue')  # Can use string

# Create instances
point1 = Point(10, 20)
point2 = Point(x=30, y=40)

# Access by name
print(point1.x)  # 10
print(point1.y)  # 20

# Access by index (still works)
print(point1[0])  # 10
print(point1[1])  # 20

# Unpacking works
x, y = point1
print(x, y)  # 10 20

# Named tuple methods
print(point1._fields)  # ('x', 'y')
print(point1._asdict())  # {'x': 10, 'y': 20}

# Create from iterable
point3 = Point._make([50, 60])
print(point3)  # Point(x=50, y=60)

# Replace (creates new tuple)
point4 = point1._replace(x=100)
print(point4)  # Point(x=100, y=20)
print(point1)  # Point(x=10, y=20) (original unchanged)

# ============================================
# 6. TUPLE VS LIST
# ============================================

"""
TUPLES:
- Immutable (cannot be changed)
- Faster than lists
- Use less memory
- Can be used as dictionary keys
- Can be used in sets
- Use for fixed data, coordinates, return values

LISTS:
- Mutable (can be changed)
- Slower than tuples
- Use more memory
- Cannot be used as dictionary keys
- Cannot be used in sets (unless elements are hashable)
- Use for dynamic data, collections that change
"""

# Tuple as dictionary key
locations = {
    (0, 0): "Origin",
    (1, 1): "Point A",
    (2, 2): "Point B"
}
print(locations[(1, 1)])  # "Point A"

# List cannot be dictionary key
# locations = {[0, 0]: "Origin"}  # TypeError!

# ============================================
# 7. COMMON PATTERNS
# ============================================

# Returning multiple values from function
def get_name_age():
    return "John", 25

name, age = get_name_age()
print(name, age)  # John 25

# Swapping variables
a, b = 10, 20
a, b = b, a  # Swap
print(a, b)  # 20 10

# Zipping and unzipping
names = ("Alice", "Bob", "Charlie")
ages = (25, 30, 35)
zipped = zip(names, ages)
print(list(zipped))  # [('Alice', 25), ('Bob', 30), ('Charlie', 35)]

# Unzip
pairs = [('Alice', 25), ('Bob', 30), ('Charlie', 35)]
names, ages = zip(*pairs)
print(names)  # ('Alice', 'Bob', 'Charlie')
print(ages)   # (25, 30, 35)

# Enumerate with tuple unpacking
items = ["apple", "banana", "cherry"]
for index, item in enumerate(items):
    print(f"{index}: {item}")

# ============================================
# 8. NESTED TUPLES
# ============================================

# Nested tuple
matrix = ((1, 2, 3), (4, 5, 6), (7, 8, 9))
print(matrix[0])      # (1, 2, 3)
print(matrix[0][1])   # 2

# Tuple of tuples
points = ((0, 0), (1, 1), (2, 2))
for x, y in points:
    print(f"Point: ({x}, {y})")

# ============================================
# 9. TUPLE COMPARISON
# ============================================

# Element-wise comparison
tuple1 = (1, 2, 3)
tuple2 = (1, 2, 4)
print(tuple1 < tuple2)   # True (3 < 4)
print(tuple1 == tuple2)  # False

tuple3 = (1, 2)
tuple4 = (1, 2, 0)
print(tuple3 < tuple4)   # True (shorter tuple is less)

# ============================================
# 10. TUPLE CONVERSION
# ============================================

# Convert list to tuple
numbers_list = [1, 2, 3, 4, 5]
numbers_tuple = tuple(numbers_list)
print(numbers_tuple)  # (1, 2, 3, 4, 5)

# Convert tuple to list
numbers_tuple = (1, 2, 3, 4, 5)
numbers_list = list(numbers_tuple)
print(numbers_list)  # [1, 2, 3, 4, 5]

# Convert string to tuple
text = "hello"
char_tuple = tuple(text)
print(char_tuple)  # ('h', 'e', 'l', 'l', 'o')

# ============================================
# 11. TUPLE ITERATION
# ============================================

# Basic iteration
numbers = (1, 2, 3, 4, 5)
for num in numbers:
    print(num)

# Iteration with index
for index, num in enumerate(numbers):
    print(f"Index {index}: {num}")

# Iteration in reverse
for num in reversed(numbers):
    print(num)

# ============================================
# 12. ALL TUPLE METHODS SUMMARY
# ============================================

"""
TUPLE METHODS:
- count(x)                    - Count occurrences of x
- index(x[, start[, end]])    - Find index of first occurrence

BUILT-IN FUNCTIONS:
- len(tuple)                  - Length
- min(tuple)                  - Minimum value
- max(tuple)                  - Maximum value
- sum(tuple)                  - Sum (if numeric)
- sorted(tuple)               - Return sorted list
- any(tuple)                  - True if any element is truthy
- all(tuple)                  - True if all elements are truthy
- tuple(iterable)             - Convert to tuple
"""

# ============================================
# SUMMARY
# ============================================

"""
KEY POINTS:
- Tuples are immutable (cannot be changed)
- Tuples are ordered
- Tuples allow duplicates
- Tuples can contain any type
- Tuples are faster than lists
- Tuples use less memory
- Tuples can be dictionary keys
- Use tuples for fixed data
- Use tuples for multiple return values
- Use named tuples for structured data
"""
