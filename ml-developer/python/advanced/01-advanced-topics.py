"""
============================================
PYTHON ADVANCED TOPICS
============================================

This file covers:
- Metaclasses
- Descriptors
- Async/await
- Type hints
- Protocols
- Context variables
- Memory management
- Performance optimization
"""

# ============================================
# 1. METACLASSES
# ============================================

# Metaclass example
class Meta(type):
    def __new__(cls, name, bases, dct):
        # Add a class attribute
        dct['created_by'] = 'Meta'
        return super().__new__(cls, name, bases, dct)
    
    def __init__(cls, name, bases, dct):
        super().__init__(name, bases, dct)
        print(f"Class {name} created")

class MyClass(metaclass=Meta):
    pass

print(MyClass.created_by)  # 'Meta'

# Singleton pattern with metaclass
class Singleton(type):
    _instances = {}
    
    def __call__(cls, *args, **kwargs):
        if cls not in cls._instances:
            cls._instances[cls] = super().__call__(*args, **kwargs)
        return cls._instances[cls]

class Database(metaclass=Singleton):
    def __init__(self):
        print("Database connection created")

db1 = Database()  # "Database connection created"
db2 = Database()  # (no output, returns same instance)
print(db1 is db2)  # True

# ============================================
# 2. DESCRIPTORS
# ============================================

# Descriptor protocol
class Descriptor:
    def __init__(self, name):
        self.name = name
    
    def __get__(self, obj, objtype=None):
        print(f"Getting {self.name}")
        return obj.__dict__.get(self.name)
    
    def __set__(self, obj, value):
        print(f"Setting {self.name} to {value}")
        obj.__dict__[self.name] = value
    
    def __delete__(self, obj):
        print(f"Deleting {self.name}")
        del obj.__dict__[self.name]

class Person:
    name = Descriptor("name")
    age = Descriptor("age")
    
    def __init__(self, name, age):
        self.name = name
        self.age = age

person = Person("John", 25)
# Output: "Setting name to John"
#         "Setting age to 25"

print(person.name)  # "Getting name" then "John"

# Property descriptor
class Temperature:
    def __init__(self):
        self._celsius = 0
    
    @property
    def celsius(self):
        return self._celsius
    
    @celsius.setter
    def celsius(self, value):
        if value < -273.15:
            raise ValueError("Temperature below absolute zero")
        self._celsius = value
    
    @property
    def fahrenheit(self):
        return (self._celsius * 9/5) + 32

# ============================================
# 3. ASYNC/AWAIT
# ============================================

import asyncio

# Async function
async def fetch_data(url):
    print(f"Fetching {url}")
    await asyncio.sleep(1)  # Simulate network delay
    return f"Data from {url}"

# Async function with multiple awaits
async def fetch_multiple():
    data1 = await fetch_data("url1")
    data2 = await fetch_data("url2")
    return [data1, data2]

# Run async function
# result = asyncio.run(fetch_multiple())

# Concurrent execution
async def fetch_concurrent():
    tasks = [fetch_data(f"url{i}") for i in range(3)]
    results = await asyncio.gather(*tasks)
    return results

# Async context manager
class AsyncFileManager:
    async def __aenter__(self):
        print("Opening file")
        return self
    
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        print("Closing file")
        return False

# async with AsyncFileManager() as f:
#     print("Working with file")

# ============================================
# 4. TYPE HINTS
# ============================================

from typing import List, Dict, Optional, Union, Callable, Tuple

# Basic type hints
def greet(name: str) -> str:
    return f"Hello, {name}!"

# Type hints with collections
def process_numbers(numbers: List[int]) -> int:
    return sum(numbers)

# Optional types
def find_user(user_id: int) -> Optional[Dict[str, str]]:
    if user_id > 0:
        return {"id": str(user_id), "name": "John"}
    return None

# Union types
def process_value(value: Union[int, str]) -> str:
    return str(value)

# Callable types
def apply_function(func: Callable[[int, int], int], a: int, b: int) -> int:
    return func(a, b)

# Tuple types
def get_coordinates() -> Tuple[float, float]:
    return (10.5, 20.3)

# Generic types
from typing import TypeVar, Generic

T = TypeVar('T')

class Stack(Generic[T]):
    def __init__(self):
        self.items: List[T] = []
    
    def push(self, item: T) -> None:
        self.items.append(item)
    
    def pop(self) -> T:
        return self.items.pop()

# ============================================
# 5. PROTOCOLS (STRUCTURAL SUBTYPING)
# ============================================

from typing import Protocol

class Drawable(Protocol):
    def draw(self) -> None:
        ...

class Circle:
    def draw(self) -> None:
        print("Drawing circle")

class Rectangle:
    def draw(self) -> None:
        print("Drawing rectangle")

def render(shape: Drawable) -> None:
    shape.draw()

circle = Circle()
rectangle = Rectangle()
render(circle)      # "Drawing circle"
render(rectangle)   # "Drawing rectangle"

# ============================================
# 6. CONTEXT VARIABLES
# ============================================

import contextvars

# Create context variable
request_id: contextvars.ContextVar[str] = contextvars.ContextVar('request_id')

# Set context variable
request_id.set("req-123")

# Get context variable
print(request_id.get())  # "req-123"

# Context variable in async
async def process_request():
    current_id = request_id.get()
    print(f"Processing request {current_id}")

# ============================================
# 7. MEMORY MANAGEMENT
# ============================================

import sys
import gc

# Check object size
x = [1, 2, 3, 4, 5]
print(sys.getsizeof(x))  # Size in bytes

# Garbage collection
gc.collect()  # Force garbage collection

# Weak references
import weakref

class MyClass:
    def __init__(self, value):
        self.value = value

obj = MyClass(42)
weak_ref = weakref.ref(obj)

print(weak_ref())  # <__main__.MyClass object at ...>
del obj
print(weak_ref())  # None (object was garbage collected)

# ============================================
# 8. PERFORMANCE OPTIMIZATION
# ============================================

# Using __slots__ to reduce memory
class Point:
    __slots__ = ['x', 'y']  # Only allow these attributes
    
    def __init__(self, x, y):
        self.x = x
        self.y = y

# Caching with functools.lru_cache
from functools import lru_cache

@lru_cache(maxsize=128)
def fibonacci(n):
    if n < 2:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

# Using __getattr__ for lazy loading
class LazyLoader:
    def __init__(self):
        self._data = None
    
    def __getattr__(self, name):
        if self._data is None:
            self._data = self._load_data()
        return getattr(self._data, name)
    
    def _load_data(self):
        # Expensive operation
        return {"value": 42}

# ============================================
# 9. MULTIPROCESSING
# ============================================

import multiprocessing
import time

def worker(name):
    print(f"Worker {name} starting")
    time.sleep(2)
    print(f"Worker {name} finished")
    return f"Result from {name}"

# Process pool
def run_multiprocessing():
    with multiprocessing.Pool(processes=4) as pool:
        results = pool.map(worker, ['A', 'B', 'C', 'D'])
    return results

# ============================================
# 10. THREADING
# ============================================

import threading

def print_numbers():
    for i in range(5):
        print(f"Number: {i}")
        time.sleep(0.5)

def print_letters():
    for letter in 'ABCDE':
        print(f"Letter: {letter}")
        time.sleep(0.5)

# Create threads
thread1 = threading.Thread(target=print_numbers)
thread2 = threading.Thread(target=print_letters)

# Start threads
# thread1.start()
# thread2.start()

# Wait for threads to complete
# thread1.join()
# thread2.join()

# Thread-safe operations
import queue

q = queue.Queue()

def producer():
    for i in range(5):
        q.put(i)
        print(f"Produced: {i}")

def consumer():
    while True:
        item = q.get()
        if item is None:
            break
        print(f"Consumed: {item}")

# ============================================
# 11. REGULAR EXPRESSIONS
# ============================================

import re

# Basic pattern matching
pattern = r'\d+'  # One or more digits
text = "I have 42 apples and 3 oranges"
matches = re.findall(pattern, text)
print(matches)  # ['42', '3']

# Search
match = re.search(r'\d+', text)
if match:
    print(match.group())  # '42'

# Replace
new_text = re.sub(r'\d+', 'X', text)
print(new_text)  # "I have X apples and X oranges"

# Compile pattern for reuse
pattern = re.compile(r'\b\w+@\w+\.\w+\b')  # Email pattern
emails = pattern.findall("Contact: john@example.com or jane@test.org")
print(emails)  # ['john@example.com', 'jane@test.org']

# ============================================
# 12. JSON HANDLING
# ============================================

import json

# Convert to JSON
data = {
    "name": "John",
    "age": 25,
    "city": "New York"
}
json_string = json.dumps(data)
print(json_string)  # '{"name": "John", "age": 25, "city": "New York"}'

# Parse JSON
parsed = json.loads(json_string)
print(parsed["name"])  # "John"

# Read from file
# with open("data.json", "r") as f:
#     data = json.load(f)

# Write to file
# with open("data.json", "w") as f:
#     json.dump(data, f, indent=2)

# ============================================
# SUMMARY
# ============================================

"""
KEY CONCEPTS:
- Metaclasses: Classes that create classes
- Descriptors: Control attribute access
- Async/await: Asynchronous programming
- Type hints: Static type checking
- Protocols: Structural subtyping
- Context variables: Thread-local-like variables
- Memory management: __slots__, weak references
- Performance: Caching, lazy loading
- Multiprocessing: Parallel execution
- Threading: Concurrent execution
"""
