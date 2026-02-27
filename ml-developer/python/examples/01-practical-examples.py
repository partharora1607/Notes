"""
============================================
PYTHON PRACTICAL EXAMPLES
============================================

This file covers:
- Real-world code examples
- Common patterns
- Best practices
- Useful utilities
"""

# ============================================
# 1. FILE PROCESSING
# ============================================

def read_file_lines(filename):
    """Read file line by line (memory efficient)"""
    with open(filename, 'r') as f:
        for line in f:
            yield line.strip()

def process_csv(filename):
    """Process CSV file"""
    import csv
    with open(filename, 'r') as f:
        reader = csv.DictReader(f)
        for row in reader:
            yield row

# ============================================
# 2. DATA VALIDATION
# ============================================

def validate_email(email):
    """Validate email format"""
    import re
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return bool(re.match(pattern, email))

def validate_phone(phone):
    """Validate phone number"""
    import re
    pattern = r'^\+?1?\d{9,15}$'
    return bool(re.match(pattern, phone))

# ============================================
# 3. API CLIENT
# ============================================

import requests
from typing import Dict, Optional

class APIClient:
    def __init__(self, base_url: str, api_key: Optional[str] = None):
        self.base_url = base_url
        self.api_key = api_key
        self.session = requests.Session()
        if api_key:
            self.session.headers.update({'Authorization': f'Bearer {api_key}'})
    
    def get(self, endpoint: str, params: Optional[Dict] = None) -> Dict:
        url = f"{self.base_url}/{endpoint}"
        response = self.session.get(url, params=params)
        response.raise_for_status()
        return response.json()
    
    def post(self, endpoint: str, data: Dict) -> Dict:
        url = f"{self.base_url}/{endpoint}"
        response = self.session.post(url, json=data)
        response.raise_for_status()
        return response.json()

# Usage
# client = APIClient("https://api.example.com", api_key="your-key")
# data = client.get("users", params={"page": 1})

# ============================================
# 4. DATABASE CONNECTION
# ============================================

import sqlite3
from contextlib import contextmanager

@contextmanager
def get_db_connection(db_path: str):
    """Context manager for database connection"""
    conn = sqlite3.connect(db_path)
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()

# Usage
# with get_db_connection("database.db") as conn:
#     cursor = conn.cursor()
#     cursor.execute("SELECT * FROM users")
#     results = cursor.fetchall()

# ============================================
# 5. CACHING DECORATOR
# ============================================

from functools import wraps
import time
import hashlib
import json

def cache(ttl=300):
    """Cache decorator with TTL"""
    cache_store = {}
    
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            # Create cache key
            key = hashlib.md5(
                json.dumps((args, sorted(kwargs.items())), sort_keys=True).encode()
            ).hexdigest()
            
            # Check cache
            if key in cache_store:
                result, timestamp = cache_store[key]
                if time.time() - timestamp < ttl:
                    return result
            
            # Call function and cache result
            result = func(*args, **kwargs)
            cache_store[key] = (result, time.time())
            return result
        
        return wrapper
    return decorator

# Usage
# @cache(ttl=60)
# def expensive_function(x, y):
#     time.sleep(2)
#     return x + y

# ============================================
# 6. RETRY DECORATOR
# ============================================

import time
from functools import wraps

def retry(max_attempts=3, delay=1, backoff=2):
    """Retry decorator with exponential backoff"""
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            attempts = 0
            current_delay = delay
            
            while attempts < max_attempts:
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    attempts += 1
                    if attempts >= max_attempts:
                        raise
                    print(f"Attempt {attempts} failed: {e}. Retrying in {current_delay}s...")
                    time.sleep(current_delay)
                    current_delay *= backoff
            
        return wrapper
    return decorator

# Usage
# @retry(max_attempts=5, delay=1)
# def unreliable_function():
#     if random.random() < 0.5:
#         raise Exception("Random failure")
#     return "Success"

# ============================================
# 7. LOGGING SETUP
# ============================================

import logging
from logging.handlers import RotatingFileHandler

def setup_logger(name: str, log_file: str, level=logging.INFO):
    """Setup logger with file and console handlers"""
    logger = logging.getLogger(name)
    logger.setLevel(level)
    
    # File handler with rotation
    file_handler = RotatingFileHandler(
        log_file, maxBytes=10*1024*1024, backupCount=5
    )
    file_handler.setLevel(level)
    
    # Console handler
    console_handler = logging.StreamHandler()
    console_handler.setLevel(level)
    
    # Formatter
    formatter = logging.Formatter(
        '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
    )
    file_handler.setFormatter(formatter)
    console_handler.setFormatter(formatter)
    
    logger.addHandler(file_handler)
    logger.addHandler(console_handler)
    
    return logger

# Usage
# logger = setup_logger("my_app", "app.log")
# logger.info("Application started")

# ============================================
# 8. CONFIGURATION MANAGEMENT
# ============================================

import os
from typing import Any
from dataclasses import dataclass

@dataclass
class Config:
    """Configuration class"""
    database_url: str
    api_key: str
    debug: bool = False
    port: int = 8000
    
    @classmethod
    def from_env(cls) -> 'Config':
        """Load configuration from environment variables"""
        return cls(
            database_url=os.getenv("DATABASE_URL", ""),
            api_key=os.getenv("API_KEY", ""),
            debug=os.getenv("DEBUG", "False").lower() == "true",
            port=int(os.getenv("PORT", "8000"))
        )

# Usage
# config = Config.from_env()

# ============================================
# 9. PASSWORD HASHING
# ============================================

import hashlib
import secrets

def hash_password(password: str) -> tuple[str, str]:
    """Hash password with salt"""
    salt = secrets.token_hex(16)
    password_hash = hashlib.pbkdf2_hmac(
        'sha256',
        password.encode('utf-8'),
        salt.encode('utf-8'),
        100000  # iterations
    )
    return salt, password_hash.hex()

def verify_password(password: str, salt: str, password_hash: str) -> bool:
    """Verify password against hash"""
    new_hash = hashlib.pbkdf2_hmac(
        'sha256',
        password.encode('utf-8'),
        salt.encode('utf-8'),
        100000
    )
    return new_hash.hex() == password_hash

# Usage
# salt, pwd_hash = hash_password("my_password")
# is_valid = verify_password("my_password", salt, pwd_hash)

# ============================================
# 10. DATA PROCESSING PIPELINE
# ============================================

from typing import Callable, List, TypeVar

T = TypeVar('T')

class Pipeline:
    """Data processing pipeline"""
    def __init__(self):
        self.steps: List[Callable] = []
    
    def add_step(self, func: Callable) -> 'Pipeline':
        self.steps.append(func)
        return self
    
    def process(self, data: T) -> T:
        result = data
        for step in self.steps:
            result = step(result)
        return result

# Usage
# pipeline = Pipeline()
# pipeline.add_step(lambda x: x * 2)
# pipeline.add_step(lambda x: x + 10)
# result = pipeline.process(5)  # 20

# ============================================
# 11. SINGLETON PATTERN
# ============================================

class Singleton:
    _instance = None
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance

# Usage
# obj1 = Singleton()
# obj2 = Singleton()
# print(obj1 is obj2)  # True

# ============================================
# 12. OBSERVER PATTERN
# ============================================

class Observer:
    def update(self, event: str, data: Any):
        raise NotImplementedError

class Subject:
    def __init__(self):
        self._observers: List[Observer] = []
    
    def attach(self, observer: Observer):
        self._observers.append(observer)
    
    def detach(self, observer: Observer):
        self._observers.remove(observer)
    
    def notify(self, event: str, data: Any):
        for observer in self._observers:
            observer.update(event, data)

# ============================================
# SUMMARY
# ============================================

"""
PRACTICAL PATTERNS:
- File processing with generators
- Data validation with regex
- API clients with requests
- Database connections with context managers
- Caching with decorators
- Retry logic with exponential backoff
- Logging setup
- Configuration management
- Password hashing
- Data processing pipelines
- Design patterns (Singleton, Observer)
"""
