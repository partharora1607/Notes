"""
============================================
PYTHON INTERMEDIATE TOPICS
============================================

This file covers:
- Decorators
- Generators
- Context managers
- List comprehensions (advanced)
- Dictionary comprehensions
- Set comprehensions
- Iterators
- Closures
- Lambda functions (advanced)
"""

# ============================================
# 1. DECORATORS
# ============================================

# Basic decorator
def my_decorator(func):
    def wrapper():
        print("Something before function")
        func()
        print("Something after function")
    return wrapper

@my_decorator
def say_hello():
    print("Hello!")

say_hello()
# Output:
# Something before function
# Hello!
# Something after function

# Decorator with arguments
def repeat(times):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(times=3)
def greet(name):
    print(f"Hello, {name}!")

greet("John")
# Output: Prints "Hello, John!" 3 times

# Built-in decorators
class MyClass:
    @staticmethod
    def static_method():
        return "Static method"
    
    @classmethod
    def class_method(cls):
        return f"Class method of {cls.__name__}"
    
    @property
    def my_property(self):
        return "Property value"

# Function decorator with functools.wraps
from functools import wraps

def timing_decorator(func):
    @wraps(func)  # Preserves function metadata
    def wrapper(*args, **kwargs):
        import time
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} took {end - start:.4f} seconds")
        return result
    return wrapper

@timing_decorator
def slow_function():
    import time
    time.sleep(1)
    return "Done"

# ============================================
# 2. GENERATORS
# ============================================

# Generator function
def countdown(n):
    while n > 0:
        yield n
        n -= 1

for num in countdown(5):
    print(num)  # 5, 4, 3, 2, 1

# Generator expression
squares = (x**2 for x in range(10))
print(list(squares))  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]

# Generator for Fibonacci
def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

fib = fibonacci()
print([next(fib) for _ in range(10)])  # [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]

# Generator with send()
def number_generator():
    while True:
        value = yield
        print(f"Received: {value}")

gen = number_generator()
next(gen)  # Start generator
gen.send(10)  # "Received: 10"
gen.send(20)  # "Received: 20"

# ============================================
# 3. CONTEXT MANAGERS
# ============================================

# Using with statement
with open("file.txt", "w") as f:
    f.write("Hello, World!")
# File automatically closed

# Custom context manager (class-based)
class FileManager:
    def __init__(self, filename, mode):
        self.filename = filename
        self.mode = mode
        self.file = None
    
    def __enter__(self):
        self.file = open(self.filename, self.mode)
        return self.file
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        if self.file:
            self.file.close()
        return False  # Don't suppress exceptions

with FileManager("test.txt", "w") as f:
    f.write("Test content")

# Context manager using contextlib
from contextlib import contextmanager

@contextmanager
def file_manager(filename, mode):
    file = open(filename, mode)
    try:
        yield file
    finally:
        file.close()

with file_manager("test.txt", "w") as f:
    f.write("Test content")

# Timer context manager
import time
from contextlib import contextmanager

@contextmanager
def timer():
    start = time.time()
    try:
        yield
    finally:
        end = time.time()
        print(f"Elapsed time: {end - start:.4f} seconds")

with timer():
    time.sleep(1)

# ============================================
# 4. ADVANCED LIST COMPREHENSIONS
# ============================================

# Nested list comprehensions
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flattened = [num for row in matrix for num in row]
print(flattened)  # [1, 2, 3, 4, 5, 6, 7, 8, 9]

# List comprehension with condition
evens = [x for x in range(20) if x % 2 == 0]
print(evens)  # [0, 2, 4, 6, 8, 10, 12, 14, 16, 18]

# List comprehension with if-else
result = ["Even" if x % 2 == 0 else "Odd" for x in range(10)]
print(result)  # ['Even', 'Odd', 'Even', 'Odd', ...]

# Nested comprehensions
matrix = [[i*j for j in range(1, 4)] for i in range(1, 4)]
print(matrix)  # [[1, 2, 3], [2, 4, 6], [3, 6, 9]]

# ============================================
# 5. DICTIONARY COMPREHENSIONS
# ============================================

# Basic dictionary comprehension
squares = {x: x**2 for x in range(10)}
print(squares)  # {0: 0, 1: 1, 2: 4, 3: 9, ...}

# Dictionary comprehension with condition
even_squares = {x: x**2 for x in range(10) if x % 2 == 0}
print(even_squares)  # {0: 0, 2: 4, 4: 16, 6: 36, 8: 64}

# Dictionary comprehension from two lists
keys = ['a', 'b', 'c']
values = [1, 2, 3]
mapping = {k: v for k, v in zip(keys, values)}
print(mapping)  # {'a': 1, 'b': 2, 'c': 3}

# Dictionary comprehension with transformation
names = ['John', 'Jane', 'Bob']
name_lengths = {name: len(name) for name in names}
print(name_lengths)  # {'John': 4, 'Jane': 4, 'Bob': 3}

# ============================================
# 6. SET COMPREHENSIONS
# ============================================

# Basic set comprehension
unique_squares = {x**2 for x in range(-5, 6)}
print(unique_squares)  # {0, 1, 4, 9, 16, 25}

# Set comprehension with condition
evens = {x for x in range(20) if x % 2 == 0}
print(evens)  # {0, 2, 4, 6, 8, 10, 12, 14, 16, 18}

# ============================================
# 7. ITERATORS
# ============================================

# Creating custom iterator
class CountDown:
    def __init__(self, start):
        self.current = start
        self.start = start
    
    def __iter__(self):
        return self
    
    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        self.current -= 1
        return self.current + 1

counter = CountDown(5)
for num in counter:
    print(num)  # 5, 4, 3, 2, 1

# Iterator protocol
numbers = [1, 2, 3, 4, 5]
iterator = iter(numbers)
print(next(iterator))  # 1
print(next(iterator))  # 2

# ============================================
# 8. CLOSURES
# ============================================

# Closure example
def outer_function(x):
    # Outer function variable
    outer_var = x
    
    def inner_function(y):
        # Inner function can access outer function's variables
        return outer_var + y
    
    return inner_function

add_five = outer_function(5)
print(add_five(3))  # 8

# Closure with mutable objects
def counter():
    count = [0]  # Using list to make it mutable
    
    def increment():
        count[0] += 1
        return count[0]
    
    return increment

counter1 = counter()
print(counter1())  # 1
print(counter1())  # 2
print(counter1())  # 3

# ============================================
# 9. LAMBDA FUNCTIONS (ADVANCED)
# ============================================

# Basic lambda
square = lambda x: x**2
print(square(5))  # 25

# Lambda with multiple arguments
add = lambda x, y: x + y
print(add(3, 4))  # 7

# Lambda with map
numbers = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x**2, numbers))
print(squared)  # [1, 4, 9, 16, 25]

# Lambda with filter
evens = list(filter(lambda x: x % 2 == 0, numbers))
print(evens)  # [2, 4]

# Lambda with sorted
students = [("John", 25), ("Jane", 20), ("Bob", 30)]
sorted_by_age = sorted(students, key=lambda x: x[1])
print(sorted_by_age)  # [('Jane', 20), ('John', 25), ('Bob', 30)]

# Lambda with reduce
from functools import reduce
product = reduce(lambda x, y: x * y, [1, 2, 3, 4, 5])
print(product)  # 120

# ============================================
# 10. PARTIAL FUNCTIONS
# ============================================

from functools import partial

# Partial function application
def multiply(x, y):
    return x * y

# Create a function that multiplies by 2
double = partial(multiply, 2)
print(double(5))  # 10

# Partial with keyword arguments
def power(base, exponent):
    return base ** exponent

square = partial(power, exponent=2)
cube = partial(power, exponent=3)

print(square(5))  # 25
print(cube(3))    # 27

# ============================================
# 11. ENUMERATE AND ZIP
# ============================================

# Enumerate
fruits = ['apple', 'banana', 'cherry']
for index, fruit in enumerate(fruits):
    print(f"{index}: {fruit}")
# Output:
# 0: apple
# 1: banana
# 2: cherry

# Enumerate with start
for index, fruit in enumerate(fruits, start=1):
    print(f"{index}: {fruit}")

# Zip
names = ['John', 'Jane', 'Bob']
ages = [25, 30, 35]
cities = ['NYC', 'LA', 'Chicago']

for name, age, city in zip(names, ages, cities):
    print(f"{name} is {age} and lives in {city}")

# Unzipping
zipped = list(zip(names, ages))
unzipped = zip(*zipped)
names_unzip, ages_unzip = unzipped
print(list(names_unzip))  # ['John', 'Jane', 'Bob']

# ============================================
# SUMMARY
# ============================================

"""
KEY CONCEPTS:
- Decorators: Modify or extend function behavior
- Generators: Memory-efficient iteration
- Context managers: Resource management with 'with'
- Comprehensions: Concise data structure creation
- Iterators: Custom iteration behavior
- Closures: Functions that remember outer scope
- Lambda: Anonymous functions
- Partial functions: Pre-fill function arguments
"""
