"""
============================================
SETS - COMPLETE DEEP DIVE
============================================

This file covers:
- Set creation
- All set methods
- Set operations
- Set comprehensions
- Frozen sets
- Common patterns
- Performance considerations
"""

# ============================================
# 1. SET CREATION
# ============================================

# Empty set (must use set(), not {})
empty_set = set()
# empty_set = {}  # This creates a dict, not a set!

# Set with elements
numbers = {1, 2, 3, 4, 5}
fruits = {"apple", "banana", "cherry"}

# Set from iterable
from_list = set([1, 2, 3, 2, 1])  # {1, 2, 3} (duplicates removed)
from_string = set("hello")  # {'h', 'e', 'l', 'o'} (duplicates removed)
from_tuple = set((1, 2, 3))  # {1, 2, 3}
from_range = set(range(5))  # {0, 1, 2, 3, 4}

# Set comprehension
squares = {x**2 for x in range(5)}  # {0, 1, 4, 9, 16}
evens = {x for x in range(10) if x % 2 == 0}  # {0, 2, 4, 6, 8}

# ============================================
# 2. SET METHODS - ADDING ELEMENTS
# ============================================

# add() - Add single element
numbers = {1, 2, 3}
numbers.add(4)
print(numbers)  # {1, 2, 3, 4}

numbers.add(2)  # Adding duplicate (no effect)
print(numbers)  # {1, 2, 3, 4}

# update() - Add multiple elements
numbers.update([5, 6, 7])
print(numbers)  # {1, 2, 3, 4, 5, 6, 7}

numbers.update({8, 9}, [10, 11])  # Can add from multiple iterables
print(numbers)  # {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11}

# |= operator (similar to update)
numbers |= {12, 13}
print(numbers)  # {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13}

# ============================================
# 3. SET METHODS - REMOVING ELEMENTS
# ============================================

# remove() - Remove element (raises KeyError if not found)
numbers = {1, 2, 3, 4, 5}
numbers.remove(3)
print(numbers)  # {1, 2, 4, 5}
# numbers.remove(10)  # KeyError!

# discard() - Remove element (no error if not found)
numbers.discard(4)
print(numbers)  # {1, 2, 5}
numbers.discard(10)  # No error

# pop() - Remove and return arbitrary element
numbers = {1, 2, 3, 4, 5}
popped = numbers.pop()
print(popped)  # Random element (e.g., 1)
print(numbers)  # Remaining elements

# clear() - Remove all elements
numbers.clear()
print(numbers)  # set()

# ============================================
# 4. SET OPERATIONS
# ============================================

set1 = {1, 2, 3, 4, 5}
set2 = {4, 5, 6, 7, 8}

# Union (all elements from both sets)
union = set1.union(set2)
print(union)  # {1, 2, 3, 4, 5, 6, 7, 8}
union = set1 | set2  # Operator version
print(union)  # {1, 2, 3, 4, 5, 6, 7, 8}

# Update with union
set1 |= set2  # set1 now contains union
print(set1)  # {1, 2, 3, 4, 5, 6, 7, 8}

# Intersection (common elements)
set1 = {1, 2, 3, 4, 5}
set2 = {4, 5, 6, 7, 8}
intersection = set1.intersection(set2)
print(intersection)  # {4, 5}
intersection = set1 & set2  # Operator version

# Update with intersection
set1 &= set2  # set1 now contains intersection

# Difference (elements in set1 but not in set2)
set1 = {1, 2, 3, 4, 5}
set2 = {4, 5, 6, 7, 8}
difference = set1.difference(set2)
print(difference)  # {1, 2, 3}
difference = set1 - set2  # Operator version

# Update with difference
set1 -= set2  # Remove elements in set2 from set1

# Symmetric difference (elements in either set, but not both)
set1 = {1, 2, 3, 4, 5}
set2 = {4, 5, 6, 7, 8}
sym_diff = set1.symmetric_difference(set2)
print(sym_diff)  # {1, 2, 3, 6, 7, 8}
sym_diff = set1 ^ set2  # Operator version

# Update with symmetric difference
set1 ^= set2

# ============================================
# 5. SET RELATIONSHIP METHODS
# ============================================

set1 = {1, 2, 3}
set2 = {1, 2, 3, 4, 5}
set3 = {1, 2, 3}

# issubset() - Check if set1 is subset of set2
print(set1.issubset(set2))  # True
print(set1 <= set2)  # Operator version
print(set1 < set2)   # Proper subset (True if set1 != set2)

# issuperset() - Check if set1 is superset of set2
print(set2.issuperset(set1))  # True
print(set2 >= set1)  # Operator version
print(set2 > set1)   # Proper superset

# isdisjoint() - Check if sets have no common elements
set4 = {6, 7, 8}
print(set1.isdisjoint(set4))  # True
print(set1.isdisjoint(set2))  # False

# ============================================
# 6. SET COMPREHENSIONS
# ============================================

# Basic comprehension
squares = {x**2 for x in range(5)}
print(squares)  # {0, 1, 4, 9, 16}

# Comprehension with condition
evens = {x for x in range(10) if x % 2 == 0}
print(evens)  # {0, 2, 4, 6, 8}

# Remove duplicates from list
numbers = [1, 2, 2, 3, 3, 3, 4, 5]
unique = {x for x in numbers}
print(unique)  # {1, 2, 3, 4, 5}

# ============================================
# 7. FROZEN SETS
# ============================================

# Frozen set (immutable set)
frozen = frozenset([1, 2, 3, 4, 5])
print(frozen)  # frozenset({1, 2, 3, 4, 5})

# Frozen sets are immutable
# frozen.add(6)  # AttributeError!
# frozen.remove(1)  # AttributeError!

# Frozen sets can be dictionary keys
locations = {
    frozenset([0, 0]): "Origin",
    frozenset([1, 1]): "Point A"
}

# Frozen sets support set operations
frozen1 = frozenset([1, 2, 3])
frozen2 = frozenset([3, 4, 5])
union = frozen1 | frozen2
print(union)  # frozenset({1, 2, 3, 4, 5})

# ============================================
# 8. SET ITERATION
# ============================================

# Basic iteration
numbers = {1, 2, 3, 4, 5}
for num in numbers:
    print(num)

# Note: Sets are unordered, iteration order is not guaranteed
# (Python 3.7+ maintains insertion order for sets)

# ============================================
# 9. COMMON PATTERNS
# ============================================

# Remove duplicates from list
numbers = [1, 2, 2, 3, 3, 3, 4, 5]
unique = list(set(numbers))
print(unique)  # [1, 2, 3, 4, 5] (order may vary)

# Preserve order (Python 3.7+)
unique = list(dict.fromkeys(numbers))
print(unique)  # [1, 2, 3, 4, 5] (order preserved)

# Check if all elements are unique
def all_unique(items):
    return len(items) == len(set(items))

print(all_unique([1, 2, 3]))  # True
print(all_unique([1, 2, 2]))  # False

# Find common elements
list1 = [1, 2, 3, 4, 5]
list2 = [4, 5, 6, 7, 8]
common = set(list1) & set(list2)
print(common)  # {4, 5}

# Find elements in list1 but not in list2
only_in_list1 = set(list1) - set(list2)
print(only_in_list1)  # {1, 2, 3}

# Find all unique elements
all_unique = set(list1) | set(list2)
print(all_unique)  # {1, 2, 3, 4, 5, 6, 7, 8}

# ============================================
# 10. SET OPERATIONS SUMMARY
# ============================================

"""
SET OPERATIONS:
- union(set)                  - All elements from both sets
- intersection(set)           - Common elements
- difference(set)             - Elements in set1 but not set2
- symmetric_difference(set)   - Elements in either but not both
- issubset(set)               - Check if subset
- issuperset(set)             - Check if superset
- isdisjoint(set)             - Check if no common elements

OPERATORS:
- | (union)
- & (intersection)
- - (difference)
- ^ (symmetric difference)
- <= (subset)
- >= (superset)
- < (proper subset)
- > (proper superset)
"""

# ============================================
# 11. ALL SET METHODS SUMMARY
# ============================================

"""
SET METHODS:
- add(element)                 - Add single element
- update(iterable)             - Add multiple elements
- remove(element)              - Remove element (raises KeyError)
- discard(element)             - Remove element (no error)
- pop()                        - Remove and return arbitrary element
- clear()                      - Remove all elements
- copy()                       - Return shallow copy
- union(*others)               - Return union
- intersection(*others)        - Return intersection
- difference(*others)          - Return difference
- symmetric_difference(other) - Return symmetric difference
- issubset(other)              - Check if subset
- issuperset(other)            - Check if superset
- isdisjoint(other)            - Check if disjoint

BUILT-IN FUNCTIONS:
- len(set)                     - Number of elements
- element in set                - Membership test
- set(iterable)                 - Convert to set
"""

# ============================================
# 12. PERFORMANCE CONSIDERATIONS
# ============================================

# Time complexity
"""
Operation          Average Case    Worst Case
------------------------------------------------
Access             O(1)            O(n) - hash collision
Search             O(1)            O(n)
Insert             O(1)            O(n)
Delete             O(1)            O(n)
Union              O(len(s1)+len(s2))
Intersection       O(min(len(s1), len(s2)))
Difference         O(len(s1))
"""

# Sets are faster than lists for membership testing
# Use sets for: unique elements, membership testing, set operations
# Use lists for: ordered data, duplicates, indexing

# ============================================
# SUMMARY
# ============================================

"""
KEY POINTS:
- Sets are mutable (except frozenset)
- Sets are unordered (Python 3.7+ maintains insertion order)
- Sets don't allow duplicates
- Sets can only contain hashable elements
- Sets are faster for membership testing
- Use sets for unique collections
- Use sets for set operations (union, intersection, etc.)
- Use frozenset for immutable sets
- O(1) average case for operations
"""
