/**
 * ============================================
 * URL SHORTENER - LLD
 * ============================================
 * 
 * Requirements:
 * - Shorten long URLs
 * - Redirect to original URL
 * - Track click statistics
 * - Custom short URLs (optional)
 * - Expiration (optional)
 * - User management (optional)
 */

// ============================================
// 1. URL MAPPING
// ============================================

class URLMapping {
  constructor(shortUrl, longUrl, userId = null, expiresAt = null) {
    this.shortUrl = shortUrl;
    this.longUrl = longUrl;
    this.userId = userId;
    this.createdAt = new Date();
    this.expiresAt = expiresAt;
    this.clickCount = 0;
    this.clicks = [];
  }

  addClick(ipAddress, userAgent) {
    this.clickCount++;
    this.clicks.push({
      timestamp: new Date(),
      ipAddress,
      userAgent
    });
  }

  isExpired() {
    if (!this.expiresAt) {
      return false;
    }
    return new Date() > this.expiresAt;
  }

  getShortUrl() {
    return this.shortUrl;
  }

  getLongUrl() {
    return this.longUrl;
  }

  getClickCount() {
    return this.clickCount;
  }

  getStatistics() {
    return {
      shortUrl: this.shortUrl,
      longUrl: this.longUrl,
      clickCount: this.clickCount,
      createdAt: this.createdAt,
      expiresAt: this.expiresAt,
      clicks: this.clicks
    };
  }
}

// ============================================
// 2. URL ENCODER (Base62)
// ============================================

class URLEncoder {
  constructor() {
    this.chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    this.base = this.chars.length;
  }

  encode(number) {
    if (number === 0) {
      return this.chars[0];
    }

    let encoded = '';
    while (number > 0) {
      encoded = this.chars[number % this.base] + encoded;
      number = Math.floor(number / this.base);
    }

    return encoded;
  }

  decode(encoded) {
    let number = 0;
    for (let i = 0; i < encoded.length; i++) {
      const char = encoded[i];
      const charIndex = this.chars.indexOf(char);
      number = number * this.base + charIndex;
    }
    return number;
  }
}

// ============================================
// 3. URL SHORTENER SERVICE
// ============================================

class URLShortener {
  constructor(baseUrl = 'http://short.ly') {
    this.baseUrl = baseUrl;
    this.encoder = new URLEncoder();
    this.mappings = new Map(); // shortUrl -> URLMapping
    this.longUrlToShort = new Map(); // longUrl -> shortUrl (for deduplication)
    this.counter = 1000000; // Start from 1M to get shorter URLs
    this.customUrls = new Set();
  }

  shorten(longUrl, customShortUrl = null, expiresInDays = null) {
    // Validate URL
    if (!this.isValidURL(longUrl)) {
      throw new Error('Invalid URL');
    }

    // Check if already shortened
    if (this.longUrlToShort.has(longUrl)) {
      const existingShort = this.longUrlToShort.get(longUrl);
      return `${this.baseUrl}/${existingShort}`;
    }

    let shortUrl;

    if (customShortUrl) {
      // Custom URL
      if (this.mappings.has(customShortUrl) || this.customUrls.has(customShortUrl)) {
        throw new Error('Custom URL already exists');
      }
      shortUrl = customShortUrl;
      this.customUrls.add(customShortUrl);
    } else {
      // Generate short URL
      shortUrl = this.encoder.encode(this.counter++);
    }

    // Calculate expiration
    let expiresAt = null;
    if (expiresInDays) {
      expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + expiresInDays);
    }

    // Create mapping
    const mapping = new URLMapping(shortUrl, longUrl, null, expiresAt);
    this.mappings.set(shortUrl, mapping);
    this.longUrlToShort.set(longUrl, shortUrl);

    return `${this.baseUrl}/${shortUrl}`;
  }

  expand(shortUrl) {
    const mapping = this.mappings.get(shortUrl);

    if (!mapping) {
      throw new Error('Short URL not found');
    }

    if (mapping.isExpired()) {
      this.mappings.delete(shortUrl);
      this.longUrlToShort.delete(mapping.getLongUrl());
      throw new Error('Short URL has expired');
    }

    return mapping.getLongUrl();
  }

  redirect(shortUrl, ipAddress, userAgent) {
    const mapping = this.mappings.get(shortUrl);

    if (!mapping) {
      throw new Error('Short URL not found');
    }

    if (mapping.isExpired()) {
      this.mappings.delete(shortUrl);
      this.longUrlToShort.delete(mapping.getLongUrl());
      throw new Error('Short URL has expired');
    }

    // Track click
    mapping.addClick(ipAddress, userAgent);

    return mapping.getLongUrl();
  }

  getStatistics(shortUrl) {
    const mapping = this.mappings.get(shortUrl);
    if (!mapping) {
      throw new Error('Short URL not found');
    }
    return mapping.getStatistics();
  }

  deleteUrl(shortUrl) {
    const mapping = this.mappings.get(shortUrl);
    if (!mapping) {
      throw new Error('Short URL not found');
    }

    this.mappings.delete(shortUrl);
    this.longUrlToShort.delete(mapping.getLongUrl());
    if (this.customUrls.has(shortUrl)) {
      this.customUrls.delete(shortUrl);
    }
  }

  isValidURL(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }
}

// ============================================
// 4. USER MANAGEMENT (Optional)
// ============================================

class User {
  constructor(userId, email) {
    this.userId = userId;
    this.email = email;
    this.urls = [];
  }

  addUrl(shortUrl) {
    this.urls.push(shortUrl);
  }

  getUrls() {
    return this.urls;
  }
}

class URLShortenerWithUsers extends URLShortener {
  constructor(baseUrl) {
    super(baseUrl);
    this.users = new Map(); // userId -> User
  }

  registerUser(userId, email) {
    const user = new User(userId, email);
    this.users.set(userId, user);
    return user;
  }

  shortenForUser(userId, longUrl, customShortUrl = null, expiresInDays = null) {
    const user = this.users.get(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const shortUrl = this.shorten(longUrl, customShortUrl, expiresInDays);
    const shortCode = shortUrl.split('/').pop();
    
    // Update mapping with user
    const mapping = this.mappings.get(shortCode);
    mapping.userId = userId;
    
    user.addUrl(shortCode);
    
    return shortUrl;
  }

  getUserUrls(userId) {
    const user = this.users.get(userId);
    if (!user) {
      throw new Error('User not found');
    }
    return user.getUrls().map(shortCode => {
      const mapping = this.mappings.get(shortCode);
      return {
        shortUrl: `${this.baseUrl}/${shortCode}`,
        longUrl: mapping.getLongUrl(),
        clickCount: mapping.getClickCount(),
        createdAt: mapping.createdAt
      };
    });
  }
}

// ============================================
// 5. USAGE EXAMPLE
// ============================================

// Basic usage
const shortener = new URLShortener('http://short.ly');

const longUrl = 'https://www.example.com/very/long/url/with/many/segments';
const shortUrl = shortener.shorten(longUrl);
console.log(`Short URL: ${shortUrl}`);

// Redirect
const originalUrl = shortener.redirect(shortUrl.split('/').pop(), '192.168.1.1', 'Chrome');
console.log(`Redirecting to: ${originalUrl}`);

// Get statistics
const stats = shortener.getStatistics(shortUrl.split('/').pop());
console.log('Statistics:', stats);

// Custom URL
const customUrl = shortener.shorten('https://example.com', 'my-link');
console.log(`Custom URL: ${customUrl}`);

// With expiration
const expiringUrl = shortener.shorten('https://example.com', null, 7); // Expires in 7 days
console.log(`Expiring URL: ${expiringUrl}`);

// With users
const userShortener = new URLShortenerWithUsers('http://short.ly');
const user = userShortener.registerUser(1, 'user@example.com');
const userShortUrl = userShortener.shortenForUser(1, 'https://example.com', 'my-custom');
console.log(`User short URL: ${userShortUrl}`);

// ============================================
// SUMMARY
// ============================================

/**
 * KEY COMPONENTS:
 * 
 * 1. URLMapping: Stores short-long URL mapping
 * 2. URLEncoder: Base62 encoding for short URLs
 * 3. URLShortener: Main service
 * 4. User: Optional user management
 * 
 * DESIGN DECISIONS:
 * - Base62 encoding for short URLs
 * - Counter-based generation
 * - Click tracking
 * - Expiration support
 * - Custom URL support
 * - Deduplication (same long URL = same short URL)
 * 
 * ALGORITHMS:
 * - Base62 encoding/decoding
 * - Counter increment for unique IDs
 * - Expiration checking
 */

export {
  URLMapping,
  URLEncoder,
  URLShortener,
  User,
  URLShortenerWithUsers
};
