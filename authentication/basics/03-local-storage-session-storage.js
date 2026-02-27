/**
 * ============================================
 * LOCAL STORAGE & SESSION STORAGE
 * ============================================
 * 
 * 1. What is Local Storage?
 * 2. What is Session Storage?
 * 3. Differences between them
 * 4. How to use them
 * 5. Where they are stored
 * 6. Security considerations
 * 7. When to use each
 */

// ============================================
// 1. WHAT IS LOCAL STORAGE?
// ============================================

/**
 * LOCAL STORAGE DEFINITION:
 * 
 * Local Storage is a web storage API that allows you to store
 * data in the browser that persists even after the browser is closed.
 * 
 * Characteristics:
 * - Persistent (survives browser restart)
 * - Domain-specific
 * - 5-10MB storage limit
 * - Only stores strings
 * - Accessible via JavaScript
 * - Not sent automatically with requests
 */

/**
 * STORAGE LOCATION:
 * 
 * Browser Storage Paths:
 * - Chrome: ~/Library/Application Support/Google/Chrome/Default/Local Storage
 * - Firefox: ~/Library/Application Support/Firefox/Profiles/*/webappsstore.sqlite
 * - Safari: ~/Library/Safari/LocalStorage
 * 
 * Format: SQLite database or JSON files
 */

// ============================================
// 2. WHAT IS SESSION STORAGE?
// ============================================

/**
 * SESSION STORAGE DEFINITION:
 * 
 * Session Storage is similar to Local Storage but data is cleared
 * when the browser tab/window is closed.
 * 
 * Characteristics:
 * - Temporary (cleared on tab close)
 * - Tab-specific
 * - 5-10MB storage limit
 * - Only stores strings
 * - Accessible via JavaScript
 * - Not sent automatically with requests
 */

// ============================================
// 3. DIFFERENCES
// ============================================

/**
 * LOCAL STORAGE vs SESSION STORAGE:
 * 
 * ┌──────────────────┬──────────────────┬──────────────────┐
 * │ Feature         │ Local Storage    │ Session Storage  │
 * ├──────────────────┼──────────────────┼──────────────────┤
 * │ Persistence     │ Survives restart │ Cleared on close │
 * │ Scope           │ Domain-wide       │ Tab-specific     │
 * │ Size Limit      │ 5-10MB           │ 5-10MB           │
 * │ Data Type       │ Strings only     │ Strings only     │
 * │ Access          │ JavaScript        │ JavaScript       │
 * │ Auto-sent       │ No                │ No               │
 * │ Shared          │ Across tabs       │ Per tab          │
 * └──────────────────┴──────────────────┴──────────────────┘
 */

// ============================================
// 4. HOW TO USE LOCAL STORAGE
// ============================================

/**
 * LOCAL STORAGE API:
 */

// Set item
localStorage.setItem('username', 'john');
localStorage.setItem('token', 'abc123');

// Get item
const username = localStorage.getItem('username');
const token = localStorage.getItem('token');

// Remove item
localStorage.removeItem('username');

// Clear all
localStorage.clear();

// Get key by index
const key = localStorage.key(0);

// Get length
const length = localStorage.length;

// Check if key exists
if (localStorage.getItem('token')) {
  console.log('Token exists');
}

// Store objects (must stringify)
const user = { id: 1, name: 'John' };
localStorage.setItem('user', JSON.stringify(user));

// Retrieve objects (must parse)
const storedUser = JSON.parse(localStorage.getItem('user'));

// ============================================
// 5. HOW TO USE SESSION STORAGE
// ============================================

/**
 * SESSION STORAGE API:
 * 
 * Same API as Local Storage, but uses sessionStorage object
 */

// Set item
sessionStorage.setItem('sessionId', 'abc123');
sessionStorage.setItem('tempData', 'value');

// Get item
const sessionId = sessionStorage.getItem('sessionId');

// Remove item
sessionStorage.removeItem('sessionId');

// Clear all
sessionStorage.clear();

// Store objects
sessionStorage.setItem('user', JSON.stringify({ id: 1, name: 'John' }));

// ============================================
// 6. AUTHENTICATION WITH LOCAL STORAGE
// ============================================

/**
 * STORING TOKENS IN LOCAL STORAGE
 */

// Client-side: Store token after login
// fetch('/api/login', {
//   method: 'POST',
//   body: JSON.stringify({ email, password })
// })
// .then(res => res.json())
// .then(data => {
//   // Store token
//   localStorage.setItem('token', data.token);
//   localStorage.setItem('user', JSON.stringify(data.user));
// });

// Client-side: Use token in requests
// const token = localStorage.getItem('token');
// 
// fetch('/api/profile', {
//   headers: {
//     'Authorization': `Bearer ${token}`
//   }
// })
// .then(res => res.json())
// .then(data => console.log(data));

// Client-side: Logout (clear storage)
// localStorage.removeItem('token');
// localStorage.removeItem('user');

// ============================================
// 7. WHERE TO STORE AUTHENTICATION DATA
// ============================================

/**
 * STORAGE OPTIONS COMPARISON:
 * 
 * 1. Local Storage
 *    ✅ Persistent
 *    ✅ Large capacity
 *    ❌ Accessible to XSS
 *    ❌ Not sent automatically
 *    Use for: User preferences, non-sensitive data
 * 
 * 2. Session Storage
 *    ✅ Tab-specific
 *    ✅ Auto-cleared
 *    ❌ Accessible to XSS
 *    ❌ Not sent automatically
 *    Use for: Temporary data, tab-specific state
 * 
 * 3. Cookies
 *    ✅ Sent automatically
 *    ✅ HttpOnly option (XSS protection)
 *    ✅ Secure option
 *    ❌ Limited size (4KB)
 *    Use for: Session IDs, authentication tokens
 * 
 * 4. Memory (JavaScript variables)
 *    ✅ Fastest
 *    ✅ Most secure
 *    ❌ Lost on refresh
 *    Use for: Temporary tokens, sensitive data
 */

/**
 * RECOMMENDATIONS:
 * 
 * For Authentication Tokens:
 * - Option 1: HttpOnly Cookies (most secure)
 * - Option 2: Memory (if SPA, refresh token in httpOnly cookie)
 * - Option 3: Local Storage (if you must, use with caution)
 * 
 * For User Preferences:
 * - Local Storage (safe for non-sensitive data)
 * 
 * For Temporary Data:
 * - Session Storage or Memory
 */

// ============================================
// 8. SECURITY CONSIDERATIONS
// ============================================

/**
 * SECURITY ISSUES WITH LOCAL/SESSION STORAGE:
 * 
 * 1. XSS (Cross-Site Scripting)
 *    - JavaScript can access storage
 *    - Malicious scripts can steal tokens
 *    - Solution: Use HttpOnly cookies instead
 * 
 * 2. No Automatic Expiration
 *    - Tokens persist until manually removed
 *    - Solution: Implement token expiration check
 * 
 * 3. No Secure Flag
 *    - Not automatically HTTPS-only
 *    - Solution: Use secure cookies
 * 
 * 4. Accessible to All Scripts
 *    - Any script on page can access
 *    - Solution: Use HttpOnly cookies
 */

// Secure token storage example
class SecureTokenStorage {
  // Store in memory (most secure)
  static storeInMemory(token) {
    window.__token = token; // In memory
    // Lost on page refresh, but most secure
  }
  
  // Store in httpOnly cookie (recommended)
  // Server sets cookie with httpOnly flag
  // Client cannot access via JavaScript
  
  // Store in localStorage (less secure, but common)
  static storeInLocalStorage(token) {
    localStorage.setItem('token', token);
    // Accessible to XSS, but convenient
  }
  
  // Hybrid approach (recommended for SPAs)
  static storeHybrid(accessToken, refreshToken) {
    // Access token in memory (short-lived)
    window.__accessToken = accessToken;
    
    // Refresh token in httpOnly cookie (long-lived)
    // Set by server: res.cookie('refreshToken', token, { httpOnly: true });
  }
}

// ============================================
// 9. PRACTICAL EXAMPLES
// ============================================

/**
 * COMPLETE AUTHENTICATION FLOW WITH STORAGE
 */

// Client-side authentication service
class AuthService {
  // Login
  static async login(email, password) {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    
    if (data.token) {
      // Store token
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      // Store in memory for quick access
      window.__token = data.token;
    }
    
    return data;
  }
  
  // Get token
  static getToken() {
    // Try memory first (fastest)
    if (window.__token) {
      return window.__token;
    }
    
    // Fallback to localStorage
    return localStorage.getItem('token');
  }
  
  // Check if authenticated
  static isAuthenticated() {
    return !!this.getToken();
  }
  
  // Logout
  static logout() {
    // Clear memory
    window.__token = null;
    
    // Clear localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Clear sessionStorage
    sessionStorage.clear();
  }
  
  // Make authenticated request
  static async authenticatedFetch(url, options = {}) {
    const token = this.getToken();
    
    if (!token) {
      throw new Error('Not authenticated');
    }
    
    return fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        'Authorization': `Bearer ${token}`
      }
    });
  }
}

// Usage
// AuthService.login('user@example.com', 'password');
// AuthService.authenticatedFetch('/api/profile');

// ============================================
// 10. BEST PRACTICES
// ============================================

/**
 * STORAGE BEST PRACTICES:
 * 
 * 1. Don't store sensitive data in localStorage
 *    - Tokens can be stolen via XSS
 *    - Use httpOnly cookies instead
 * 
 * 2. Implement token expiration
 *    - Check token expiry
 *    - Refresh expired tokens
 * 
 * 3. Use memory for sensitive data
 *    - Most secure
 *    - Lost on refresh (acceptable for access tokens)
 * 
 * 4. Use localStorage for preferences
 *    - Safe for non-sensitive data
 *    - User settings, theme, language
 * 
 * 5. Use sessionStorage for temporary data
 *    - Tab-specific state
 *    - Form data, temporary selections
 * 
 * 6. Always validate on server
 *    - Never trust client-side storage
 *    - Always verify tokens on server
 */

// ============================================
// SUMMARY
// ============================================

/**
 * LOCAL & SESSION STORAGE SUMMARY:
 * 
 * 1. Local Storage: Persistent, domain-wide
 * 2. Session Storage: Temporary, tab-specific
 * 3. API: setItem, getItem, removeItem, clear
 * 4. Storage: Browser storage files
 * 5. Security: Vulnerable to XSS
 * 6. Use: Preferences, temporary data
 * 7. Avoid: Sensitive tokens (use httpOnly cookies)
 * 8. Best Practice: Memory for tokens, localStorage for preferences
 */