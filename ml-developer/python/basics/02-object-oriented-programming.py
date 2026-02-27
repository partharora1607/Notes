"""
============================================
OBJECT-ORIENTED PROGRAMMING IN PYTHON
============================================

This file covers:
- Classes and objects
- Inheritance
- Polymorphism
- Encapsulation
- Special methods
- Properties
- Class methods and static methods
"""

# ============================================
# 1. CLASSES AND OBJECTS
# ============================================

# Basic class definition
class Person:
    # Class variable (shared by all instances)
    species = "Homo sapiens"
    
    # Constructor (__init__)
    def __init__(self, name, age):
        # Instance variables
        self.name = name
        self.age = age
    
    # Instance method
    def introduce(self):
        return f"My name is {self.name} and I'm {self.age} years old"
    
    # Instance method with modification
    def have_birthday(self):
        self.age += 1
        return f"Happy birthday! Now I'm {self.age}"

# Creating objects
person1 = Person("John", 25)
person2 = Person("Jane", 30)

print(person1.introduce())  # "My name is John and I'm 25 years old"
print(person2.introduce())  # "My name is Jane and I'm 30 years old"
print(Person.species)        # "Homo sapiens"

# ============================================
# 2. ENCAPSULATION
# ============================================

class BankAccount:
    def __init__(self, account_number, balance=0):
        # Private attributes (convention: prefix with _)
        self._account_number = account_number
        self._balance = balance
    
    # Getter method
    def get_balance(self):
        return self._balance
    
    # Setter method
    def deposit(self, amount):
        if amount > 0:
            self._balance += amount
            return True
        return False
    
    def withdraw(self, amount):
        if 0 < amount <= self._balance:
            self._balance -= amount
            return True
        return False

account = BankAccount("12345", 1000)
account.deposit(500)
print(account.get_balance())  # 1500

# ============================================
# 3. PROPERTIES (GETTERS AND SETTERS)
# ============================================

class Temperature:
    def __init__(self, celsius=0):
        self._celsius = celsius
    
    @property
    def celsius(self):
        return self._celsius
    
    @celsius.setter
    def celsius(self, value):
        if value < -273.15:
            raise ValueError("Temperature cannot be below absolute zero")
        self._celsius = value
    
    @property
    def fahrenheit(self):
        return (self._celsius * 9/5) + 32
    
    @fahrenheit.setter
    def fahrenheit(self, value):
        self.celsius = (value - 32) * 5/9

temp = Temperature(25)
print(temp.celsius)      # 25
print(temp.fahrenheit)   # 77.0
temp.fahrenheit = 100
print(temp.celsius)      # 37.777...

# ============================================
# 4. INHERITANCE
# ============================================

# Base class
class Animal:
    def __init__(self, name, species):
        self.name = name
        self.species = species
    
    def make_sound(self):
        return "Some generic sound"
    
    def info(self):
        return f"{self.name} is a {self.species}"

# Derived class
class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name, "Dog")  # Call parent constructor
        self.breed = breed
    
    # Method overriding
    def make_sound(self):
        return "Woof!"
    
    def fetch(self):
        return f"{self.name} is fetching!"

# Another derived class
class Cat(Animal):
    def __init__(self, name, color):
        super().__init__(name, "Cat")
        self.color = color
    
    def make_sound(self):
        return "Meow!"

dog = Dog("Buddy", "Golden Retriever")
cat = Cat("Whiskers", "Orange")

print(dog.info())        # "Buddy is a Dog"
print(dog.make_sound())  # "Woof!"
print(dog.fetch())       # "Buddy is fetching!"
print(cat.make_sound())  # "Meow!"

# ============================================
# 5. MULTIPLE INHERITANCE
# ============================================

class Flyable:
    def fly(self):
        return "Flying!"

class Swimmable:
    def swim(self):
        return "Swimming!"

class Duck(Animal, Flyable, Swimmable):
    def __init__(self, name):
        super().__init__(name, "Duck")
    
    def make_sound(self):
        return "Quack!"

duck = Duck("Donald")
print(duck.make_sound())  # "Quack!"
print(duck.fly())          # "Flying!"
print(duck.swim())         # "Swimming!"

# Method Resolution Order (MRO)
print(Duck.__mro__)  # Shows inheritance order

# ============================================
# 6. SPECIAL METHODS (MAGIC METHODS)
# ============================================

class Book:
    def __init__(self, title, author, pages):
        self.title = title
        self.author = author
        self.pages = pages
    
    # String representation
    def __str__(self):
        return f"{self.title} by {self.author}"
    
    def __repr__(self):
        return f"Book('{self.title}', '{self.author}', {self.pages})"
    
    # Comparison operators
    def __eq__(self, other):
        return self.pages == other.pages
    
    def __lt__(self, other):
        return self.pages < other.pages
    
    def __le__(self, other):
        return self.pages <= other.pages
    
    # Length
    def __len__(self):
        return self.pages
    
    # Hash (for use in sets/dicts)
    def __hash__(self):
        return hash((self.title, self.author))

book1 = Book("Python Guide", "John Doe", 300)
book2 = Book("JavaScript Guide", "Jane Smith", 250)

print(book1)              # "Python Guide by John Doe"
print(repr(book1))        # "Book('Python Guide', 'John Doe', 300)"
print(book1 > book2)      # True
print(len(book1))         # 300

# ============================================
# 7. CLASS METHODS AND STATIC METHODS
# ============================================

class MathUtils:
    # Class variable
    pi = 3.14159
    
    # Instance method
    def __init__(self, value):
        self.value = value
    
    # Class method (can access class variables)
    @classmethod
    def from_string(cls, value_str):
        return cls(float(value_str))
    
    @classmethod
    def get_pi(cls):
        return cls.pi
    
    # Static method (no access to class or instance)
    @staticmethod
    def add(a, b):
        return a + b
    
    @staticmethod
    def multiply(a, b):
        return a * b

# Using class method
obj = MathUtils.from_string("10.5")
print(obj.value)  # 10.5

# Using static method
print(MathUtils.add(5, 3))        # 8
print(MathUtils.multiply(4, 7))  # 28
print(MathUtils.get_pi())        # 3.14159

# ============================================
# 8. ABSTRACT BASE CLASSES
# ============================================

from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass
    
    @abstractmethod
    def perimeter(self):
        pass
    
    def info(self):
        return f"Area: {self.area()}, Perimeter: {self.perimeter()}"

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height
    
    def area(self):
        return self.width * self.height
    
    def perimeter(self):
        return 2 * (self.width + self.height)

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius
    
    def area(self):
        return 3.14159 * self.radius ** 2
    
    def perimeter(self):
        return 2 * 3.14159 * self.radius

# Cannot instantiate abstract class
# shape = Shape()  # Error!

rect = Rectangle(5, 3)
circle = Circle(4)

print(rect.info())    # "Area: 15, Perimeter: 16"
print(circle.info())   # "Area: 50.26544, Perimeter: 25.13272"

# ============================================
# 9. DATA CLASSES (Python 3.7+)
# ============================================

from dataclasses import dataclass, field
from typing import List

@dataclass
class Point:
    x: float
    y: float
    z: float = 0.0  # Default value

@dataclass
class Person:
    name: str
    age: int
    email: str = ""
    hobbies: List[str] = field(default_factory=list)
    
    def __post_init__(self):
        if self.age < 0:
            raise ValueError("Age cannot be negative")

point1 = Point(1.0, 2.0)
point2 = Point(1.0, 2.0, 3.0)

print(point1 == point2)  # False (z differs)
print(point1)            # "Point(x=1.0, y=2.0, z=0.0)"

person = Person("John", 25, "john@example.com", ["reading", "coding"])
print(person)  # "Person(name='John', age=25, email='john@example.com', hobbies=['reading', 'coding'])"

# ============================================
# 10. COMPOSITION VS INHERITANCE
# ============================================

# Inheritance (Is-a relationship)
class Car:
    def __init__(self, make, model):
        self.make = make
        self.model = model
    
    def start(self):
        return "Car started"

class ElectricCar(Car):
    def __init__(self, make, model, battery_capacity):
        super().__init__(make, model)
        self.battery_capacity = battery_capacity

# Composition (Has-a relationship)
class Engine:
    def start(self):
        return "Engine started"

class Vehicle:
    def __init__(self, make, model):
        self.make = make
        self.model = model
        self.engine = Engine()  # Composition
    
    def start(self):
        return self.engine.start()

vehicle = Vehicle("Toyota", "Camry")
print(vehicle.start())  # "Engine started"

# ============================================
# SUMMARY
# ============================================

"""
KEY CONCEPTS:
- Classes define objects with attributes and methods
- __init__ is the constructor
- self refers to the instance
- Inheritance allows code reuse
- Polymorphism: same interface, different behavior
- Encapsulation: data hiding with private attributes
- Properties: controlled access to attributes
- Special methods: __str__, __repr__, __eq__, etc.
- Abstract classes: define interface without implementation
- Data classes: simplified class definition
"""
