# Python Data Structures - Complete Deep Dive

Comprehensive guides for all Python data structures with all methods, operations, and examples.

## 📚 Table of Contents

### Core Data Structures

1. **[Lists](./lists/01-lists-complete-guide.py)** ⭐⭐⭐
   - List creation and basics
   - All list methods (append, extend, insert, remove, pop, clear, etc.)
   - List operations (concatenation, repetition, slicing)
   - List comprehensions (basic, nested, conditional)
   - List copying (shallow, deep)
   - List iteration
   - Common patterns
   - Performance considerations

2. **[Dictionaries](./dictionaries/01-dictionaries-complete-guide.py)** ⭐⭐⭐
   - Dictionary creation
   - All dictionary methods (get, update, pop, popitem, etc.)
   - Dictionary operations
   - Dictionary comprehensions
   - Dictionary views (keys, values, items)
   - Nested dictionaries
   - Common patterns
   - Performance considerations

3. **[Tuples](./tuples/01-tuples-complete-guide.py)** ⭐⭐
   - Tuple creation
   - Tuple operations
   - Tuple methods (count, index)
   - Tuple unpacking
   - Named tuples
   - Tuple vs List comparison
   - Common patterns

4. **[Sets](./sets/01-sets-complete-guide.py)** ⭐⭐
   - Set creation
   - All set methods (add, remove, discard, pop, etc.)
   - Set operations (union, intersection, difference, symmetric_difference)
   - Set comprehensions
   - Frozen sets
   - Common patterns
   - Performance considerations

5. **[Strings](./strings/01-strings-complete-guide.py)** ⭐⭐⭐
   - String creation
   - All string methods (50+ methods)
   - String formatting (f-strings, .format(), %)
   - String operations
   - String slicing
   - Regular expressions
   - Common patterns

### Collections Module

6. **[Collections Module](./collections/01-collections-module.py)** ⭐⭐
   - deque (Double-ended queue)
   - Counter (Frequency counting)
   - defaultdict (Default factory)
   - OrderedDict (Ordered dictionary)
   - namedtuple (Named tuples)
   - ChainMap (Multiple dicts)

---

## 🎯 Quick Reference

### Lists
```python
# Methods
list.append(x), list.extend(iterable), list.insert(i, x)
list.remove(x), list.pop([i]), list.clear()
list.index(x), list.count(x)
list.sort(), list.reverse()
list.copy()

# Operations
list + list, list * n, len(list)
list[i], list[i:j], list[i:j:k]
```

### Dictionaries
```python
# Methods
dict.get(key[, default]), dict.update([other])
dict.pop(key[, default]), dict.popitem()
dict.keys(), dict.values(), dict.items()
dict.clear(), dict.copy()
dict.setdefault(key[, default])

# Operations
dict[key], dict[key] = value
key in dict, len(dict)
```

### Tuples
```python
# Methods
tuple.count(x), tuple.index(x[, start[, end]])

# Operations
tuple + tuple, tuple * n, len(tuple)
tuple[i], tuple[i:j]
x, y = tuple  # Unpacking
```

### Sets
```python
# Methods
set.add(x), set.update(iterable)
set.remove(x), set.discard(x), set.pop()
set.clear(), set.copy()
set.union(*others), set.intersection(*others)
set.difference(*others), set.symmetric_difference(other)
set.issubset(other), set.issuperset(other), set.isdisjoint(other)

# Operations
set | set, set & set, set - set, set ^ set
element in set, len(set)
```

### Strings
```python
# Key Methods
str.upper(), str.lower(), str.capitalize(), str.title()
str.find(sub), str.index(sub), str.count(sub)
str.replace(old, new), str.strip(), str.split()
str.join(iterable), str.format(), f"{var}"
str.startswith(prefix), str.endswith(suffix)
str.isalnum(), str.isalpha(), str.isdigit()
```

---

## 📊 Comparison Table

| Feature | List | Dict | Tuple | Set | String |
|---------|------|------|-------|-----|--------|
| Mutable | ✅ | ✅ | ❌ | ✅ | ❌ |
| Ordered | ✅ | ✅ (3.7+) | ✅ | ✅ (3.7+) | ✅ |
| Duplicates | ✅ | ❌ (keys) | ✅ | ❌ | ✅ |
| Indexing | ✅ | ✅ (keys) | ✅ | ❌ | ✅ |
| Hashable | ❌ | ❌ | ✅ | ❌ | ✅ |

---

## 🚀 Common Use Cases

### Lists
- Dynamic collections
- Ordered data
- Allow duplicates
- Need indexing

### Dictionaries
- Key-value mappings
- Fast lookups
- Counting/frequency
- Caching

### Tuples
- Fixed data
- Multiple return values
- Dictionary keys
- Coordinates

### Sets
- Unique elements
- Membership testing
- Set operations
- Remove duplicates

### Strings
- Text processing
- Pattern matching
- Formatting
- Parsing

---

## 💡 Best Practices

### Lists
- Use list comprehensions for transformations
- Use `append()` instead of `insert(0)` for adding
- Use `extend()` for multiple items
- Consider `deque` for frequent insertions at both ends

### Dictionaries
- Use `get()` for safe access
- Use dictionary comprehensions
- Use `items()` for iteration
- Consider `defaultdict` for grouping

### Tuples
- Use for fixed data
- Use for multiple return values
- Use named tuples for structured data
- Use as dictionary keys

### Sets
- Use for unique collections
- Use for fast membership testing
- Use for set operations
- Use to remove duplicates

### Strings
- Use f-strings for formatting (Python 3.6+)
- Use raw strings for paths/regex
- Strings are immutable (methods return new strings)
- Use regex for complex patterns

---

## 📚 Additional Resources

- [Python Data Structures Docs](https://docs.python.org/3/tutorial/datastructures.html)
- [Collections Module Docs](https://docs.python.org/3/library/collections.html)
- [String Methods Docs](https://docs.python.org/3/library/stdtypes.html#string-methods)

---

**Master these data structures to write efficient Python code! 🐍**
