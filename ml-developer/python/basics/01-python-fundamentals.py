"""
============================================
PYTHON FUNDAMENTALS - BASICS
============================================

This file covers:
- Python syntax and basics
- Data types
- Variables and operators
- Control flow
- Functions
- Data structures
- File handling
"""

# ============================================
# 1. PYTHON SYNTAX BASICS
# ============================================

# Comments
# Single line comment
"""
Multi-line comment
or docstring
"""

# Print statement
print("Hello, World!")

# Indentation (Python uses indentation instead of braces)
if True:
    print("Indented code")
    print("Same level")

# ============================================
# 2. VARIABLES AND DATA TYPES
# ============================================

# Variables (no declaration needed)
name = "John"
age = 25
height = 5.9
is_student = True

# Type checking
print(type(name))      # <class 'str'>
print(type(age))       # <class 'int'>
print(type(height))    # <class 'float'>
print(type(is_student)) # <class 'bool'>

# Type conversion
age_str = str(age)
age_int = int("25")
height_float = float("5.9")
is_bool = bool(1)  # True

# Multiple assignment
x, y, z = 1, 2, 3
a = b = c = 0

# ============================================
# 3. NUMERIC TYPES
# ============================================

# Integers
integer = 42
negative = -10
large = 1000000
hex_num = 0xFF  # 255
octal_num = 0o10  # 8
binary_num = 0b1010  # 10

# Floats
float_num = 3.14
scientific = 1.5e2  # 150.0

# Complex numbers
complex_num = 3 + 4j
print(complex_num.real)  # 3.0
print(complex_num.imag)  # 4.0

# Arithmetic operations
a, b = 10, 3
print(a + b)  # 13
print(a - b)  # 7
print(a * b)  # 30
print(a / b)  # 3.333...
print(a // b)  # 3 (floor division)
print(a % b)   # 1 (modulo)
print(a ** b)  # 1000 (exponentiation)

# ============================================
# 4. STRINGS
# ============================================

# String creation
single_quote = 'Hello'
double_quote = "World"
triple_quote = """Multi-line
string"""

# String concatenation
full_name = single_quote + " " + double_quote
print(full_name)  # "Hello World"

# String formatting
name = "John"
age = 25

# f-strings (Python 3.6+)
message = f"My name is {name} and I'm {age} years old"

# .format() method
message = "My name is {} and I'm {} years old".format(name, age)
message = "My name is {name} and I'm {age} years old".format(name=name, age=age)

# % formatting (old style)
message = "My name is %s and I'm %d years old" % (name, age)

# String methods
text = "  Hello World  "
print(text.strip())        # "Hello World"
print(text.upper())        # "  HELLO WORLD  "
print(text.lower())        # "  hello world  "
print(text.replace("World", "Python"))  # "  Hello Python  "
print(text.split())        # ['Hello', 'World']
print("Hello" in text)     # True
print(len(text))           # 15

# String indexing and slicing
text = "Python"
print(text[0])      # 'P'
print(text[-1])     # 'n' (last character)
print(text[0:3])    # 'Pyt' (slicing)
print(text[:3])     # 'Pyt' (from start)
print(text[3:])     # 'hon' (to end)
print(text[::-1])   # 'nohtyP' (reverse)

# ============================================
# 5. BOOLEANS
# ============================================

# Boolean values
is_true = True
is_false = False

# Boolean operations
print(True and False)  # False
print(True or False)   # True
print(not True)        # False

# Truthy and Falsy values
print(bool(1))         # True
print(bool(0))         # False
print(bool(""))        # False
print(bool("text"))    # True
print(bool([]))        # False
print(bool([1, 2]))    # True
print(bool(None))      # False

# ============================================
# 6. LISTS
# ============================================

# List creation
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", 3.14, True]
empty = []

# List operations
numbers.append(6)           # [1, 2, 3, 4, 5, 6]
numbers.insert(0, 0)       # [0, 1, 2, 3, 4, 5, 6]
numbers.remove(0)          # [1, 2, 3, 4, 5, 6]
popped = numbers.pop()      # 6, list becomes [1, 2, 3, 4, 5]
numbers.extend([6, 7])     # [1, 2, 3, 4, 5, 6, 7]

# List indexing and slicing
print(numbers[0])          # 1
print(numbers[-1])         # 7
print(numbers[1:4])        # [2, 3, 4]
print(numbers[::-1])       # [7, 6, 5, 4, 3, 2, 1]

# List methods
print(len(numbers))        # 7
print(numbers.count(2))    # 1
print(numbers.index(3))    # 2
numbers.sort()             # Sort in place
numbers.reverse()          # Reverse in place
sorted_list = sorted(numbers)  # Returns new sorted list

# List comprehension
squares = [x**2 for x in range(10)]  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]
evens = [x for x in range(10) if x % 2 == 0]  # [0, 2, 4, 6, 8]

# ============================================
# 7. TUPLES
# ============================================

# Tuple creation
coordinates = (10, 20)
point = 10, 20  # Parentheses optional
single = (42,)  # Comma needed for single element

# Tuple operations
print(coordinates[0])      # 10
print(coordinates[1])      # 20
print(len(coordinates))    # 2

# Tuples are immutable
# coordinates[0] = 5  # Error!

# Tuple unpacking
x, y = coordinates
a, b, c = 1, 2, 3

# ============================================
# 8. DICTIONARIES
# ============================================

# Dictionary creation
person = {
    "name": "John",
    "age": 25,
    "city": "New York"
}

# Accessing values
print(person["name"])      # "John"
print(person.get("age"))   # 25
print(person.get("email", "N/A"))  # "N/A" (default if key doesn't exist)

# Modifying dictionaries
person["email"] = "john@example.com"
person["age"] = 26
person.update({"city": "Boston", "country": "USA"})

# Dictionary methods
print(person.keys())        # dict_keys(['name', 'age', 'city', 'email', 'country'])
print(person.values())      # dict_values(['John', 26, 'Boston', 'john@example.com', 'USA'])
print(person.items())       # dict_items([('name', 'John'), ...])

# Dictionary comprehension
squares_dict = {x: x**2 for x in range(5)}  # {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}

# ============================================
# 9. SETS
# ============================================

# Set creation
numbers = {1, 2, 3, 4, 5}
empty_set = set()  # Not {} (that's a dict)

# Set operations
numbers.add(6)              # {1, 2, 3, 4, 5, 6}
numbers.remove(3)           # {1, 2, 4, 5, 6}
numbers.discard(10)         # No error if not present

# Set operations
set1 = {1, 2, 3}
set2 = {3, 4, 5}
print(set1.union(set2))         # {1, 2, 3, 4, 5}
print(set1.intersection(set2))  # {3}
print(set1.difference(set2))    # {1, 2}
print(set1.symmetric_difference(set2))  # {1, 2, 4, 5}

# Set comprehension
evens = {x for x in range(10) if x % 2 == 0}  # {0, 2, 4, 6, 8}

# ============================================
# 10. CONTROL FLOW
# ============================================

# If-elif-else
age = 20
if age < 18:
    print("Minor")
elif age < 65:
    print("Adult")
else:
    print("Senior")

# Ternary operator
status = "adult" if age >= 18 else "minor"

# For loops
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4

for item in [1, 2, 3]:
    print(item)

for key, value in {"a": 1, "b": 2}.items():
    print(f"{key}: {value}")

# While loops
count = 0
while count < 5:
    print(count)
    count += 1

# Break and continue
for i in range(10):
    if i == 3:
        continue  # Skip iteration
    if i == 7:
        break     # Exit loop
    print(i)

# ============================================
# 11. FUNCTIONS
# ============================================

# Function definition
def greet(name):
    return f"Hello, {name}!"

print(greet("John"))  # "Hello, John!"

# Function with default parameters
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("John"))              # "Hello, John!"
print(greet("John", "Hi"))        # "Hi, John!"

# Function with keyword arguments
def create_user(name, age, email):
    return {"name": name, "age": age, "email": email}

user = create_user(name="John", email="john@example.com", age=25)

# Variable arguments
def sum_all(*args):
    return sum(args)

print(sum_all(1, 2, 3, 4))  # 10

# Keyword arguments
def print_info(**kwargs):
    for key, value in kwargs.items():
        print(f"{key}: {value}")

print_info(name="John", age=25, city="NYC")

# Lambda functions
square = lambda x: x**2
print(square(5))  # 25

# Lambda with map, filter, reduce
numbers = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x**2, numbers))  # [1, 4, 9, 16, 25]
evens = list(filter(lambda x: x % 2 == 0, numbers))  # [2, 4]

from functools import reduce
sum_all = reduce(lambda x, y: x + y, numbers)  # 15

# ============================================
# 12. FILE HANDLING
# ============================================

# Writing to file
with open("example.txt", "w") as file:
    file.write("Hello, World!")

# Reading from file
with open("example.txt", "r") as file:
    content = file.read()
    print(content)

# Reading line by line
with open("example.txt", "r") as file:
    for line in file:
        print(line.strip())

# Appending to file
with open("example.txt", "a") as file:
    file.write("\nNew line")

# ============================================
# 13. EXCEPTION HANDLING
# ============================================

# Try-except
try:
    result = 10 / 0
except ZeroDivisionError:
    print("Cannot divide by zero")

# Multiple exceptions
try:
    value = int("not a number")
except ValueError:
    print("Invalid number")
except Exception as e:
    print(f"Error: {e}")

# Try-except-else-finally
try:
    result = 10 / 2
except ZeroDivisionError:
    print("Division by zero")
else:
    print(f"Result: {result}")
finally:
    print("Always executed")

# Raising exceptions
def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

# ============================================
# 14. MODULES AND PACKAGES
# ============================================

# Importing modules
import math
print(math.pi)  # 3.141592653589793

# Importing specific functions
from math import sqrt, pow
print(sqrt(16))  # 4.0

# Importing with alias
import numpy as np
import pandas as pd

# Creating a module
# Save as mymodule.py
"""
def greet(name):
    return f"Hello, {name}!"
"""

# Using the module
# import mymodule
# print(mymodule.greet("John"))

# ============================================
# SUMMARY
# ============================================

"""
KEY CONCEPTS:
- Python uses indentation for code blocks
- Dynamic typing (no type declarations)
- Multiple data types: int, float, str, bool, list, tuple, dict, set
- List comprehensions for concise list creation
- Dictionary comprehensions for dictionaries
- Lambda functions for simple functions
- Exception handling with try-except
- File handling with context managers (with statement)
- Modules and packages for code organization
"""
