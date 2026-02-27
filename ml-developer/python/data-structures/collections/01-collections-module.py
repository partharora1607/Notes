"""
============================================
COLLECTIONS MODULE - COMPLETE DEEP DIVE
============================================

This file covers:
- deque (Double-ended queue)
- Counter
- defaultdict
- OrderedDict
- namedtuple
- ChainMap
- Common patterns
"""

from collections import deque, Counter, defaultdict, OrderedDict, namedtuple, ChainMap

# ============================================
# 1. DEQUE (DOUBLE-ENDED QUEUE)
# ============================================

# Creating deque
d = deque([1, 2, 3, 4, 5])
print(d)  # deque([1, 2, 3, 4, 5])

# Adding elements
d.append(6)           # Add to right
d.appendleft(0)      # Add to left
print(d)  # deque([0, 1, 2, 3, 4, 5, 6])

# Removing elements
right = d.pop()       # Remove from right
left = d.popleft()    # Remove from left
print(right, left)  # 6 0

# Extending
d.extend([7, 8])      # Extend from right
d.extendleft([-1, -2])  # Extend from left (reversed order)
print(d)  # deque([-2, -1, 1, 2, 3, 4, 5, 7, 8])

# Rotating
d = deque([1, 2, 3, 4, 5])
d.rotate(2)          # Rotate right by 2
print(d)  # deque([4, 5, 1, 2, 3])

d.rotate(-2)         # Rotate left by 2
print(d)  # deque([1, 2, 3, 4, 5])

# Maximum length
d = deque([1, 2, 3], maxlen=3)
d.append(4)          # Removes leftmost element
print(d)  # deque([2, 3, 4], maxlen=3)

# Indexing and slicing
d = deque([1, 2, 3, 4, 5])
print(d[0])          # 1
print(d[-1])         # 5
# Note: Slicing not directly supported, convert to list

# ============================================
# 2. COUNTER
# ============================================

# Creating Counter
from collections import Counter

# From iterable
counter1 = Counter([1, 2, 2, 3, 3, 3, 4])
print(counter1)  # Counter({3: 3, 2: 2, 1: 1, 4: 1})

# From string
counter2 = Counter("hello")
print(counter2)  # Counter({'l': 2, 'h': 1, 'e': 1, 'o': 1})

# From dictionary
counter3 = Counter({"a": 3, "b": 2, "c": 1})
print(counter3)  # Counter({'a': 3, 'b': 2, 'c': 1})

# Accessing counts
print(counter1[3])   # 3
print(counter1[10])  # 0 (doesn't raise KeyError)

# Updating Counter
counter1.update([3, 3, 5])
print(counter1)  # Counter({3: 5, 2: 2, 1: 1, 4: 1, 5: 1})

# Subtracting
counter1.subtract([3, 3])
print(counter1)  # Counter({3: 3, 2: 2, 1: 1, 4: 1, 5: 1})

# Counter operations
c1 = Counter("abracadabra")
c2 = Counter("alacazam")

# Addition
print(c1 + c2)  # Counter({'a': 7, 'b': 2, 'r': 2, 'c': 2, 'd': 1, 'l': 1, 'z': 1, 'm': 1})

# Subtraction
print(c1 - c2)  # Counter({'b': 2, 'r': 2, 'd': 1})

# Intersection
print(c1 & c2)  # Counter({'a': 3, 'c': 1})

# Union
print(c1 | c2)  # Counter({'a': 5, 'b': 2, 'r': 2, 'c': 1, 'd': 1, 'l': 1, 'z': 1, 'm': 1})

# Most common
print(c1.most_common(3))  # [('a', 5), ('b', 2), ('r', 2)]

# Elements
print(list(c1.elements()))  # ['a', 'a', 'a', 'a', 'a', 'b', 'b', 'r', 'r', 'c', 'd']

# ============================================
# 3. DEFAULTDICT
# ============================================

# Creating defaultdict
from collections import defaultdict

# Default factory function
dd = defaultdict(int)  # Default value is 0
dd["a"] = 1
print(dd["b"])  # 0 (not KeyError)

# Default factory with list
dd_list = defaultdict(list)
dd_list["fruits"].append("apple")
dd_list["fruits"].append("banana")
print(dd_list["fruits"])  # ['apple', 'banana']
print(dd_list["vegetables"])  # [] (empty list, not KeyError)

# Default factory with set
dd_set = defaultdict(set)
dd_set["group1"].add("Alice")
dd_set["group1"].add("Bob")
print(dd_set["group1"])  # {'Alice', 'Bob'}

# Custom default factory
def default_value():
    return "N/A"

dd_custom = defaultdict(default_value)
print(dd_custom["key"])  # "N/A"

# Lambda as factory
dd_lambda = defaultdict(lambda: "Unknown")
print(dd_lambda["name"])  # "Unknown"

# Grouping example
data = [("apple", "fruit"), ("banana", "fruit"), ("carrot", "vegetable")]
grouped = defaultdict(list)
for item, category in data:
    grouped[category].append(item)
print(dict(grouped))  # {'fruit': ['apple', 'banana'], 'vegetable': ['carrot']}

# ============================================
# 4. ORDEREDDICT
# ============================================

# Creating OrderedDict
from collections import OrderedDict

# Note: Python 3.7+ regular dicts maintain order, but OrderedDict has extra features
od = OrderedDict([("a", 1), ("b", 2), ("c", 3)])
print(od)  # OrderedDict([('a', 1), ('b', 2), ('c', 3)])

# Adding items (maintains order)
od["d"] = 4
print(od)  # OrderedDict([('a', 1), ('b', 2), ('c', 3), ('d', 4)])

# move_to_end() - Move item to end
od.move_to_end("a")
print(od)  # OrderedDict([('b', 2), ('c', 3), ('d', 4), ('a', 1)])

# move_to_end() with last=False - Move to beginning
od.move_to_end("a", last=False)
print(od)  # OrderedDict([('a', 1), ('b', 2), ('c', 3), ('d', 4)])

# popitem() - Remove and return last item
key, value = od.popitem()
print(key, value)  # d 4

# popitem(last=False) - Remove and return first item
key, value = od.popitem(last=False)
print(key, value)  # a 1

# ============================================
# 5. NAMEDTUPLE
# ============================================

from collections import namedtuple

# Creating named tuple class
Point = namedtuple('Point', ['x', 'y'])
Color = namedtuple('Color', 'red green blue')  # Can use string

# Creating instances
point1 = Point(10, 20)
point2 = Point(x=30, y=40)

# Access by name
print(point1.x)  # 10
print(point1.y)  # 20

# Access by index
print(point1[0])  # 10
print(point1[1])  # 20

# Unpacking
x, y = point1
print(x, y)  # 10 20

# Named tuple methods
print(Point._fields)  # ('x', 'y')
print(point1._asdict())  # {'x': 10, 'y': 20}

# Create from iterable
point3 = Point._make([50, 60])
print(point3)  # Point(x=50, y=60)

# Replace (creates new tuple)
point4 = point1._replace(x=100)
print(point4)  # Point(x=100, y=20)
print(point1)  # Point(x=10, y=20) (original unchanged)

# ============================================
# 6. CHAINMAP
# ============================================

from collections import ChainMap

# Creating ChainMap
dict1 = {"a": 1, "b": 2}
dict2 = {"c": 3, "d": 4}
dict3 = {"e": 5, "f": 6}

chain = ChainMap(dict1, dict2, dict3)
print(dict(chain))  # {'a': 1, 'b': 2, 'c': 3, 'd': 4, 'e': 5, 'f': 6}

# Accessing values
print(chain["a"])  # 1 (from dict1)
print(chain["c"])  # 3 (from dict2)

# Modifying affects first dict
chain["a"] = 10
print(dict1)  # {'a': 10, 'b': 2}

# Adding new key to first dict
chain["g"] = 7
print(dict1)  # {'a': 10, 'b': 2, 'g': 7}

# parents - Get ChainMap without first dict
parents = chain.parents
print(dict(parents))  # {'c': 3, 'd': 4, 'e': 5, 'f': 6}

# new_child() - Add new dict at beginning
dict4 = {"h": 8}
new_chain = chain.new_child(dict4)
print(dict(new_chain))  # {'h': 8, 'a': 10, 'b': 2, 'g': 7, ...}

# maps - List of dictionaries
print(chain.maps)  # [{'a': 10, 'b': 2, 'g': 7}, {'c': 3, 'd': 4}, {'e': 5, 'f': 6}]

# ============================================
# 7. COMMON PATTERNS
# ============================================

# Using Counter for frequency counting
text = "hello world"
counter = Counter(text)
print(counter.most_common(3))  # [('l', 3), ('o', 2), ('h', 1)]

# Using defaultdict for grouping
data = [("apple", "fruit"), ("banana", "fruit"), ("carrot", "vegetable")]
grouped = defaultdict(list)
for item, category in data:
    grouped[category].append(item)
print(dict(grouped))  # {'fruit': ['apple', 'banana'], 'vegetable': ['carrot']}

# Using deque for queue
queue = deque()
queue.append(1)  # Enqueue
queue.append(2)
queue.append(3)
item = queue.popleft()  # Dequeue
print(item)  # 1

# Using deque for stack
stack = deque()
stack.append(1)  # Push
stack.append(2)
stack.append(3)
item = stack.pop()  # Pop
print(item)  # 3

# Using ChainMap for configuration
defaults = {"host": "localhost", "port": 8080}
user_config = {"port": 9090}
config = ChainMap(user_config, defaults)
print(config["host"])  # "localhost" (from defaults)
print(config["port"])  # 9090 (from user_config, overrides defaults)

# ============================================
# 8. ALL COLLECTIONS SUMMARY
# ============================================

"""
DEQUE:
- append(), appendleft()
- pop(), popleft()
- extend(), extendleft()
- rotate()
- maxlen parameter

COUNTER:
- update(), subtract()
- most_common()
- elements()
- +, -, &, | operations

DEFAULTDICT:
- Default factory function
- No KeyError for missing keys
- Useful for grouping

ORDEREDDICT:
- Maintains insertion order
- move_to_end()
- popitem(last=False)

NAMEDTUPLE:
- Named fields
- Immutable
- _fields, _asdict(), _make(), _replace()

CHAINMAP:
- Multiple dictionaries as one
- parents, new_child(), maps
"""

# ============================================
# SUMMARY
# ============================================

"""
KEY POINTS:
- deque: Fast append/pop from both ends
- Counter: Count hashable objects
- defaultdict: Dict with default factory
- OrderedDict: Dict that remembers order
- namedtuple: Tuple with named fields
- ChainMap: Multiple dicts as single mapping
- Collections module provides specialized data structures
- Use when standard types aren't sufficient
"""
