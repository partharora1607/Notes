# Python Complete Guide - Basics to Advanced

A comprehensive guide to Python programming covering everything from fundamentals to advanced topics, perfect for ML developers and software engineers.

## 📚 Table of Contents

### Basics
1. [Python Fundamentals](./basics/01-python-fundamentals.py)
   - Syntax and basics
   - Data types (int, float, str, bool, list, tuple, dict, set)
   - Variables and operators
   - Control flow (if, for, while)
   - Functions
   - File handling
   - Exception handling
   - Modules and packages

2. [Object-Oriented Programming](./basics/02-object-oriented-programming.py)
   - Classes and objects
   - Inheritance
   - Polymorphism
   - Encapsulation
   - Special methods (__str__, __repr__, __eq__)
   - Properties
   - Class methods and static methods
   - Abstract base classes
   - Data classes

### Intermediate
1. [Intermediate Topics](./intermediate/01-intermediate-topics.py)
   - Decorators
   - Generators
   - Context managers
   - Advanced comprehensions
   - Iterators
   - Closures
   - Lambda functions (advanced)
   - Partial functions
   - Enumerate and zip

### Advanced
1. [Advanced Topics](./advanced/01-advanced-topics.py)
   - Metaclasses
   - Descriptors
   - Async/await
   - Type hints
   - Protocols
   - Context variables
   - Memory management
   - Performance optimization
   - Multiprocessing
   - Threading
   - Regular expressions
   - JSON handling

### Examples
1. [Practical Examples](./examples/01-practical-examples.py)
   - File processing
   - Data validation
   - API client
   - Database connection
   - Caching decorator
   - Retry decorator
   - Logging setup
   - Configuration management
   - Password hashing
   - Data processing pipeline
   - Design patterns

### Data Structures (Complete Deep Dive) ⭐⭐⭐
1. **[Lists](./data-structures/lists/01-lists-complete-guide.py)**
   - All list methods (14 methods)
   - List operations and slicing
   - List comprehensions
   - List copying
   - Common patterns

2. **[Dictionaries](./data-structures/dictionaries/01-dictionaries-complete-guide.py)**
   - All dictionary methods (11 methods)
   - Dictionary operations
   - Dictionary comprehensions
   - Dictionary views
   - Nested dictionaries

3. **[Tuples](./data-structures/tuples/01-tuples-complete-guide.py)**
   - Tuple operations
   - Tuple methods
   - Tuple unpacking
   - Named tuples

4. **[Sets](./data-structures/sets/01-sets-complete-guide.py)**
   - All set methods (17 methods)
   - Set operations (union, intersection, etc.)
   - Set comprehensions
   - Frozen sets

5. **[Strings](./data-structures/strings/01-strings-complete-guide.py)**
   - All string methods (50+ methods)
   - String formatting
   - String operations
   - Regular expressions

6. **[Collections Module](./data-structures/collections/01-collections-module.py)**
   - deque (Double-ended queue)
   - Counter (Frequency counting)
   - defaultdict (Default factory)
   - OrderedDict
   - namedtuple
   - ChainMap

7. **[Data Structures README](./data-structures/README.md)** - Complete overview

---

## 🎯 Learning Path

### Week 1: Fundamentals
1. **Python Basics** - Syntax, data types, control flow
2. **Functions** - Function definition, parameters, lambda
3. **Data Structures** - Lists, tuples, dictionaries, sets

### Week 2: Object-Oriented Programming
4. **Classes** - Class definition, objects, methods
5. **Inheritance** - Single and multiple inheritance
6. **Special Methods** - Magic methods, operator overloading

### Week 3: Intermediate Topics
7. **Decorators** - Function decorators, class decorators
8. **Generators** - Generator functions, generator expressions
9. **Context Managers** - Resource management

### Week 4: Advanced Topics
10. **Async Programming** - Async/await, asyncio
11. **Type Hints** - Static type checking
12. **Metaclasses** - Advanced class creation

---

## 🚀 Quick Start

### Installation
```bash
# Install Python
# macOS
brew install python3

# Linux
sudo apt-get install python3

# Windows
# Download from python.org
```

### Running Python Files
```bash
# Run a Python file
python3 filename.py

# Interactive Python shell
python3

# Run with specific Python version
python3.9 filename.py
```

### Virtual Environment
```bash
# Create virtual environment
python3 -m venv venv

# Activate (macOS/Linux)
source venv/bin/activate

# Activate (Windows)
venv\Scripts\activate

# Deactivate
deactivate
```

---

## 📝 Key Concepts

### Data Types
- **Numbers**: `int`, `float`, `complex`
- **Strings**: `str` (immutable)
- **Booleans**: `bool`
- **Collections**: `list`, `tuple`, `dict`, `set`

### Control Flow
- **Conditionals**: `if`, `elif`, `else`
- **Loops**: `for`, `while`
- **Control**: `break`, `continue`, `pass`

### Functions
- **Definition**: `def function_name():`
- **Parameters**: Positional, keyword, default, *args, **kwargs
- **Lambda**: `lambda x: x**2`
- **Decorators**: `@decorator`

### Object-Oriented
- **Classes**: `class MyClass:`
- **Inheritance**: `class Child(Parent):`
- **Special Methods**: `__init__`, `__str__`, `__repr__`

### Advanced
- **Generators**: `yield`
- **Async**: `async def`, `await`
- **Type Hints**: `def func(x: int) -> str:`
- **Metaclasses**: `class Meta(type):`

---

## 💡 Best Practices

### Code Style
- Follow PEP 8 style guide
- Use meaningful variable names
- Keep functions small and focused
- Add docstrings to functions and classes
- Use type hints for better code clarity

### Performance
- Use list comprehensions for simple transformations
- Use generators for large datasets
- Cache expensive computations
- Use `__slots__` to reduce memory usage
- Profile code to find bottlenecks

### Error Handling
- Use specific exception types
- Don't catch all exceptions
- Use context managers for resource management
- Log errors appropriately
- Provide meaningful error messages

### Testing
- Write unit tests for functions
- Use pytest for testing
- Test edge cases
- Mock external dependencies
- Aim for good test coverage

---

## 🔧 Common Patterns

### List Comprehension
```python
squares = [x**2 for x in range(10)]
evens = [x for x in range(10) if x % 2 == 0]
```

### Dictionary Comprehension
```python
squares = {x: x**2 for x in range(10)}
```

### Generator Expression
```python
squares = (x**2 for x in range(10))
```

### Context Manager
```python
with open("file.txt", "r") as f:
    content = f.read()
```

### Decorator
```python
@decorator
def my_function():
    pass
```

---

## 📚 Additional Resources

- [Python Official Documentation](https://docs.python.org/3/)
- [PEP 8 Style Guide](https://pep8.org/)
- [Real Python](https://realpython.com/)
- [Python.org Tutorial](https://docs.python.org/3/tutorial/)
- [Python Type Hints](https://docs.python.org/3/library/typing.html)

---

## 🎓 Interview Preparation

### Common Topics
1. **Data Structures** - Lists, dictionaries, sets
2. **OOP** - Classes, inheritance, polymorphism
3. **Decorators** - Function decorators, class decorators
4. **Generators** - Generator functions, yield
5. **Async** - Async/await, asyncio
6. **Type Hints** - Static typing
7. **Design Patterns** - Singleton, Factory, Observer

### Practice Problems
- Implement data structures (Stack, Queue, Tree)
- Write decorators for caching, logging, timing
- Create generators for large datasets
- Build async applications
- Implement design patterns

---

**Happy Learning! 🐍**

Master Python to build powerful applications, data science projects, and machine learning models!
