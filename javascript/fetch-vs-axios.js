/**
 * ============================================
 * FETCH vs AXIOS - Complete Deep Dive Guide
 * ============================================
 * 
 * A comprehensive comparison and guide covering everything from basics
 * to advanced topics for both Fetch API and Axios library.
 */

// ============================================
// PART 1: FETCH API - BASICS
// ============================================

/**
 * WHAT IS FETCH?
 * 
 * Fetch is a modern browser API (and Node.js global) that provides
 * an interface for fetching resources across the network.
 * 
 * - Built into modern browsers (no installation needed)
 * - Promise-based API
 * - More powerful and flexible than XMLHttpRequest
 * - Returns a Promise that resolves to a Response object
 */

console.log('=== FETCH API - BASICS ===\n');

// Basic Fetch Syntax
// fetch(url, options)
// Returns: Promise<Response>

// ============================================
// 1. SIMPLE GET REQUEST
// ============================================

console.log('--- Simple GET Request ---');

// Basic fetch call
fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then(response => {
    // Response object contains status, headers, body, etc.
    console.log('Status:', response.status);
    console.log('OK:', response.ok); // true if status 200-299
    console.log('Headers:', response.headers);
    
    // Parse JSON response
    return response.json();
  })
  .then(data => {
    console.log('Data:', data);
  })
  .catch(error => {
    console.error('Error:', error);
  });

// Using async/await (more readable)
async function fetchData() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('Fetched data:', data);
    return data;
  } catch (error) {
    console.error('Fetch error:', error);
  }
}

// ============================================
// 2. FETCH RESPONSE METHODS
// ============================================

console.log('\n--- Response Methods ---');

async function demonstrateResponseMethods() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
  
  // Different ways to read response body
  // Note: You can only read the body once!
  
  // .json() - Parse as JSON
  const jsonData = await response.json();
  
  // .text() - Get as text
  // const textData = await response.text();
  
  // .blob() - Get as Blob
  // const blobData = await response.blob();
  
  // .arrayBuffer() - Get as ArrayBuffer
  // const bufferData = await response.arrayBuffer();
  
  // .formData() - Parse as FormData
  // const formData = await response.formData();
  
  console.log('JSON Data:', jsonData);
}

// ============================================
// 3. FETCH WITH OPTIONS
// ============================================

console.log('\n--- Fetch with Options ---');

// Fetch options object structure
const fetchOptions = {
  method: 'GET', // GET, POST, PUT, DELETE, PATCH, etc.
  headers: {
    'Content-Type': 'application/json',
    // Custom headers
    'Authorization': 'Bearer token123',
    'X-Custom-Header': 'value'
  },
  body: JSON.stringify({}), // Request body (for POST, PUT, etc.)
  mode: 'cors', // cors, no-cors, same-origin
  cache: 'default', // default, no-cache, reload, force-cache, only-if-cached
  credentials: 'same-origin', // omit, same-origin, include
  redirect: 'follow', // follow, error, manual
  referrer: 'client', // no-referrer, client, or a URL
  referrerPolicy: 'no-referrer-when-downgrade',
  integrity: '', // Subresource Integrity hash
  keepalive: false, // Keep request alive after page unload
  signal: null // AbortSignal for cancellation
};

// ============================================
// 4. CRUD OPERATIONS WITH FETCH
// ============================================

console.log('\n--- CRUD Operations with Fetch ---');

// ============================================
// GET REQUEST - Read Data
// ============================================

async function fetchGetRequest() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
      method: 'GET', // Default, can be omitted
      headers: {
        'Content-Type': 'application/json',
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('GET Response:', data);
    return data;
  } catch (error) {
    console.error('GET Error:', error);
  }
}

// GET with query parameters
async function fetchGetWithQuery() {
  const params = new URLSearchParams({
    userId: '1',
    _limit: '5'
  });
  
  const url = `https://jsonplaceholder.typicode.com/posts?${params}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log('GET with Query:', data);
    return data;
  } catch (error) {
    console.error('GET Query Error:', error);
  }
}

// ============================================
// POST REQUEST - Create Data
// ============================================

async function fetchPostRequest() {
  const newPost = {
    title: 'New Post',
    body: 'This is a new post',
    userId: 1
  };
  
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Add custom headers
        'Authorization': 'Bearer your-token-here'
      },
      body: JSON.stringify(newPost)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('POST Response:', data);
    return data;
  } catch (error) {
    console.error('POST Error:', error);
  }
}

// POST with FormData
async function fetchPostFormData() {
  const formData = new FormData();
  formData.append('title', 'New Post');
  formData.append('body', 'Post body');
  formData.append('userId', '1');
  
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      // Don't set Content-Type header - browser sets it automatically with boundary
      body: formData
    });
    
    const data = await response.json();
    console.log('POST FormData Response:', data);
    return data;
  } catch (error) {
    console.error('POST FormData Error:', error);
  }
}

// ============================================
// PUT REQUEST - Update/Replace Data
// ============================================

async function fetchPutRequest() {
  const updatedPost = {
    id: 1,
    title: 'Updated Post',
    body: 'This post has been updated',
    userId: 1
  };
  
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedPost)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('PUT Response:', data);
    return data;
  } catch (error) {
    console.error('PUT Error:', error);
  }
}

// ============================================
// PATCH REQUEST - Partial Update
// ============================================

async function fetchPatchRequest() {
  const partialUpdate = {
    title: 'Partially Updated Post'
    // Only update title, leave other fields unchanged
  };
  
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(partialUpdate)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('PATCH Response:', data);
    return data;
  } catch (error) {
    console.error('PATCH Error:', error);
  }
}

// ============================================
// DELETE REQUEST - Delete Data
// ============================================

async function fetchDeleteRequest() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    // DELETE usually returns 204 No Content or 200 OK
    if (response.status === 204) {
      console.log('DELETE Success: Resource deleted (204 No Content)');
      return null;
    }
    
    const data = await response.json();
    console.log('DELETE Response:', data);
    return data;
  } catch (error) {
    console.error('DELETE Error:', error);
  }
}

// ============================================
// 5. FETCH HEADERS - SETTING AND READING
// ============================================

console.log('\n--- Fetch Headers ---');

// Setting Headers in Request
async function fetchWithCustomHeaders() {
  const headers = new Headers();
  headers.append('Content-Type', 'application/json');
  headers.append('Authorization', 'Bearer token123');
  headers.append('X-Custom-Header', 'custom-value');
  headers.append('Accept', 'application/json');
  
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
      method: 'GET',
      headers: headers
    });
    
    // Reading Response Headers
    console.log('Content-Type:', response.headers.get('Content-Type'));
    console.log('All Headers:');
    response.headers.forEach((value, key) => {
      console.log(`${key}: ${value}`);
    });
    
    // Check if header exists
    if (response.headers.has('Content-Type')) {
      console.log('Content-Type header exists');
    }
    
    // Get all headers as object
    const headersObject = {};
    response.headers.forEach((value, key) => {
      headersObject[key] = value;
    });
    console.log('Headers Object:', headersObject);
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Headers Error:', error);
  }
}

// Headers object (alternative syntax)
async function fetchWithHeadersObject() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer token123',
        'X-API-Key': 'your-api-key',
        'Accept': 'application/json, text/plain, */*'
      }
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
}

// ============================================
// 6. PASSING DATA THROUGH FETCH
// ============================================

console.log('\n--- Passing Data Through Fetch ---');

// JSON Data
async function fetchWithJSONData() {
  const jsonData = {
    name: 'John Doe',
    email: 'john@example.com',
    age: 30
  };
  
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(jsonData)
  });
  
  return await response.json();
}

// URL-encoded Data
async function fetchWithURLEncodedData() {
  const urlEncodedData = new URLSearchParams();
  urlEncodedData.append('name', 'John Doe');
  urlEncodedData.append('email', 'john@example.com');
  urlEncodedData.append('age', '30');
  
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: urlEncodedData.toString()
  });
  
  return await response.json();
}

// FormData (multipart/form-data)
async function fetchWithFormData() {
  const formData = new FormData();
  formData.append('name', 'John Doe');
  formData.append('email', 'john@example.com');
  formData.append('file', new Blob(['file content'], { type: 'text/plain' }), 'file.txt');
  
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    // Don't set Content-Type - browser sets it automatically with boundary
    body: formData
  });
  
  return await response.json();
}

// Blob Data
async function fetchWithBlobData() {
  const blob = new Blob(['Hello, World!'], { type: 'text/plain' });
  
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain'
    },
    body: blob
  });
  
  return await response.json();
}

// ArrayBuffer Data
async function fetchWithArrayBuffer() {
  const buffer = new ArrayBuffer(8);
  const view = new Int32Array(buffer);
  view[0] = 42;
  
  const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/octet-stream'
    },
    body: buffer
  });
  
  return await response.json();
}

// ============================================
// 7. FETCH ERROR HANDLING
// ============================================

console.log('\n--- Fetch Error Handling ---');

// Important: Fetch only rejects on network errors, not HTTP errors!
async function fetchErrorHandling() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/999999');
    
    // Check if response is ok (status 200-299)
    if (!response.ok) {
      // Handle HTTP errors (404, 500, etc.)
      if (response.status === 404) {
        throw new Error('Resource not found');
      } else if (response.status >= 500) {
        throw new Error('Server error');
      } else {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    // Handle network errors or HTTP errors
    if (error.name === 'TypeError') {
      console.error('Network error:', error.message);
    } else {
      console.error('HTTP error:', error.message);
    }
    throw error;
  }
}

// Better error handling utility
async function fetchWithBetterErrorHandling(url, options = {}) {
  try {
    const response = await fetch(url, options);
    
    // Check response status
    if (!response.ok) {
      const errorText = await response.text();
      let errorData;
      
      try {
        errorData = JSON.parse(errorText);
      } catch {
        errorData = { message: errorText };
      }
      
      const error = new Error(errorData.message || `HTTP ${response.status}`);
      error.status = response.status;
      error.statusText = response.statusText;
      error.data = errorData;
      throw error;
    }
    
    const contentType = response.headers.get('content-type');
    let data;
    
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      data = await response.text();
    }
    
    return { data, status: response.status, headers: response.headers };
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Network error: Unable to connect to server');
    }
    throw error;
  }
}

// ============================================
// 8. FETCH CANCELLATION (AbortController)
// ============================================

console.log('\n--- Fetch Cancellation ---');

async function fetchWithCancellation() {
  // Create AbortController
  const controller = new AbortController();
  const signal = controller.signal;
  
  // Start fetch request
  const fetchPromise = fetch('https://jsonplaceholder.typicode.com/posts/1', {
    signal: signal
  });
  
  // Cancel request after 100ms (example)
  setTimeout(() => {
    controller.abort();
    console.log('Request cancelled');
  }, 100);
  
  try {
    const response = await fetchPromise;
    const data = await response.json();
    return data;
  } catch (error) {
    if (error.name === 'AbortError') {
      console.error('Request was aborted');
    } else {
      console.error('Fetch error:', error);
    }
    throw error;
  }
}

// Reusable cancellation utility
function createCancellableFetch() {
  const controller = new AbortController();
  
  return {
    fetch: (url, options = {}) => {
      return fetch(url, {
        ...options,
        signal: controller.signal
      });
    },
    cancel: () => {
      controller.abort();
    },
    signal: controller.signal
  };
}

// Usage
const cancellable = createCancellableFetch();
cancellable.fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then(response => response.json())
  .then(data => console.log('Data:', data))
  .catch(error => {
    if (error.name === 'AbortError') {
      console.log('Request cancelled');
    }
  });

// Cancel after 1 second
setTimeout(() => {
  cancellable.cancel();
}, 1000);

// ============================================
// 9. FETCH ADVANCED FEATURES
// ============================================

console.log('\n--- Fetch Advanced Features ---');

// Request/Response cloning
async function fetchWithCloning() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
  
  // Clone response to read it multiple times
  const clone1 = response.clone();
  const clone2 = response.clone();
  
  const data1 = await clone1.json();
  const data2 = await clone2.text();
  
  console.log('Cloned JSON:', data1);
  console.log('Cloned Text:', data2);
}

// Fetch with credentials (cookies)
async function fetchWithCredentials() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
    credentials: 'include', // Include cookies in request
    // credentials: 'same-origin', // Only for same-origin requests
    // credentials: 'omit' // Don't send cookies (default)
  });
  
  return await response.json();
}

// Fetch with cache control
async function fetchWithCacheControl() {
  // Force fresh request
  const freshResponse = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
    cache: 'no-cache'
  });
  
  // Use cache if available
  const cachedResponse = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
    cache: 'force-cache'
  });
  
  // Revalidate cache
  const revalidateResponse = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
    cache: 'reload'
  });
  
  return await freshResponse.json();
}

// Fetch with timeout (using AbortController)
async function fetchWithTimeout(url, timeout = 5000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(url, {
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    return await response.json();
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new Error('Request timeout');
    }
    throw error;
  }
}

// Fetch with retry logic
async function fetchWithRetry(url, options = {}, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, options);
      if (response.ok) {
        return await response.json();
      }
      throw new Error(`HTTP ${response.status}`);
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1))); // Exponential backoff
    }
  }
}

// ============================================
// PART 2: AXIOS - BASICS
// ============================================

/**
 * WHAT IS AXIOS?
 * 
 * Axios is a popular, promise-based HTTP client for JavaScript that can be used
 * in both browser and Node.js environments.
 * 
 * Key Features:
 * - Promise-based API
 * - Request/Response interceptors
 * - Automatic JSON data transformation
 * - Request cancellation
 * - Better error handling
 * - Support for upload progress
 * - Built-in XSRF protection
 * - Works in both browser and Node.js
 */

console.log('\n\n=== AXIOS - BASICS ===\n');

// ============================================
// 1. INSTALLING AXIOS
// ============================================

console.log('--- Installing Axios ---');

/**
 * PACKAGE MANAGER (npm/yarn/pnpm)
 * 
 * npm install axios
 * yarn add axios
 * pnpm add axios
 * 
 * For Node.js:
 * const axios = require('axios');
 * 
 * For ES6 modules:
 * import axios from 'axios';
 */

/**
 * CDN (Browser)
 * 
 * <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
 * 
 * Or using ES6 modules:
 * <script type="module">
 *   import axios from 'https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js';
 * </script>
 */

// Note: For this file, we'll assume axios is installed
// In real usage, you would import it:
// const axios = require('axios'); // CommonJS
// import axios from 'axios'; // ES6

// ============================================
// 2. BROWSER SUPPORT
// ============================================

console.log('--- Browser Support ---');

/**
 * Axios supports all modern browsers:
 * - Chrome (latest)
 * - Firefox (latest)
 * - Safari (latest)
 * - Edge (latest)
 * - Internet Explorer 11+ (with polyfills)
 * 
 * For older browsers, you may need polyfills for:
 * - Promise
 * - Object.assign
 * - Array.from
 */

// ============================================
// 3. BASIC AXIOS USAGE
// ============================================

console.log('--- Basic Axios Usage ---');

// Simple GET request
// axios.get('https://jsonplaceholder.typicode.com/posts/1')
//   .then(response => {
//     console.log('Response:', response.data);
//     console.log('Status:', response.status);
//     console.log('Headers:', response.headers);
//   })
//   .catch(error => {
//     console.error('Error:', error);
//   });

// Using async/await
async function axiosBasicGet() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
    console.log('Data:', response.data);
    console.log('Status:', response.status);
    console.log('Status Text:', response.statusText);
    console.log('Headers:', response.headers);
    console.log('Config:', response.config);
    return response.data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

// ============================================
// 4. AXIOS API - REQUEST METHOD ALIASES
// ============================================

console.log('\n--- Axios Request Method Aliases ---');

/**
 * Axios provides convenient aliases for common HTTP methods:
 * 
 * axios.request(config)
 * axios.get(url[, config])
 * axios.delete(url[, config])
 * axios.head(url[, config])
 * axios.options(url[, config])
 * axios.post(url[, data[, config]])
 * axios.put(url[, data[, config]])
 * axios.patch(url[, data[, config]])
 */

// GET request
async function axiosGet() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
    return response.data;
  } catch (error) {
    console.error('GET Error:', error);
  }
}

// GET with query parameters
async function axiosGetWithParams() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
      params: {
        userId: 1,
        _limit: 5
      }
    });
    return response.data;
  } catch (error) {
    console.error('GET Params Error:', error);
  }
}

// POST request
async function axiosPost() {
  try {
    const response = await axios.post('https://jsonplaceholder.typicode.com/posts', {
      title: 'New Post',
      body: 'Post body',
      userId: 1
    });
    return response.data;
  } catch (error) {
    console.error('POST Error:', error);
  }
}

// PUT request
async function axiosPut() {
  try {
    const response = await axios.put('https://jsonplaceholder.typicode.com/posts/1', {
      id: 1,
      title: 'Updated Post',
      body: 'Updated body',
      userId: 1
    });
    return response.data;
  } catch (error) {
    console.error('PUT Error:', error);
  }
}

// PATCH request
async function axiosPatch() {
  try {
    const response = await axios.patch('https://jsonplaceholder.typicode.com/posts/1', {
      title: 'Partially Updated Post'
    });
    return response.data;
  } catch (error) {
    console.error('PATCH Error:', error);
  }
}

// DELETE request
async function axiosDelete() {
  try {
    const response = await axios.delete('https://jsonplaceholder.typicode.com/posts/1');
    return response.data;
  } catch (error) {
    console.error('DELETE Error:', error);
  }
}

// Generic request method
async function axiosRequest() {
  try {
    const response = await axios.request({
      method: 'GET',
      url: 'https://jsonplaceholder.typicode.com/posts/1',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Request Error:', error);
  }
}

// ============================================
// 5. AXIOS REQUEST CONFIG
// ============================================

console.log('\n--- Axios Request Config ---');

/**
 * Request Config Object Structure:
 * 
 * {
 *   url: '/user',                    // Request URL
 *   method: 'get',                   // Request method (default: 'get')
 *   baseURL: 'https://api.example.com', // Base URL
 *   transformRequest: [function],     // Transform request data
 *   transformResponse: [function],    // Transform response data
 *   headers: {},                      // Custom headers
 *   params: {},                        // URL parameters
 *   paramsSerializer: function,       // Serialize params
 *   data: {},                         // Request body
 *   timeout: 1000,                    // Request timeout in ms
 *   withCredentials: false,           // Send cookies
 *   adapter: function,                // Custom adapter
 *   auth: {                           // HTTP Basic Auth
 *     username: 'user',
 *     password: 'pass'
 *   },
 *   responseType: 'json',             // Response type
 *   responseEncoding: 'utf8',         // Response encoding
 *   xsrfCookieName: 'XSRF-TOKEN',     // XSRF cookie name
 *   xsrfHeaderName: 'X-XSRF-TOKEN',   // XSRF header name
 *   onUploadProgress: function,       // Upload progress handler
 *   onDownloadProgress: function,     // Download progress handler
 *   maxContentLength: 2000,           // Max content length
 *   maxBodyLength: 2000,              // Max body length
 *   validateStatus: function,         // Validate status code
 *   maxRedirects: 5,                  // Max redirects
 *   socketPath: null,                 // Unix socket path
 *   httpAgent: null,                  // Node.js http agent
 *   httpsAgent: null,                 // Node.js https agent
 *   proxy: {},                        // Proxy config
 *   cancelToken: null,                // Cancel token (deprecated)
 *   signal: null,                     // AbortSignal
 *   decompress: true,                 // Decompress response
 *   transitional: {}                   // Transitional options
 * }
 */

// Example with full config
async function axiosWithFullConfig() {
  try {
    const response = await axios({
      method: 'POST',
      url: '/posts',
      baseURL: 'https://jsonplaceholder.typicode.com',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer token123',
        'X-Custom-Header': 'value'
      },
      params: {
        userId: 1
      },
      data: {
        title: 'New Post',
        body: 'Post body',
        userId: 1
      },
      timeout: 5000,
      withCredentials: true,
      responseType: 'json',
      validateStatus: function (status) {
        return status >= 200 && status < 300; // Default
      },
      onUploadProgress: function (progressEvent) {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        console.log('Upload Progress:', percentCompleted + '%');
      },
      onDownloadProgress: function (progressEvent) {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        console.log('Download Progress:', percentCompleted + '%');
      }
    });
    return response.data;
  } catch (error) {
    console.error('Config Error:', error);
  }
}

// ============================================
// 6. AXIOS RESPONSE SCHEMA
// ============================================

console.log('\n--- Axios Response Schema ---');

/**
 * Response Object Structure:
 * 
 * {
 *   data: {},              // Response body (parsed)
 *   status: 200,           // HTTP status code
 *   statusText: 'OK',      // HTTP status text
 *   headers: {},            // Response headers
 *   config: {},            // Request config
 *   request: {}            // Request object
 * }
 */

async function axiosResponseSchema() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
    
    console.log('Response Data:', response.data);        // Parsed response body
    console.log('Status:', response.status);              // 200
    console.log('Status Text:', response.statusText);     // 'OK'
    console.log('Headers:', response.headers);            // Response headers object
    console.log('Config:', response.config);              // Request configuration
    console.log('Request:', response.request);            // XMLHttpRequest instance
    
    return response;
  } catch (error) {
    // Error object structure
    if (error.response) {
      // Server responded with error status
      console.error('Response Error:', error.response.data);
      console.error('Status:', error.response.status);
      console.error('Headers:', error.response.headers);
    } else if (error.request) {
      // Request made but no response
      console.error('Request Error:', error.request);
    } else {
      // Error setting up request
      console.error('Error:', error.message);
    }
    console.error('Config:', error.config);
  }
}

// ============================================
// 7. CREATING AXIOS INSTANCE
// ============================================

console.log('\n--- Creating Axios Instance ---');

// Create custom instance with default config
const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer default-token'
  }
});

// Use the instance
async function useAxiosInstance() {
  try {
    // Uses baseURL automatically
    const response = await apiClient.get('/posts/1');
    return response.data;
  } catch (error) {
    console.error('Instance Error:', error);
  }
}

// Create multiple instances for different APIs
const authAPI = axios.create({
  baseURL: 'https://api.auth.example.com',
  timeout: 3000
});

const dataAPI = axios.create({
  baseURL: 'https://api.data.example.com',
  timeout: 10000
});

// ============================================
// 8. INSTANCE METHODS
// ============================================

console.log('\n--- Instance Methods ---');

/**
 * Instance has all the same methods as axios:
 * - instance.request(config)
 * - instance.get(url[, config])
 * - instance.delete(url[, config])
 * - instance.head(url[, config])
 * - instance.options(url[, config])
 * - instance.post(url[, data[, config]])
 * - instance.put(url[, data[, config]])
 * - instance.patch(url[, data[, config]])
 * - instance.getUri([config])
 */

// Using instance methods
async function useInstanceMethods() {
  try {
    const getResponse = await apiClient.get('/posts/1');
    const postResponse = await apiClient.post('/posts', {
      title: 'New Post',
      body: 'Body',
      userId: 1
    });
    const putResponse = await apiClient.put('/posts/1', {
      id: 1,
      title: 'Updated',
      body: 'Updated body',
      userId: 1
    });
    const deleteResponse = await apiClient.delete('/posts/1');
    
    return {
      get: getResponse.data,
      post: postResponse.data,
      put: putResponse.data,
      delete: deleteResponse.data
    };
  } catch (error) {
    console.error('Instance Methods Error:', error);
  }
}

// ============================================
// 9. CONFIG DEFAULTS
// ============================================

console.log('\n--- Config Defaults ---');

/**
 * GLOBAL AXIOS DEFAULTS
 * 
 * Set defaults for all axios requests
 */

// Global defaults
axios.defaults.baseURL = 'https://jsonplaceholder.typicode.com';
axios.defaults.timeout = 5000;
axios.defaults.headers.common['Authorization'] = 'Bearer global-token';
axios.defaults.headers.post['Content-Type'] = 'application/json';
axios.defaults.headers.get['Accept'] = 'application/json';

// Now all requests use these defaults
// axios.get('/posts/1') // Uses baseURL automatically

// Reset defaults
// axios.defaults.baseURL = '';

/**
 * CUSTOM INSTANCE DEFAULTS
 * 
 * Set defaults for specific instance
 */
const customInstance = axios.create({
  baseURL: 'https://api.example.com'
});

customInstance.defaults.timeout = 3000;
customInstance.defaults.headers.common['X-API-Key'] = 'api-key-123';

/**
 * CONFIG ORDER OF PRECEDENCE
 * 
 * Config is merged in this order (later overrides earlier):
 * 1. axios.defaults (global defaults)
 * 2. instance.defaults (instance defaults)
 * 3. config parameter (request config)
 */

// Example showing precedence
const precedenceExample = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 5000,
  headers: {
    'Authorization': 'Bearer instance-token'
  }
});

// Request config overrides instance defaults
async function configPrecedence() {
  try {
    const response = await precedenceExample.get('/posts/1', {
      timeout: 10000, // Overrides instance default
      headers: {
        'Authorization': 'Bearer request-token' // Overrides instance default
      }
    });
    return response.data;
  } catch (error) {
    console.error('Precedence Error:', error);
  }
}

// ============================================
// 10. INTERCEPTORS
// ============================================

console.log('\n--- Axios Interceptors ---');

/**
 * REQUEST INTERCEPTORS
 * 
 * Intercept requests before they are sent
 * Useful for: Adding auth tokens, logging, modifying requests
 */

// Add request interceptor
const requestInterceptor = axios.interceptors.request.use(
  function (config) {
    // Do something before request is sent
    console.log('Request sent:', config.method, config.url);
    
    // Add auth token
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Modify request
    config.metadata = { startTime: new Date() };
    
    return config;
  },
  function (error) {
    // Do something with request error
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Remove request interceptor
// axios.interceptors.request.eject(requestInterceptor);

/**
 * RESPONSE INTERCEPTORS
 * 
 * Intercept responses before they are handled
 * Useful for: Error handling, logging, data transformation
 */

// Add response interceptor
const responseInterceptor = axios.interceptors.response.use(
  function (response) {
    // Do something with response data
    console.log('Response received:', response.status);
    
    // Calculate request duration
    if (response.config.metadata) {
      const endTime = new Date();
      const duration = endTime - response.config.metadata.startTime;
      console.log('Request duration:', duration + 'ms');
    }
    
    // Transform response data
    // response.data = transformData(response.data);
    
    return response;
  },
  function (error) {
    // Do something with response error
    console.error('Response Error:', error.response?.status);
    
    // Handle specific error statuses
    if (error.response) {
      switch (error.response.status) {
        case 401:
          // Unauthorized - redirect to login
          console.log('Unauthorized - redirecting to login');
          // window.location.href = '/login';
          break;
        case 403:
          // Forbidden
          console.log('Forbidden - insufficient permissions');
          break;
        case 404:
          // Not found
          console.log('Resource not found');
          break;
        case 500:
          // Server error
          console.log('Server error - please try again later');
          break;
      }
    }
    
    return Promise.reject(error);
  }
);

// Remove response interceptor
// axios.interceptors.response.eject(responseInterceptor);

/**
 * MULTIPLE INTERCEPTORS
 * 
 * You can add multiple interceptors - they execute in order
 */

// First interceptor
axios.interceptors.request.use(config => {
  console.log('Interceptor 1: Adding timestamp');
  config.headers['X-Timestamp'] = new Date().toISOString();
  return config;
});

// Second interceptor
axios.interceptors.request.use(config => {
  console.log('Interceptor 2: Adding request ID');
  config.headers['X-Request-ID'] = Math.random().toString(36).substring(7);
  return config;
});

// Interceptors execute in order: 1 -> 2 -> request

/**
 * INSTANCE INTERCEPTORS
 * 
 * Add interceptors to specific instances
 */
const instanceWithInterceptors = axios.create({
  baseURL: 'https://api.example.com'
});

instanceWithInterceptors.interceptors.request.use(config => {
  config.headers['X-Instance'] = 'custom-instance';
  return config;
});

instanceWithInterceptors.interceptors.response.use(
  response => response,
  error => {
    // Instance-specific error handling
    console.error('Instance error:', error);
    return Promise.reject(error);
  }
);

// ============================================
// 11. ERROR HANDLING
// ============================================

console.log('\n--- Axios Error Handling ---');

/**
 * AXIOS ERROR OBJECT STRUCTURE
 * 
 * {
 *   message: 'Error message',
 *   name: 'Error',
 *   stack: '...',
 *   config: {},              // Request config
 *   code: 'ERR_NETWORK',     // Error code
 *   request: {},             // Request object
 *   response: {              // Only if server responded
 *     data: {},
 *     status: 404,
 *     statusText: 'Not Found',
 *     headers: {},
 *     config: {}
 *   }
 * }
 */

async function axiosErrorHandling() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/999999');
    return response.data;
  } catch (error) {
    // Check error type
    if (error.response) {
      // Server responded with error status (4xx, 5xx)
      console.error('Response Error:', {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data,
        headers: error.response.headers
      });
    } else if (error.request) {
      // Request made but no response received
      console.error('Request Error:', error.request);
    } else {
      // Error setting up request
      console.error('Error:', error.message);
    }
    
    // Error config
    console.error('Config:', error.config);
    
    throw error;
  }
}

// Better error handling utility
function handleAxiosError(error) {
  if (error.response) {
    // Server responded with error
    const { status, data } = error.response;
    
    switch (status) {
      case 400:
        return { message: 'Bad Request', details: data };
      case 401:
        return { message: 'Unauthorized', details: data };
      case 403:
        return { message: 'Forbidden', details: data };
      case 404:
        return { message: 'Not Found', details: data };
      case 422:
        return { message: 'Validation Error', details: data };
      case 500:
        return { message: 'Server Error', details: data };
      default:
        return { message: `HTTP Error ${status}`, details: data };
    }
  } else if (error.request) {
    // No response received
    return { message: 'Network Error - No response from server', details: null };
  } else {
    // Request setup error
    return { message: error.message, details: null };
  }
}

// Usage
async function useErrorHandler() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/999999');
    return response.data;
  } catch (error) {
    const handledError = handleAxiosError(error);
    console.error('Handled Error:', handledError);
    throw handledError;
  }
}

// Global error handler using interceptor
axios.interceptors.response.use(
  response => response,
  error => {
    const handledError = handleAxiosError(error);
    
    // Log error
    console.error('Global Error Handler:', handledError);
    
    // Show user-friendly message
    // showNotification(handledError.message);
    
    return Promise.reject(handledError);
  }
);

// ============================================
// 12. CANCELLATION
// ============================================

console.log('\n--- Axios Cancellation ---');

/**
 * ABORTCONTROLLER (Modern Approach - Recommended)
 * 
 * Uses the standard AbortController API
 */

async function axiosCancellation() {
  // Create AbortController
  const controller = new AbortController();
  
  try {
    // Start request with signal
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1', {
      signal: controller.signal
    });
    return response.data;
  } catch (error) {
    if (axios.isCancel(error)) {
      console.log('Request cancelled:', error.message);
    } else {
      console.error('Request error:', error);
    }
    throw error;
  }
}

// Cancel request
function cancelAxiosRequest() {
  const controller = new AbortController();
  
  const request = axios.get('https://jsonplaceholder.typicode.com/posts/1', {
    signal: controller.signal
  });
  
  // Cancel after 100ms
  setTimeout(() => {
    controller.abort();
    console.log('Request cancelled');
  }, 100);
  
  return request;
}

// Reusable cancellation utility
function createCancellableAxiosRequest() {
  const controller = new AbortController();
  
  return {
    request: (url, config = {}) => {
      return axios.get(url, {
        ...config,
        signal: controller.signal
      });
    },
    cancel: () => {
      controller.abort();
    },
    signal: controller.signal
  };
}

/**
 * CANCELTOKEN (Deprecated - Use AbortController instead)
 * 
 * Old way of cancelling requests (still works but deprecated)
 */

// Deprecated - shown for reference only
function axiosCancellationDeprecated() {
  const CancelToken = axios.CancelToken;
  const source = CancelToken.source();
  
  axios.get('https://jsonplaceholder.typicode.com/posts/1', {
    cancelToken: source.token
  })
    .then(response => {
      console.log('Response:', response.data);
    })
    .catch(error => {
      if (axios.isCancel(error)) {
        console.log('Request cancelled:', error.message);
      }
    });
  
  // Cancel request
  // source.cancel('Operation cancelled by user');
}

// ============================================
// 13. CONCURRENCY
// ============================================

console.log('\n--- Axios Concurrency ---');

/**
 * CONCURRENT REQUESTS
 * 
 * Execute multiple requests simultaneously
 */

// Using Promise.all
async function axiosConcurrentRequests() {
  try {
    const [posts, users, comments] = await Promise.all([
      axios.get('https://jsonplaceholder.typicode.com/posts/1'),
      axios.get('https://jsonplaceholder.typicode.com/users/1'),
      axios.get('https://jsonplaceholder.typicode.com/comments/1')
    ]);
    
    return {
      post: posts.data,
      user: users.data,
      comment: comments.data
    };
  } catch (error) {
    console.error('Concurrent Error:', error);
    throw error;
  }
}

// Using Promise.allSettled (get all results, even if some fail)
async function axiosAllSettled() {
  const results = await Promise.allSettled([
    axios.get('https://jsonplaceholder.typicode.com/posts/1'),
    axios.get('https://jsonplaceholder.typicode.com/posts/999999'), // Will fail
    axios.get('https://jsonplaceholder.typicode.com/users/1')
  ]);
  
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      console.log(`Request ${index} succeeded:`, result.value.data);
    } else {
      console.log(`Request ${index} failed:`, result.reason.message);
    }
  });
  
  return results;
}

// Using axios.all (deprecated - use Promise.all instead)
// axios.all([
//   axios.get('/posts/1'),
//   axios.get('/users/1')
// ]).then(axios.spread((posts, users) => {
//   // Handle both responses
// }));

// ============================================
// 14. USING application/x-www-form-urlencoded
// ============================================

console.log('\n--- application/x-www-form-urlencoded Format ---');

/**
 * URLSEARCHPARAMS
 * 
 * Using URLSearchParams for form-urlencoded data
 */

async function axiosURLSearchParams() {
  const params = new URLSearchParams();
  params.append('title', 'New Post');
  params.append('body', 'Post body');
  params.append('userId', '1');
  
  try {
    const response = await axios.post('https://jsonplaceholder.typicode.com/posts', params, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    return response.data;
  } catch (error) {
    console.error('URLSearchParams Error:', error);
  }
}

/**
 * QUERY STRING
 * 
 * Manual query string creation
 */

async function axiosQueryString() {
  const data = 'title=New Post&body=Post body&userId=1';
  
  try {
    const response = await axios.post('https://jsonplaceholder.typicode.com/posts', data, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Query String Error:', error);
  }
}

/**
 * AUTOMATIC SERIALIZATION (Axios 1.6.0+)
 * 
 * Axios can automatically serialize objects to form-urlencoded
 */

async function axiosAutoSerialization() {
  try {
    const response = await axios.postForm('https://jsonplaceholder.typicode.com/posts', {
      title: 'New Post',
      body: 'Post body',
      userId: 1
    });
    return response.data;
  } catch (error) {
    console.error('Auto Serialization Error:', error);
  }
}

// Or using config
async function axiosAutoSerializationConfig() {
  try {
    const response = await axios.post('https://jsonplaceholder.typicode.com/posts', {
      title: 'New Post',
      body: 'Post body',
      userId: 1
    }, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      transformRequest: [(data, headers) => {
        // Axios will automatically serialize if Content-Type is set
        return new URLSearchParams(data).toString();
      }]
    });
    return response.data;
  } catch (error) {
    console.error('Config Serialization Error:', error);
  }
}

// ============================================
// 15. USING multipart/form-data
// ============================================

console.log('\n--- multipart/form-data Format ---');

/**
 * FORMDATA
 * 
 * Using FormData for file uploads and multipart data
 */

async function axiosFormData() {
  const formData = new FormData();
  formData.append('title', 'New Post');
  formData.append('body', 'Post body');
  formData.append('userId', '1');
  
  try {
    const response = await axios.post('https://jsonplaceholder.typicode.com/posts', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    console.error('FormData Error:', error);
  }
}

/**
 * AUTOMATIC SERIALIZATION (Axios 1.6.0+)
 * 
 * Axios can automatically handle FormData
 */

async function axiosAutoFormData() {
  try {
    const response = await axios.postForm('https://jsonplaceholder.typicode.com/posts', {
      title: 'New Post',
      body: 'Post body',
      userId: 1
    });
    return response.data;
  } catch (error) {
    console.error('Auto FormData Error:', error);
  }
}

/**
 * FILES POSTING
 * 
 * Uploading files with FormData
 */

async function axiosFileUpload() {
  const formData = new FormData();
  
  // Add file from input
  // const fileInput = document.querySelector('input[type="file"]');
  // formData.append('file', fileInput.files[0]);
  
  // Add file from Blob
  const blob = new Blob(['File content'], { type: 'text/plain' });
  formData.append('file', blob, 'filename.txt');
  
  // Add multiple files
  // formData.append('files', file1);
  // formData.append('files', file2);
  
  // Add other data
  formData.append('title', 'Post with file');
  formData.append('userId', '1');
  
  try {
    const response = await axios.post('https://jsonplaceholder.typicode.com/posts', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      onUploadProgress: function (progressEvent) {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        console.log('Upload Progress:', percentCompleted + '%');
      }
    });
    return response.data;
  } catch (error) {
    console.error('File Upload Error:', error);
  }
}

/**
 * HTML FORM POSTING
 * 
 * Posting HTML form data
 */

async function axiosHTMLFormPost() {
  // Get form element
  // const form = document.getElementById('myForm');
  // const formData = new FormData(form);
  
  // Or create manually
  const formData = new FormData();
  formData.append('name', 'John Doe');
  formData.append('email', 'john@example.com');
  
  try {
    const response = await axios.post('https://jsonplaceholder.typicode.com/posts', formData);
    return response.data;
  } catch (error) {
    console.error('HTML Form Error:', error);
  }
}

// ============================================
// 16. PROGRESS CAPTURING
// ============================================

console.log('\n--- Progress Capturing ---');

/**
 * UPLOAD PROGRESS
 * 
 * Track upload progress
 */

async function axiosUploadProgress() {
  const formData = new FormData();
  formData.append('file', new Blob(['Large file content'], { type: 'text/plain' }));
  
  try {
    const response = await axios.post('https://jsonplaceholder.typicode.com/posts', formData, {
      onUploadProgress: function (progressEvent) {
        if (progressEvent.total) {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          console.log(`Upload: ${percentCompleted}%`);
          
          // Update progress bar
          // progressBar.style.width = percentCompleted + '%';
        } else {
          console.log(`Uploaded: ${progressEvent.loaded} bytes`);
        }
      }
    });
    return response.data;
  } catch (error) {
    console.error('Upload Progress Error:', error);
  }
}

/**
 * DOWNLOAD PROGRESS
 * 
 * Track download progress
 */

async function axiosDownloadProgress() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
      onDownloadProgress: function (progressEvent) {
        if (progressEvent.lengthComputable) {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          console.log(`Download: ${percentCompleted}%`);
        } else {
          console.log(`Downloaded: ${progressEvent.loaded} bytes`);
        }
      }
    });
    return response.data;
  } catch (error) {
    console.error('Download Progress Error:', error);
  }
}

// Progress with both upload and download
async function axiosFullProgress() {
  const formData = new FormData();
  formData.append('data', JSON.stringify({ large: 'data' }));
  
  try {
    const response = await axios.post('https://jsonplaceholder.typicode.com/posts', formData, {
      onUploadProgress: (progressEvent) => {
        const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        console.log(`Upload: ${percent}%`);
      },
      onDownloadProgress: (progressEvent) => {
        const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        console.log(`Download: ${percent}%`);
      }
    });
    return response.data;
  } catch (error) {
    console.error('Full Progress Error:', error);
  }
}

// ============================================
// 17. RATE LIMITING
// ============================================

console.log('\n--- Rate Limiting ---');

/**
 * RATE LIMITING WITH AXIOS
 * 
 * Implement rate limiting to prevent too many requests
 */

class RateLimiter {
  constructor(maxRequests, windowMs) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.requests = [];
  }
  
  async checkLimit() {
    const now = Date.now();
    
    // Remove old requests outside the window
    this.requests = this.requests.filter(time => now - time < this.windowMs);
    
    if (this.requests.length >= this.maxRequests) {
      const oldestRequest = this.requests[0];
      const waitTime = this.windowMs - (now - oldestRequest);
      await new Promise(resolve => setTimeout(resolve, waitTime));
      return this.checkLimit();
    }
    
    this.requests.push(now);
  }
}

// Create rate limiter: 10 requests per second
const rateLimiter = new RateLimiter(10, 1000);

// Axios interceptor for rate limiting
axios.interceptors.request.use(async (config) => {
  await rateLimiter.checkLimit();
  return config;
});

// Usage with rate limiting
async function axiosWithRateLimit() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
    return response.data;
  } catch (error) {
    console.error('Rate Limited Request Error:', error);
  }
}

// Advanced rate limiting with queue
class RequestQueue {
  constructor(concurrency = 5) {
    this.concurrency = concurrency;
    this.running = 0;
    this.queue = [];
  }
  
  async add(requestFn) {
    return new Promise((resolve, reject) => {
      this.queue.push({ requestFn, resolve, reject });
      this.process();
    });
  }
  
  async process() {
    if (this.running >= this.concurrency || this.queue.length === 0) {
      return;
    }
    
    this.running++;
    const { requestFn, resolve, reject } = this.queue.shift();
    
    try {
      const result = await requestFn();
      resolve(result);
    } catch (error) {
      reject(error);
    } finally {
      this.running--;
      this.process();
    }
  }
}

const requestQueue = new RequestQueue(3); // Max 3 concurrent requests

async function axiosWithQueue() {
  const requests = Array.from({ length: 10 }, (_, i) => 
    requestQueue.add(() => axios.get(`https://jsonplaceholder.typicode.com/posts/${i + 1}`))
  );
  
  try {
    const results = await Promise.all(requests);
    return results.map(r => r.data);
  } catch (error) {
    console.error('Queue Error:', error);
  }
}

// ============================================
// 18. AXIOSHEADERS
// ============================================

console.log('\n--- AxiosHeaders ---');

/**
 * AXIOSHEADERS (Axios 1.6.0+)
 * 
 * Enhanced headers API with better type safety and methods
 */

// AxiosHeaders provides additional methods
async function axiosHeadersExample() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1', {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer token',
        'X-Custom-Header': 'value'
      }
    });
    
    // Access headers
    const contentType = response.headers.get('content-type');
    const hasHeader = response.headers.has('authorization');
    const allHeaders = response.headers.toJSON();
    
    console.log('Content-Type:', contentType);
    console.log('Has Authorization:', hasHeader);
    console.log('All Headers:', allHeaders);
    
    return response.data;
  } catch (error) {
    console.error('Headers Error:', error);
  }
}

// Working with Headers object
function axiosHeadersManipulation() {
  const headers = new Headers();
  headers.set('Content-Type', 'application/json');
  headers.append('X-Custom', 'value1');
  headers.append('X-Custom', 'value2'); // Multiple values
  
  axios.get('https://jsonplaceholder.typicode.com/posts/1', {
    headers: headers
  });
}

// ============================================
// 19. FETCH ADAPTER
// ============================================

console.log('\n--- Fetch Adapter ---');

/**
 * FETCH ADAPTER (Axios 1.6.0+)
 * 
 * Use Fetch API as the underlying adapter instead of XMLHttpRequest
 * Useful for: Better browser support, modern API, streaming support
 */

// Use fetch adapter globally
const axiosWithFetch = axios.create({
  adapter: 'fetch' // Use fetch adapter
});

// Or per request
async function axiosFetchAdapter() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1', {
      adapter: 'fetch'
    });
    return response.data;
  } catch (error) {
    console.error('Fetch Adapter Error:', error);
  }
}

// Benefits of fetch adapter:
// - Better streaming support
// - Modern API
// - Better error handling
// - Works with Service Workers
// - Supports ReadableStream

// ============================================
// 20. CUSTOM FETCH
// ============================================

console.log('\n--- Custom Fetch ---');

/**
 * CUSTOM FETCH ADAPTER
 * 
 * Create custom fetch adapter for special use cases
 */

// Custom fetch adapter example
const customFetchAdapter = async (config) => {
  const { url, method, data, headers, signal, timeout } = config;
  
  // Add custom logic before request
  console.log('Custom adapter: Making request to', url);
  
  // Create fetch options
  const fetchOptions = {
    method: method.toUpperCase(),
    headers: headers || {},
    signal: signal,
    body: data ? JSON.stringify(data) : undefined
  };
  
  // Add timeout using AbortController
  let timeoutId;
  const timeoutSignal = timeout ? new AbortController() : null;
  
  if (timeout && timeoutSignal) {
    timeoutId = setTimeout(() => timeoutSignal.abort(), timeout);
    fetchOptions.signal = timeoutSignal.signal;
  }
  
  try {
    const response = await fetch(url, fetchOptions);
    
    // Clear timeout
    if (timeoutId) clearTimeout(timeoutId);
    
    // Transform response to axios format
    const responseData = await response.json();
    
    return {
      data: responseData,
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
      config: config
    };
  } catch (error) {
    if (timeoutId) clearTimeout(timeoutId);
    throw error;
  }
};

// Use custom adapter
const axiosWithCustomFetch = axios.create({
  adapter: customFetchAdapter
});

// ============================================
// 21. USING WITH TAURI
// ============================================

console.log('\n--- Using with Tauri ---');

/**
 * TAURI INTEGRATION
 * 
 * Axios works well with Tauri applications
 */

// Tauri-specific configuration
const tauriAxios = axios.create({
  baseURL: 'http://localhost:3000', // Tauri backend URL
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Tauri interceptor for adding auth
tauriAxios.interceptors.request.use(config => {
  // Add Tauri-specific headers or tokens
  // const token = await invoke('get_auth_token');
  // config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Example Tauri request
async function tauriRequest() {
  try {
    const response = await tauriAxios.get('/api/data');
    return response.data;
  } catch (error) {
    console.error('Tauri Request Error:', error);
  }
}

// ============================================
// 22. USING WITH SVELTEKIT
// ============================================

console.log('\n--- Using with SvelteKit ---');

/**
 * SVELTEKIT INTEGRATION
 * 
 * Axios configuration for SvelteKit applications
 */

// SvelteKit-specific instance
const svelteKitAxios = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5173',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// SvelteKit interceptor for SSR
svelteKitAxios.interceptors.request.use(config => {
  // Handle SSR-specific logic
  if (typeof window === 'undefined') {
    // Server-side rendering
    config.baseURL = process.env.API_URL || 'http://localhost:3000';
  }
  return config;
});

// SvelteKit error handling
svelteKitAxios.interceptors.response.use(
  response => response,
  error => {
    // Handle errors in SvelteKit way
    if (error.response?.status === 401) {
      // Redirect to login
      // goto('/login');
    }
    return Promise.reject(error);
  }
);

// Example SvelteKit request
async function svelteKitRequest() {
  try {
    const response = await svelteKitAxios.get('/api/posts');
    return response.data;
  } catch (error) {
    console.error('SvelteKit Request Error:', error);
  }
}

// ============================================
// 23. HTTP2 SUPPORT
// ============================================

console.log('\n--- HTTP2 Support ---');

/**
 * HTTP2 WITH AXIOS
 * 
 * Axios supports HTTP2 through Node.js http2 module
 * (Browser uses HTTP/2 automatically when available)
 */

// Node.js HTTP2 example (server-side)
// const http2 = require('http2');
// const axios = require('axios');
// 
// const client = http2.connect('https://example.com');
// 
// // Axios will use HTTP/2 if the server supports it
// const response = await axios.get('https://example.com/api/data', {
//   httpVersion: '2.0', // Node.js specific
//   http2: true
// });

// Browser automatically uses HTTP/2 when:
// - Server supports HTTP/2
// - Connection is HTTPS
// - Browser supports HTTP/2

// Check HTTP version in response
async function checkHTTPVersion() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
    
    // HTTP version is usually in response headers
    const httpVersion = response.request?.protocol || 'unknown';
    console.log('HTTP Version:', httpVersion);
    
    return response.data;
  } catch (error) {
    console.error('HTTP Version Check Error:', error);
  }
}

// HTTP/2 benefits:
// - Multiplexing (multiple requests over single connection)
// - Server push
// - Header compression
// - Better performance

// ============================================
// PART 3: FETCH vs AXIOS - COMPREHENSIVE COMPARISON
// ============================================

console.log('\n\n=== FETCH vs AXIOS - BATTLE FOR EASY & POWERFULNESS ===\n');

/**
 * ============================================
 * DETAILED COMPARISON
 * ============================================
 */

// ============================================
// 1. INSTALLATION & SETUP
// ============================================

console.log('--- Installation & Setup ---');

/**
 * FETCH:
 * ✅ Built into modern browsers (no installation)
 * ✅ Available in Node.js 18+ (global)
 * ✅ Zero dependencies
 * ❌ Need polyfill for older browsers
 * ❌ Need node-fetch for older Node.js versions
 * 
 * AXIOS:
 * ✅ Works in all browsers (with polyfills if needed)
 * ✅ Works in Node.js
 * ✅ Single package installation
 * ❌ Requires installation (npm/yarn/pnpm)
 * ❌ Adds ~13KB to bundle size (minified)
 */

// ============================================
// 2. SYNTAX & EASE OF USE
// ============================================

console.log('\n--- Syntax & Ease of Use ---');

/**
 * FETCH:
 * - More verbose syntax
 * - Requires manual JSON parsing
 * - Need to check response.ok manually
 * - More boilerplate code
 * 
 * Example:
 */
async function fetchExample() {
  const response = await fetch('https://api.example.com/data', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ key: 'value' })
  });
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  const data = await response.json();
  return data;
}

/**
 * AXIOS:
 * - Cleaner, more intuitive syntax
 * - Automatic JSON parsing
 * - Automatic error handling for HTTP errors
 * - Less boilerplate
 * 
 * Example:
 */
async function axiosExample() {
  const { data } = await axios.post('https://api.example.com/data', {
    key: 'value'
  });
  return data;
}

// ============================================
// 3. ERROR HANDLING
// ============================================

console.log('\n--- Error Handling ---');

/**
 * FETCH:
 * ❌ Only rejects on network errors
 * ❌ HTTP errors (4xx, 5xx) don't reject
 * ❌ Need to manually check response.ok
 * ❌ More error handling code required
 * 
 * Example:
 */
async function fetchErrorHandling() {
  try {
    const response = await fetch('https://api.example.com/data');
    
    // Must manually check for HTTP errors
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    // Could be network error OR HTTP error
    console.error('Error:', error);
    throw error;
  }
}

/**
 * AXIOS:
 * ✅ Rejects on both network AND HTTP errors
 * ✅ Automatic error handling
 * ✅ Rich error object with response data
 * ✅ Better error information
 * 
 * Example:
 */
async function axiosErrorHandling() {
  try {
    const { data } = await axios.get('https://api.example.com/data');
    return data;
  } catch (error) {
    // Automatically handles HTTP errors
    if (error.response) {
      // HTTP error (4xx, 5xx)
      console.error('HTTP Error:', error.response.status, error.response.data);
    } else if (error.request) {
      // Network error
      console.error('Network Error:', error.request);
    } else {
      // Request setup error
      console.error('Error:', error.message);
    }
    throw error;
  }
}

// ============================================
// 4. REQUEST/RESPONSE INTERCEPTORS
// ============================================

console.log('\n--- Interceptors ---');

/**
 * FETCH:
 * ❌ No built-in interceptors
 * ❌ Need to create wrapper functions
 * ❌ More manual work
 * 
 * Example wrapper:
 */
function fetchWithInterceptor(url, options = {}) {
  // Request interceptor
  const token = localStorage.getItem('token');
  if (token) {
    options.headers = {
      ...options.headers,
      'Authorization': `Bearer ${token}`
    };
  }
  
  // Make request
  return fetch(url, options)
    .then(response => {
      // Response interceptor
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    });
}

/**
 * AXIOS:
 * ✅ Built-in request/response interceptors
 * ✅ Easy to add global logic
 * ✅ Clean and powerful
 * 
 * Example:
 */
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axios.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Handle unauthorized
    }
    return Promise.reject(error);
  }
);

// ============================================
// 5. REQUEST CANCELLATION
// ============================================

console.log('\n--- Request Cancellation ---');

/**
 * FETCH:
 * ✅ Uses AbortController (standard API)
 * ✅ Modern approach
 * ✅ Works well
 * 
 * Example:
 */
function fetchCancellation() {
  const controller = new AbortController();
  
  fetch('https://api.example.com/data', {
    signal: controller.signal
  });
  
  // Cancel
  controller.abort();
}

/**
 * AXIOS:
 * ✅ Uses AbortController (modern)
 * ✅ Also supports CancelToken (deprecated)
 * ✅ Easy to use
 * 
 * Example:
 */
function axiosCancellation() {
  const controller = new AbortController();
  
  axios.get('https://api.example.com/data', {
    signal: controller.signal
  });
  
  // Cancel
  controller.abort();
}

// ============================================
// 6. PROGRESS TRACKING
// ============================================

console.log('\n--- Progress Tracking ---');

/**
 * FETCH:
 * ❌ No built-in progress tracking
 * ❌ Need to use ReadableStream manually
 * ❌ More complex implementation
 * 
 * Example (complex):
 */
async function fetchProgress() {
  const response = await fetch('https://api.example.com/large-file');
  const reader = response.body.getReader();
  const contentLength = +response.headers.get('Content-Length');
  let receivedLength = 0;
  
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    
    receivedLength += value.length;
    const percent = (receivedLength / contentLength) * 100;
    console.log(`Progress: ${percent}%`);
  }
}

/**
 * AXIOS:
 * ✅ Built-in upload/download progress
 * ✅ Simple callbacks
 * ✅ Easy to implement
 * 
 * Example:
 */
function axiosProgress() {
  axios.post('https://api.example.com/upload', formData, {
    onUploadProgress: (progressEvent) => {
      const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
      console.log(`Upload: ${percent}%`);
    },
    onDownloadProgress: (progressEvent) => {
      const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
      console.log(`Download: ${percent}%`);
    }
  });
}

// ============================================
// 7. DATA TRANSFORMATION
// ============================================

console.log('\n--- Data Transformation ---');

/**
 * FETCH:
 * ❌ Manual JSON.stringify for request body
 * ❌ Manual response.json() parsing
 * ❌ More code required
 * 
 * Example:
 */
async function fetchDataTransform() {
  const response = await fetch('https://api.example.com/data', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ key: 'value' }) // Manual
  });
  const data = await response.json(); // Manual
  return data;
}

/**
 * AXIOS:
 * ✅ Automatic JSON transformation
 * ✅ Automatic request/response parsing
 * ✅ Less code
 * 
 * Example:
 */
async function axiosDataTransform() {
  const { data } = await axios.post('https://api.example.com/data', {
    key: 'value' // Automatic JSON.stringify
  });
  // data is already parsed JSON
  return data;
}

// ============================================
// 8. TIMEOUT
// ============================================

console.log('\n--- Timeout ---');

/**
 * FETCH:
 * ❌ No built-in timeout
 * ❌ Need to use AbortController manually
 * ❌ More code required
 * 
 * Example:
 */
async function fetchTimeout(url, timeout = 5000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    return await response.json();
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}

/**
 * AXIOS:
 * ✅ Built-in timeout option
 * ✅ Simple configuration
 * ✅ Easy to use
 * 
 * Example:
 */
async function axiosTimeout() {
  const { data } = await axios.get('https://api.example.com/data', {
    timeout: 5000 // Simple!
  });
  return data;
}

// ============================================
// 9. INSTANCE CREATION & DEFAULTS
// ============================================

console.log('\n--- Instance Creation & Defaults ---');

/**
 * FETCH:
 * ❌ No instance creation
 * ❌ Need to create wrapper functions
 * ❌ No default configuration
 * 
 * Example wrapper:
 */
function createFetchInstance(baseURL, defaultHeaders = {}) {
  return (url, options = {}) => {
    return fetch(`${baseURL}${url}`, {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers
      }
    });
  };
}

const apiFetch = createFetchInstance('https://api.example.com', {
  'Authorization': 'Bearer token'
});

/**
 * AXIOS:
 * ✅ Built-in instance creation
 * ✅ Default configuration
 * ✅ Easy to create multiple instances
 * 
 * Example:
 */
const apiAxios = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 5000,
  headers: {
    'Authorization': 'Bearer token'
  }
});

// ============================================
// 10. BROWSER SUPPORT
// ============================================

console.log('\n--- Browser Support ---');

/**
 * FETCH:
 * ✅ Modern browsers (Chrome 42+, Firefox 39+, Safari 10.1+)
 * ❌ IE11 not supported (need polyfill)
 * ✅ Node.js 18+ (global)
 * ❌ Older Node.js needs node-fetch
 * 
 * AXIOS:
 * ✅ All modern browsers
 * ✅ IE11 with polyfills
 * ✅ Node.js (all versions)
 * ✅ Better compatibility
 */

// ============================================
// 11. BUNDLE SIZE
// ============================================

console.log('\n--- Bundle Size ---');

/**
 * FETCH:
 * ✅ Zero bundle size (built-in)
 * ✅ No dependencies
 * 
 * AXIOS:
 * ❌ ~13KB minified
 * ❌ ~4KB gzipped
 * ❌ Adds to bundle size
 */

// ============================================
// 12. FEATURE COMPARISON TABLE
// ============================================

console.log('\n--- Feature Comparison Table ---');

/**
 * FEATURE                    | FETCH        | AXIOS
 * ---------------------------|--------------|----------
 * Installation              | Built-in     | npm install
 * Bundle Size               | 0 KB         | ~13 KB
 * Syntax                    | Verbose      | Clean
 * JSON Parsing              | Manual       | Automatic
 * Error Handling            | Manual       | Automatic
 * Interceptors              | ❌           | ✅
 * Timeout                   | Manual       | Built-in
 * Progress Tracking         | Complex      | Simple
 * Request Cancellation      | ✅           | ✅
 * Instance Creation         | Manual       | Built-in
 * Default Config            | ❌           | ✅
 * Browser Support           | Modern       | All
 * Node.js Support           | 18+          | All
 * TypeScript Support        | ✅           | ✅
 * Request/Response Transform| Manual       | Built-in
 * Automatic Retry           | ❌           | ❌ (need lib)
 * Concurrent Requests       | ✅           | ✅
 * File Upload               | ✅           | ✅
 * HTTP/2                    | ✅           | ✅
 */

// ============================================
// 13. WHEN TO USE FETCH
// ============================================

console.log('\n--- When to Use Fetch ---');

/**
 * Use FETCH when:
 * 
 * ✅ You want zero dependencies
 * ✅ Bundle size is critical
 * ✅ You're building for modern browsers only
 * ✅ You need streaming support
 * ✅ You want to use Service Workers
 * ✅ You prefer standard Web APIs
 * ✅ You don't need advanced features
 * ✅ You're okay with more boilerplate
 * 
 * Best for:
 * - Simple projects
 * - Modern web apps
 * - PWA development
 * - When bundle size matters
 */

// ============================================
// 14. WHEN TO USE AXIOS
// ============================================

console.log('\n--- When to Use Axios ---');

/**
 * Use AXIOS when:
 * 
 * ✅ You want cleaner syntax
 * ✅ You need interceptors
 * ✅ You want automatic error handling
 * ✅ You need progress tracking
 * ✅ You want built-in timeout
 * ✅ You need multiple instances
 * ✅ You want better developer experience
 * ✅ You need to support older browsers
 * ✅ You're building complex applications
 * 
 * Best for:
 * - Complex applications
 * - Enterprise projects
 * - When developer experience matters
 * - When you need advanced features
 * - Full-stack applications
 */

// ============================================
// 15. FINAL VERDICT
// ============================================

console.log('\n--- Final Verdict ---');

/**
 * EASY & POWERFULNESS BATTLE:
 * 
 * EASY TO USE:
 * 🏆 AXIOS WINS
 * - Cleaner syntax
 * - Less boilerplate
 * - Better developer experience
 * - Automatic features
 * 
 * POWERFULNESS:
 * 🏆 AXIOS WINS (for most use cases)
 * - Interceptors
 * - Progress tracking
 * - Better error handling
 * - Instance management
 * - More features out of the box
 * 
 * BUT FETCH WINS IN:
 * - Zero dependencies
 * - Bundle size
 * - Standard API
 * - Modern browser support
 * - Streaming support
 * 
 * RECOMMENDATION:
 * 
 * For most projects: AXIOS
 * - Better developer experience
 * - More features
 * - Easier to use
 * - Better error handling
 * 
 * For simple projects or when size matters: FETCH
 * - Zero dependencies
 * - Standard API
 * - Smaller bundle
 * 
 * Both are excellent choices!
 * Choose based on your project needs.
 */

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * FETCH:
 * - Built-in, no installation needed
 * - More verbose but standard API
 * - Manual error handling required
 * - No interceptors (need wrappers)
 * - Zero bundle size
 * 
 * AXIOS:
 * - Requires installation
 * - Cleaner, more intuitive syntax
 * - Automatic error handling
 * - Built-in interceptors
 * - More features out of the box
 * - ~13KB bundle size
 * 
 * Both are powerful tools. Choose based on:
 * - Project requirements
 * - Team preferences
 * - Bundle size constraints
 * - Feature needs
 * - Browser support requirements
 */
