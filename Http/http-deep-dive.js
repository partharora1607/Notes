/**
 * ============================================
 * HTTP DEEP DIVE - Complete Guide
 * ============================================
 * 
 * A comprehensive guide covering HTTP protocol from basics to advanced topics.
 * Perfect for beginners to understand HTTP headers, status codes, versions, and more.
 */

// ============================================
// PART 1: WHAT IS HTTP?
// ============================================

/**
 * HTTP (HyperText Transfer Protocol)
 * 
 * HTTP is the foundation of data communication on the World Wide Web.
 * It's a protocol that defines how messages are formatted and transmitted,
 * and how web servers and browsers should respond to various commands.
 * 
 * Key Concepts:
 * - Client-Server Model: Browser (client) requests, Server responds
 * - Stateless: Each request is independent
 * - Request-Response Cycle: Client sends request → Server sends response
 * - Text-based: Human-readable protocol
 * - Application Layer: Works on top of TCP/IP
 */

console.log('=== HTTP DEEP DIVE ===\n');

// ============================================
// 1. HTTP VERSIONS
// ============================================

console.log('--- HTTP Versions ---\n');

/**
 * HTTP/1.0 (1996)
 * 
 * First standardized version:
 * - One request per connection
 * - No persistent connections
 * - Simple request/response model
 * - Basic headers support
 */

// HTTP/1.0 Example
const http10Example = `
GET /index.html HTTP/1.0
Host: www.example.com
User-Agent: Mozilla/5.0

`;

/**
 * HTTP/1.1 (1997) - Most Common Today
 * 
 * Improvements over HTTP/1.0:
 * - Persistent connections (keep-alive)
 * - Chunked transfer encoding
 * - Better caching mechanisms
 * - Host header required
 * - Pipelining support
 * - Better error handling
 */

// HTTP/1.1 Example
const http11Example = `
GET /api/users HTTP/1.1
Host: api.example.com
Connection: keep-alive
User-Agent: Mozilla/5.0
Accept: application/json
Content-Type: application/json

`;

/**
 * HTTP/2 (2015)
 * 
 * Major improvements:
 * - Multiplexing: Multiple requests over single connection
 * - Server Push: Server can push resources proactively
 * - Header Compression: Reduces overhead
 * - Binary Protocol: More efficient than text
 * - Stream Prioritization: Important resources first
 * - Better performance
 */

// HTTP/2 Example (conceptual - binary in practice)
const http2Example = `
HTTP/2 uses binary framing instead of text
Multiple requests can be sent simultaneously
Headers are compressed using HPACK
Server can push resources without client request
`;

/**
 * HTTP/3 (2020)
 * 
 * Latest version:
 * - Uses QUIC protocol (UDP-based)
 * - Faster connection establishment
 * - Better performance on unreliable networks
 * - Built-in encryption
 * - Connection migration
 * - Reduced latency
 */

// HTTP/3 Example (conceptual)
const http3Example = `
HTTP/3 uses QUIC (Quick UDP Internet Connections)
Faster than HTTP/2, especially on mobile networks
Built on UDP instead of TCP
Better handling of network changes
`;

// ============================================
// 2. HTTP REQUEST STRUCTURE
// ============================================

console.log('--- HTTP Request Structure ---\n');

/**
 * HTTP Request Components:
 * 
 * 1. Request Line (Method + Path + Version)
 * 2. Headers (Key-Value pairs)
 * 3. Empty Line (separates headers from body)
 * 4. Body (optional, for POST, PUT, etc.)
 */

// Example HTTP Request
const httpRequestExample = `
GET /api/users/123 HTTP/1.1
Host: api.example.com
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
Accept: application/json
Authorization: Bearer token123
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
`;

/**
 * Request Line Breakdown:
 * - Method: GET, POST, PUT, DELETE, etc.
 * - Path: /api/users/123
 * - Version: HTTP/1.1
 */

// ============================================
// 3. HTTP RESPONSE STRUCTURE
// ============================================

console.log('--- HTTP Response Structure ---\n');

/**
 * HTTP Response Components:
 * 
 * 1. Status Line (Version + Status Code + Status Text)
 * 2. Headers (Key-Value pairs)
 * 3. Empty Line (separates headers from body)
 * 4. Body (response data)
 */

// Example HTTP Response
const httpResponseExample = `
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 156
Date: Mon, 23 May 2024 22:38:34 GMT
Server: Apache/2.4.1
Cache-Control: no-cache

{
  "id": 123,
  "name": "John Doe",
  "email": "john@example.com",
  "created_at": "2024-01-01T00:00:00Z"
}
`;

/**
 * Status Line Breakdown:
 * - Version: HTTP/1.1
 * - Status Code: 200
 * - Status Text: OK
 */

// ============================================
// 4. HTTP METHODS (VERBS)
// ============================================

console.log('--- HTTP Methods ---\n');

/**
 * GET - Retrieve data
 * - Idempotent (safe to repeat)
 * - No request body
 * - Can be cached
 */
const getExample = {
  method: 'GET',
  description: 'Retrieve user data',
  example: 'GET /api/users/123'
};

/**
 * POST - Create new resource
 * - Not idempotent
 * - Has request body
 * - Not cacheable
 */
const postExample = {
  method: 'POST',
  description: 'Create new user',
  example: 'POST /api/users',
  body: { name: 'John', email: 'john@example.com' }
};

/**
 * PUT - Update/replace resource
 * - Idempotent
 * - Has request body
 * - Replaces entire resource
 */
const putExample = {
  method: 'PUT',
  description: 'Replace entire user',
  example: 'PUT /api/users/123',
  body: { id: 123, name: 'John Updated', email: 'john@example.com' }
};

/**
 * PATCH - Partial update
 * - Not necessarily idempotent
 * - Has request body
 * - Updates only specified fields
 */
const patchExample = {
  method: 'PATCH',
  description: 'Update user email only',
  example: 'PATCH /api/users/123',
  body: { email: 'newemail@example.com' }
};

/**
 * DELETE - Remove resource
 * - Idempotent
 * - No request body typically
 * - Removes resource
 */
const deleteExample = {
  method: 'DELETE',
  description: 'Delete user',
  example: 'DELETE /api/users/123'
};

/**
 * HEAD - Get headers only
 * - Like GET but no body
 * - Useful for checking if resource exists
 */
const headExample = {
  method: 'HEAD',
  description: 'Check if resource exists',
  example: 'HEAD /api/users/123'
};

/**
 * OPTIONS - Get allowed methods
 * - Used for CORS preflight
 * - Returns allowed HTTP methods
 */
const optionsExample = {
  method: 'OPTIONS',
  description: 'Get allowed methods for CORS',
  example: 'OPTIONS /api/users'
};

/**
 * TRACE - Echo request
 * - Used for debugging
 * - Returns request as received
 */
const traceExample = {
  method: 'TRACE',
  description: 'Echo request for debugging',
  example: 'TRACE /api/users'
};

/**
 * CONNECT - Establish tunnel
 * - Used for HTTPS tunneling
 * - Converts connection to secure tunnel
 */
const connectExample = {
  method: 'CONNECT',
  description: 'Establish secure tunnel',
  example: 'CONNECT www.example.com:443 HTTP/1.1'
};

// ============================================
// PART 2: HTTP HEADERS - COMPLETE REFERENCE
// ============================================

console.log('\n=== HTTP HEADERS - COMPLETE REFERENCE ===\n');

/**
 * HTTP Headers are key-value pairs that provide additional information
 * about the request or response. They are case-insensitive.
 */

// ============================================
// REQUEST HEADERS
// ============================================

console.log('--- Request Headers ---\n');

/**
 * ACCEPT
 * 
 * Specifies which media types the client can accept
 * Used for content negotiation
 */
const acceptHeader = {
  name: 'Accept',
  description: 'Media types client can accept',
  example: 'Accept: application/json, text/html, */*',
  values: [
    'application/json',
    'text/html',
    'text/plain',
    'image/png',
    'application/xml',
    '*/*' // Accept any
  ],
  usage: 'Content negotiation - server returns best match'
};

/**
 * ACCEPT-CHARSET
 * 
 * Character sets the client can accept
 */
const acceptCharsetHeader = {
  name: 'Accept-Charset',
  description: 'Character sets client can accept',
  example: 'Accept-Charset: utf-8, iso-8859-1',
  values: ['utf-8', 'iso-8859-1', 'us-ascii'],
  usage: 'Rarely used - UTF-8 is default'
};

/**
 * ACCEPT-ENCODING
 * 
 * Content encodings the client can accept (compression)
 */
const acceptEncodingHeader = {
  name: 'Accept-Encoding',
  description: 'Content encodings client can accept',
  example: 'Accept-Encoding: gzip, deflate, br',
  values: [
    'gzip',      // GNU zip compression
    'deflate',   // Deflate compression
    'br',        // Brotli compression
    'identity'   // No compression
  ],
  usage: 'Reduces bandwidth - server compresses response'
};

/**
 * ACCEPT-LANGUAGE
 * 
 * Languages the client prefers
 */
const acceptLanguageHeader = {
  name: 'Accept-Language',
  description: 'Preferred languages',
  example: 'Accept-Language: en-US, en;q=0.9, fr;q=0.8',
  values: [
    'en-US',     // English (US) - highest priority
    'en;q=0.9',  // English - 90% preference
    'fr;q=0.8'   // French - 80% preference
  ],
  usage: 'Content negotiation for language'
};

/**
 * AUTHORIZATION
 * 
 * Credentials for authentication
 */
const authorizationHeader = {
  name: 'Authorization',
  description: 'Authentication credentials',
  examples: [
    'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...', // JWT Token
    'Authorization: Basic dXNlcm5hbWU6cGFzc3dvcmQ=', // Basic Auth (base64)
    'Authorization: Digest username="user", realm="example", ...' // Digest Auth
  ],
  usage: 'Most common: Bearer tokens for API authentication'
};

/**
 * CACHE-CONTROL
 * 
 * Directives for caching mechanisms
 */
const cacheControlHeader = {
  name: 'Cache-Control',
  description: 'Caching directives',
  examples: [
    'Cache-Control: no-cache',                    // Don't use cached version
    'Cache-Control: no-store',                    // Don't store response
    'Cache-Control: max-age=3600',                // Cache for 1 hour
    'Cache-Control: must-revalidate',             // Revalidate before use
    'Cache-Control: private',                      // Only cache in browser
    'Cache-Control: public',                       // Can cache in CDN
    'Cache-Control: no-transform',                // Don't modify content
    'Cache-Control: only-if-cached'               // Only return if cached
  ],
  usage: 'Control caching behavior'
};

/**
 * CONNECTION
 * 
 * Control connection behavior
 */
const connectionHeader = {
  name: 'Connection',
  description: 'Connection control',
  examples: [
    'Connection: keep-alive',  // Keep connection open
    'Connection: close'        // Close after response
  ],
  usage: 'HTTP/1.1 - controls persistent connections'
};

/**
 * CONTENT-LENGTH
 * 
 * Size of request body in bytes
 */
const contentLengthHeader = {
  name: 'Content-Length',
  description: 'Size of request body',
  example: 'Content-Length: 348',
  usage: 'Required for POST/PUT requests with body'
};

/**
 * CONTENT-TYPE
 * 
 * Media type of request body
 */
const contentTypeHeader = {
  name: 'Content-Type',
  description: 'Media type of request body',
  examples: [
    'Content-Type: application/json',
    'Content-Type: application/x-www-form-urlencoded',
    'Content-Type: multipart/form-data; boundary=----WebKitFormBoundary',
    'Content-Type: text/plain',
    'Content-Type: application/xml'
  ],
  usage: 'Tells server how to parse request body'
};

/**
 * COOKIE
 * 
 * Cookies sent by client
 */
const cookieHeader = {
  name: 'Cookie',
  description: 'Cookies sent to server',
  example: 'Cookie: sessionId=abc123; theme=dark; lang=en',
  usage: 'Server can read cookies to maintain session state'
};

/**
 * DATE
 * 
 * Date and time of request
 */
const dateHeader = {
  name: 'Date',
  description: 'Date and time of request',
  example: 'Date: Mon, 23 May 2024 22:38:34 GMT',
  usage: 'Timestamp of request'
};

/**
 * EXPECT
 * 
 * Expectations for server behavior
 */
const expectHeader = {
  name: 'Expect',
  description: 'Server behavior expectations',
  example: 'Expect: 100-continue',
  usage: 'Client expects 100 Continue response before sending body'
};

/**
 * FROM
 * 
 * Email address of user making request
 */
const fromHeader = {
  name: 'From',
  description: 'Email of user',
  example: 'From: user@example.com',
  usage: 'Rarely used - privacy concerns'
};

/**
 * HOST
 * 
 * Domain name of server (required in HTTP/1.1)
 */
const hostHeader = {
  name: 'Host',
  description: 'Domain name of server',
  example: 'Host: api.example.com',
  usage: 'Required in HTTP/1.1 - allows virtual hosting'
};

/**
 * IF-MATCH
 * 
 * Conditional request - only if ETag matches
 */
const ifMatchHeader = {
  name: 'If-Match',
  description: 'Conditional request with ETag',
  example: 'If-Match: "abc123"',
  usage: 'Only process if resource ETag matches'
};

/**
 * IF-MODIFIED-SINCE
 * 
 * Conditional request - only if modified since date
 */
const ifModifiedSinceHeader = {
  name: 'If-Modified-Since',
  description: 'Conditional request with date',
  example: 'If-Modified-Since: Mon, 23 May 2024 00:00:00 GMT',
  usage: 'Returns 304 Not Modified if unchanged'
};

/**
 * IF-NONE-MATCH
 * 
 * Conditional request - only if ETag doesn't match
 */
const ifNoneMatchHeader = {
  name: 'If-None-Match',
  description: 'Conditional request - ETag must not match',
  example: 'If-None-Match: "abc123"',
  usage: 'Returns 304 if ETag matches, 200 if different'
};

/**
 * IF-RANGE
 * 
 * Conditional range request
 */
const ifRangeHeader = {
  name: 'If-Range',
  description: 'Conditional range request',
  example: 'If-Range: "abc123"',
  usage: 'Only send range if ETag matches'
};

/**
 * IF-UNMODIFIED-SINCE
 * 
 * Conditional request - only if not modified since date
 */
const ifUnmodifiedSinceHeader = {
  name: 'If-Unmodified-Since',
  description: 'Conditional request - must not be modified',
  example: 'If-Unmodified-Since: Mon, 23 May 2024 00:00:00 GMT',
  usage: 'Returns 412 Precondition Failed if modified'
};

/**
 * MAX-FORWARDS
 * 
 * Maximum number of proxy forwards
 */
const maxForwardsHeader = {
  name: 'Max-Forwards',
  description: 'Maximum proxy forwards',
  example: 'Max-Forwards: 5',
  usage: 'Used with TRACE method for debugging'
};

/**
 * ORIGIN
 * 
 * Origin of request (for CORS)
 */
const originHeader = {
  name: 'Origin',
  description: 'Origin of request',
  example: 'Origin: https://example.com',
  usage: 'Used for CORS - tells server where request came from'
};

/**
 * PRAGMA
 * 
 * Implementation-specific directives (deprecated)
 */
const pragmaHeader = {
  name: 'Pragma',
  description: 'Implementation directives (deprecated)',
  example: 'Pragma: no-cache',
  usage: 'Deprecated - use Cache-Control instead'
};

/**
 * PROXY-AUTHORIZATION
 * 
 * Credentials for proxy authentication
 */
const proxyAuthorizationHeader = {
  name: 'Proxy-Authorization',
  description: 'Proxy authentication',
  example: 'Proxy-Authorization: Basic dXNlcm5hbWU6cGFzc3dvcmQ=',
  usage: 'Authenticate with proxy server'
};

/**
 * RANGE
 * 
 * Request partial content
 */
const rangeHeader = {
  name: 'Range',
  description: 'Request partial content',
  examples: [
    'Range: bytes=0-499',        // First 500 bytes
    'Range: bytes=500-999',      // Bytes 500-999
    'Range: bytes=-500',         // Last 500 bytes
    'Range: bytes=500-'          // From byte 500 to end
  ],
  usage: 'Resume downloads, stream content'
};

/**
 * REFERER
 * 
 * URL of page that linked to this request
 */
const refererHeader = {
  name: 'Referer',
  description: 'URL of referring page',
  example: 'Referer: https://example.com/page',
  usage: 'Tells server where user came from (note: misspelled in spec)'
};

/**
 * REFERER-POLICY
 * 
 * Control Referer header
 */
const refererPolicyHeader = {
  name: 'Referer-Policy',
  description: 'Control Referer header',
  examples: [
    'Referer-Policy: no-referrer',
    'Referer-Policy: no-referrer-when-downgrade',
    'Referer-Policy: origin',
    'Referer-Policy: origin-when-cross-origin',
    'Referer-Policy: same-origin',
    'Referer-Policy: strict-origin',
    'Referer-Policy: strict-origin-when-cross-origin',
    'Referer-Policy: unsafe-url'
  ],
  usage: 'Privacy control - when to send Referer header'
};

/**
 * TE
 * 
 * Transfer encodings client can accept
 */
const teHeader = {
  name: 'TE',
  description: 'Transfer encodings',
  example: 'TE: trailers, deflate',
  usage: 'Rarely used'
};

/**
 * UPGRADE
 * 
 * Request protocol upgrade
 */
const upgradeHeader = {
  name: 'Upgrade',
  description: 'Request protocol upgrade',
  example: 'Upgrade: websocket',
  usage: 'Upgrade HTTP connection to WebSocket'
};

/**
 * USER-AGENT
 * 
 * Client application identifier
 */
const userAgentHeader = {
  name: 'User-Agent',
  description: 'Client application identifier',
  example: 'User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  usage: 'Identifies browser/client making request'
};

/**
 * VIA
 * 
 * Proxies and gateways used
 */
const viaHeader = {
  name: 'Via',
  description: 'Proxies used',
  example: 'Via: 1.1 proxy1.example.com, 1.1 proxy2.example.com',
  usage: 'Tracks proxies in request chain'
};

/**
 * WARNING
 * 
 * Warning messages
 */
const warningHeader = {
  name: 'Warning',
  description: 'Warning messages',
  example: 'Warning: 199 - "Miscellaneous warning"',
  usage: 'Additional information about response'
};

// ============================================
// RESPONSE HEADERS
// ============================================

console.log('--- Response Headers ---\n');

/**
 * ACCEPT-RANGES
 * 
 * Server supports range requests
 */
const acceptRangesHeader = {
  name: 'Accept-Ranges',
  description: 'Server supports range requests',
  examples: [
    'Accept-Ranges: bytes',  // Server supports byte ranges
    'Accept-Ranges: none'    // Server doesn't support ranges
  ],
  usage: 'Tells client if server supports Range requests'
};

/**
 * AGE
 * 
 * Age of cached response
 */
const ageHeader = {
  name: 'Age',
  description: 'Age of cached response',
  example: 'Age: 3600',
  usage: 'How long response has been cached (in seconds)'
};

/**
 * ALLOW
 * 
 * HTTP methods allowed for resource
 */
const allowHeader = {
  name: 'Allow',
  description: 'Allowed HTTP methods',
  example: 'Allow: GET, POST, PUT, DELETE',
  usage: 'Used with 405 Method Not Allowed'
};

/**
 * ALT-SVC
 * 
 * Alternative service
 */
const altSvcHeader = {
  name: 'Alt-Svc',
  description: 'Alternative service',
  example: 'Alt-Svc: h2=":443"; ma=2592000',
  usage: 'Server suggests alternative service (e.g., HTTP/2)'
};

/**
 * CACHE-CONTROL
 * 
 * Caching directives (also used in requests)
 */
const cacheControlResponseHeader = {
  name: 'Cache-Control',
  description: 'Caching directives',
  examples: [
    'Cache-Control: public, max-age=3600',      // Public cache, 1 hour
    'Cache-Control: private, max-age=0',         // Private, no cache
    'Cache-Control: no-cache, must-revalidate', // Revalidate always
    'Cache-Control: immutable',                 // Never changes
    'Cache-Control: stale-while-revalidate=86400' // Can serve stale while revalidating
  ],
  usage: 'Control how response is cached'
};

/**
 * CONNECTION
 * 
 * Connection control (also used in requests)
 */
const connectionResponseHeader = {
  name: 'Connection',
  description: 'Connection control',
  examples: [
    'Connection: keep-alive',
    'Connection: close'
  ],
  usage: 'Control connection behavior'
};

/**
 * CONTENT-DISPOSITION
 * 
 * How to display content
 */
const contentDispositionHeader = {
  name: 'Content-Disposition',
  description: 'How to display content',
  examples: [
    'Content-Disposition: inline',                              // Display in browser
    'Content-Disposition: attachment',                         // Download
    'Content-Disposition: attachment; filename="file.pdf"',     // Download with filename
    'Content-Disposition: form-data; name="fieldname"'         // Form data
  ],
  usage: 'Control content display/download behavior'
};

/**
 * CONTENT-ENCODING
 * 
 * Encoding applied to content
 */
const contentEncodingHeader = {
  name: 'Content-Encoding',
  description: 'Encoding applied to content',
  examples: [
    'Content-Encoding: gzip',
    'Content-Encoding: deflate',
    'Content-Encoding: br',        // Brotli
    'Content-Encoding: identity'   // No encoding
  ],
  usage: 'Tells client how content is encoded'
};

/**
 * CONTENT-LANGUAGE
 * 
 * Language of content
 */
const contentLanguageHeader = {
  name: 'Content-Language',
  description: 'Language of content',
  example: 'Content-Language: en-US, fr',
  usage: 'Specifies language(s) of response'
};

/**
 * CONTENT-LENGTH
 * 
 * Size of response body
 */
const contentLengthResponseHeader = {
  name: 'Content-Length',
  description: 'Size of response body',
  example: 'Content-Length: 348',
  usage: 'Size of response in bytes'
};

/**
 * CONTENT-LOCATION
 * 
 * Alternate location for content
 */
const contentLocationHeader = {
  name: 'Content-Location',
  description: 'Alternate location for content',
  example: 'Content-Location: /api/users/123',
  usage: 'URL where content can be found'
};

/**
 * CONTENT-RANGE
 * 
 * Partial content range
 */
const contentRangeHeader = {
  name: 'Content-Range',
  description: 'Partial content range',
  example: 'Content-Range: bytes 0-499/1234',
  usage: 'Used with 206 Partial Content - indicates range returned'
};

/**
 * CONTENT-TYPE
 * 
 * Media type of response
 */
const contentTypeResponseHeader = {
  name: 'Content-Type',
  description: 'Media type of response',
  examples: [
    'Content-Type: application/json',
    'Content-Type: text/html; charset=utf-8',
    'Content-Type: image/png',
    'Content-Type: application/pdf'
  ],
  usage: 'Tells client how to interpret response'
};

/**
 * DATE
 * 
 * Date and time of response
 */
const dateResponseHeader = {
  name: 'Date',
  description: 'Date and time of response',
  example: 'Date: Mon, 23 May 2024 22:38:34 GMT',
  usage: 'Timestamp of response'
};

/**
 * ETAG
 * 
 * Entity tag for caching
 */
const etagHeader = {
  name: 'ETag',
  description: 'Entity tag for caching',
  examples: [
    'ETag: "abc123"',
    'ETag: W/"weak-tag"',  // Weak ETag
    'ETag: "33a64df551425fcc55e4d42a148795d9f25f89d4"'
  ],
  usage: 'Unique identifier for resource version - used for caching'
};

/**
 * EXPIRES
 * 
 * When response expires
 */
const expiresHeader = {
  name: 'Expires',
  description: 'When response expires',
  example: 'Expires: Mon, 24 May 2024 22:38:34 GMT',
  usage: 'Absolute expiration date (use Cache-Control instead)'
};

/**
 * LAST-MODIFIED
 * 
 * When resource was last modified
 */
const lastModifiedHeader = {
  name: 'Last-Modified',
  description: 'When resource was last modified',
  example: 'Last-Modified: Mon, 23 May 2024 00:00:00 GMT',
  usage: 'Used for conditional requests and caching'
};

/**
 * LINK
 * 
 * Related resources
 */
const linkHeader = {
  name: 'Link',
  description: 'Related resources',
  example: 'Link: </api/users>; rel="collection", </api/users/123>; rel="self"',
  usage: 'Links to related resources (HATEOAS)'
};

/**
 * LOCATION
 * 
 * URL for redirect
 */
const locationHeader = {
  name: 'Location',
  description: 'URL for redirect',
  example: 'Location: https://example.com/new-url',
  usage: 'Used with 3xx redirects - where to go'
};

/**
 * PROXY-AUTHENTICATE
 * 
 * Proxy authentication required
 */
const proxyAuthenticateHeader = {
  name: 'Proxy-Authenticate',
  description: 'Proxy authentication required',
  example: 'Proxy-Authenticate: Basic realm="Proxy"',
  usage: 'Used with 407 Proxy Authentication Required'
};

/**
 * RETRY-AFTER
 * 
 * When to retry request
 */
const retryAfterHeader = {
  name: 'Retry-After',
  description: 'When to retry request',
  examples: [
    'Retry-After: 120',                           // Retry after 120 seconds
    'Retry-After: Mon, 24 May 2024 00:00:00 GMT'  // Retry after date
  ],
  usage: 'Used with 503 Service Unavailable or 429 Too Many Requests'
};

/**
 * SERVER
 * 
 * Server software information
 */
const serverHeader = {
  name: 'Server',
  description: 'Server software information',
  examples: [
    'Server: Apache/2.4.1',
    'Server: nginx/1.18.0',
    'Server: cloudflare'
  ],
  usage: 'Identifies server software (can be security risk)'
};

/**
 * SET-COOKIE
 * 
 * Set cookies in browser
 */
const setCookieHeader = {
  name: 'Set-Cookie',
  description: 'Set cookies in browser',
  examples: [
    'Set-Cookie: sessionId=abc123; Path=/; HttpOnly',
    'Set-Cookie: theme=dark; Max-Age=3600; Secure; SameSite=Strict',
    'Set-Cookie: lang=en; Domain=.example.com; Path=/'
  ],
  attributes: {
    'Path': 'Cookie path',
    'Domain': 'Cookie domain',
    'Max-Age': 'Cookie expiration (seconds)',
    'Expires': 'Cookie expiration (date)',
    'Secure': 'Only send over HTTPS',
    'HttpOnly': 'Not accessible via JavaScript',
    'SameSite': 'Strict, Lax, or None'
  },
  usage: 'Server sets cookies in client browser'
};

/**
 * STRICT-TRANSPORT-SECURITY (HSTS)
 * 
 * Force HTTPS connections
 */
const hstsHeader = {
  name: 'Strict-Transport-Security',
  description: 'Force HTTPS connections',
  example: 'Strict-Transport-Security: max-age=31536000; includeSubDomains',
  usage: 'Tells browser to only use HTTPS for this domain'
};

/**
 * TRANSFER-ENCODING
 * 
 * Transfer encoding used
 */
const transferEncodingHeader = {
  name: 'Transfer-Encoding',
  description: 'Transfer encoding',
  example: 'Transfer-Encoding: chunked',
  usage: 'How content is encoded for transfer'
};

/**
 * VARY
 * 
 * Headers that affect response
 */
const varyHeader = {
  name: 'Vary',
  description: 'Headers that affect response',
  examples: [
    'Vary: Accept',
    'Vary: Accept-Encoding',
    'Vary: Accept-Language, User-Agent',
    'Vary: *'  // Every request is different
  ],
  usage: 'Tells cache which headers affect response content'
};

/**
 * WWW-AUTHENTICATE
 * 
 * Authentication required
 */
const wwwAuthenticateHeader = {
  name: 'WWW-Authenticate',
  description: 'Authentication required',
  example: 'WWW-Authenticate: Bearer realm="api"',
  usage: 'Used with 401 Unauthorized - how to authenticate'
};

/**
 * X-FRAME-OPTIONS
 * 
 * Control framing (clickjacking protection)
 */
const xFrameOptionsHeader = {
  name: 'X-Frame-Options',
  description: 'Control framing',
  examples: [
    'X-Frame-Options: DENY',      // Cannot be framed
    'X-Frame-Options: SAMEORIGIN', // Can be framed by same origin
    'X-Frame-Options: ALLOW-FROM https://example.com' // Can be framed by specific origin
  ],
  usage: 'Prevents clickjacking attacks'
};

/**
 * X-CONTENT-TYPE-OPTIONS
 * 
 * Prevent MIME type sniffing
 */
const xContentTypeOptionsHeader = {
  name: 'X-Content-Type-Options',
  description: 'Prevent MIME type sniffing',
  example: 'X-Content-Type-Options: nosniff',
  usage: 'Prevents browser from guessing content type'
};

/**
 * X-XSS-PROTECTION
 * 
 * XSS protection (deprecated)
 */
const xXssProtectionHeader = {
  name: 'X-XSS-Protection',
  description: 'XSS protection (deprecated)',
  example: 'X-XSS-Protection: 1; mode=block',
  usage: 'Deprecated - use Content-Security-Policy instead'
};

/**
 * CONTENT-SECURITY-POLICY (CSP)
 * 
 * Control resource loading
 */
const cspHeader = {
  name: 'Content-Security-Policy',
  description: 'Control resource loading',
  example: 'Content-Security-Policy: default-src \'self\'; script-src \'self\' \'unsafe-inline\'',
  usage: 'Prevents XSS attacks by controlling resource loading'
};

// ============================================
// PART 3: HTTP STATUS CODES - COMPLETE REFERENCE
// ============================================

console.log('\n\n=== HTTP STATUS CODES - COMPLETE REFERENCE ===\n');

/**
 * HTTP Status Codes are 3-digit numbers that indicate the result of an HTTP request.
 * 
 * Status Code Ranges:
 * - 1xx: Informational - Request received, continuing process
 * - 2xx: Success - Request successfully received, understood, and accepted
 * - 3xx: Redirection - Further action needed to complete request
 * - 4xx: Client Error - Request contains bad syntax or cannot be fulfilled
 * - 5xx: Server Error - Server failed to fulfill valid request
 */

// ============================================
// 1XX - INFORMATIONAL RESPONSES
// ============================================

console.log('--- 1xx Informational Responses ---\n');

/**
 * 100 CONTINUE
 * 
 * Meaning: Client should continue with request
 * When: Server received request headers, client should send body
 * Usage: Used with Expect: 100-continue header
 */
const status100 = {
  code: 100,
  name: 'Continue',
  description: 'Client should continue with request',
  when: 'Server received request headers, waiting for body',
  example: 'Client sends headers with Expect: 100-continue, server responds 100 Continue',
  usage: 'Optimization - client can check if server accepts request before sending large body'
};

/**
 * 101 SWITCHING PROTOCOLS
 * 
 * Meaning: Server is switching protocols
 * When: Server agrees to protocol upgrade (e.g., HTTP to WebSocket)
 * Usage: Used with Upgrade header
 */
const status101 = {
  code: 101,
  name: 'Switching Protocols',
  description: 'Server is switching protocols',
  when: 'Server agrees to protocol upgrade',
  example: 'Upgrade: websocket → Server responds 101 Switching Protocols',
  usage: 'Upgrade HTTP connection to WebSocket or HTTP/2'
};

/**
 * 102 PROCESSING (WebDAV)
 * 
 * Meaning: Request is being processed
 * When: Server received request but processing is not complete
 * Usage: Prevents timeout for long-running requests
 */
const status102 = {
  code: 102,
  name: 'Processing',
  description: 'Request is being processed',
  when: 'Server received request but processing is not complete',
  usage: 'Prevents timeout - server sends 102 to keep connection alive during processing'
};

/**
 * 103 EARLY HINTS
 * 
 * Meaning: Server is sending hints about resources
 * When: Server can send hints before final response
 * Usage: Performance optimization - allows browser to start loading resources early
 */
const status103 = {
  code: 103,
  name: 'Early Hints',
  description: 'Server is sending hints about resources',
  when: 'Server can send hints before final response',
  example: 'Link: </style.css>; rel=preload → Browser can start loading CSS early',
  usage: 'Performance optimization - allows early resource loading'
};

// ============================================
// 2XX - SUCCESS RESPONSES
// ============================================

console.log('--- 2xx Success Responses ---\n');

/**
 * 200 OK
 * 
 * Meaning: Request succeeded
 * When: Standard successful response
 * Usage: Most common success response
 */
const status200 = {
  code: 200,
  name: 'OK',
  description: 'Request succeeded',
  when: 'Standard successful response',
  example: 'GET /api/users/123 → Returns user data with 200 OK',
  usage: 'Most common success response - request completed successfully',
  common: true
};

/**
 * 201 CREATED
 * 
 * Meaning: Resource created successfully
 * When: POST request creates new resource
 * Usage: Resource creation successful
 */
const status201 = {
  code: 201,
  name: 'Created',
  description: 'Resource created successfully',
  when: 'POST request creates new resource',
  example: 'POST /api/users → Creates user, returns 201 with Location header',
  usage: 'Indicates new resource was created - should include Location header',
  common: true
};

/**
 * 202 ACCEPTED
 * 
 * Meaning: Request accepted for processing
 * When: Request accepted but not yet processed
 * Usage: Asynchronous processing
 */
const status202 = {
  code: 202,
  name: 'Accepted',
  description: 'Request accepted for processing',
  when: 'Request accepted but processing not complete',
  example: 'POST /api/jobs → Job queued, returns 202 Accepted',
  usage: 'Asynchronous processing - request will be processed later'
};

/**
 * 203 NON-AUTHORITATIVE INFORMATION
 * 
 * Meaning: Response modified by transforming proxy
 * When: Response modified from origin server
 * Usage: Rarely used
 */
const status203 = {
  code: 203,
  name: 'Non-Authoritative Information',
  description: 'Response modified by transforming proxy',
  when: 'Response modified from origin server',
  usage: 'Rarely used - indicates response was modified by proxy'
};

/**
 * 204 NO CONTENT
 * 
 * Meaning: Request succeeded but no content to return
 * When: Request successful but response body is empty
 * Usage: DELETE, PUT requests that don't return data
 */
const status204 = {
  code: 204,
  name: 'No Content',
  description: 'Request succeeded but no content to return',
  when: 'Request successful but response body is empty',
  example: 'DELETE /api/users/123 → Returns 204 No Content',
  usage: 'Common for DELETE, PUT requests - success but no data to return',
  common: true
};

/**
 * 205 RESET CONTENT
 * 
 * Meaning: Request succeeded, reset document view
 * When: Form submitted successfully, reset form
 * Usage: Form submissions
 */
const status205 = {
  code: 205,
  name: 'Reset Content',
  description: 'Request succeeded, reset document view',
  when: 'Form submitted successfully, reset form',
  usage: 'Rarely used - tells client to reset document view'
};

/**
 * 206 PARTIAL CONTENT
 * 
 * Meaning: Partial content returned
 * When: Range request successful
 * Usage: Resume downloads, streaming
 */
const status206 = {
  code: 206,
  name: 'Partial Content',
  description: 'Partial content returned',
  when: 'Range request successful',
  example: 'Range: bytes=0-499 → Returns 206 with first 500 bytes',
  usage: 'Resume downloads, video streaming, large file transfers',
  common: true
};

/**
 * 207 MULTI-STATUS (WebDAV)
 * 
 * Meaning: Multiple status codes for different resources
 * When: Multiple resources affected by request
 * Usage: WebDAV operations
 */
const status207 = {
  code: 207,
  name: 'Multi-Status',
  description: 'Multiple status codes for different resources',
  when: 'Multiple resources affected by request',
  usage: 'WebDAV - indicates multiple status codes in response body'
};

/**
 * 208 ALREADY REPORTED (WebDAV)
 * 
 * Meaning: Members already enumerated
 * When: DAV binding members already reported
 * Usage: WebDAV operations
 */
const status208 = {
  code: 208,
  name: 'Already Reported',
  description: 'Members already enumerated',
  when: 'DAV binding members already reported',
  usage: 'WebDAV - avoids listing same members multiple times'
};

/**
 * 226 IM USED (HTTP Delta Encoding)
 * 
 * Meaning: Server has fulfilled request using IM
 * When: Instance manipulation applied to current instance
 * Usage: HTTP Delta Encoding
 */
const status226 = {
  code: 226,
  name: 'IM Used',
  description: 'Server has fulfilled request using IM',
  when: 'Instance manipulation applied to current instance',
  usage: 'HTTP Delta Encoding - indicates instance manipulation was used'
};

// ============================================
// 3XX - REDIRECTION RESPONSES
// ============================================

console.log('--- 3xx Redirection Responses ---\n');

/**
 * 300 MULTIPLE CHOICES
 * 
 * Meaning: Multiple options for resource
 * When: Server has multiple representations
 * Usage: Rarely used
 */
const status300 = {
  code: 300,
  name: 'Multiple Choices',
  description: 'Multiple options for resource',
  when: 'Server has multiple representations',
  usage: 'Rarely used - server offers multiple options'
};

/**
 * 301 MOVED PERMANENTLY
 * 
 * Meaning: Resource moved permanently
 * When: Resource has new permanent URL
 * Usage: SEO - permanent redirects
 */
const status301 = {
  code: 301,
  name: 'Moved Permanently',
  description: 'Resource moved permanently',
  when: 'Resource has new permanent URL',
  example: 'GET /old-page → 301 → Location: /new-page',
  usage: 'Permanent redirect - search engines update URL, browsers cache redirect',
  common: true
};

/**
 * 302 FOUND (Temporary Redirect)
 * 
 * Meaning: Resource temporarily at different URL
 * When: Resource temporarily moved
 * Usage: Temporary redirects
 */
const status302 = {
  code: 302,
  name: 'Found',
  description: 'Resource temporarily at different URL',
  when: 'Resource temporarily moved',
  example: 'GET /page → 302 → Location: /temporary-page',
  usage: 'Temporary redirect - original method may be changed to GET',
  common: true
};

/**
 * 303 SEE OTHER
 * 
 * Meaning: Response at different URL
 * When: Redirect after POST (use GET for new URL)
 * Usage: Redirect after form submission
 */
const status303 = {
  code: 303,
  name: 'See Other',
  description: 'Response at different URL',
  when: 'Redirect after POST (use GET for new URL)',
  example: 'POST /form → 303 → Location: /success (use GET)',
  usage: 'Redirect after POST - always use GET for new URL',
  common: true
};

/**
 * 304 NOT MODIFIED
 * 
 * Meaning: Resource not modified since last request
 * When: Conditional request, resource unchanged
 * Usage: Caching - saves bandwidth
 */
const status304 = {
  code: 304,
  name: 'Not Modified',
  description: 'Resource not modified since last request',
  when: 'Conditional request, resource unchanged',
  example: 'If-Modified-Since: date → 304 if unchanged',
  usage: 'Caching optimization - no body returned, use cached version',
  common: true
};

/**
 * 305 USE PROXY (Deprecated)
 * 
 * Meaning: Use proxy (deprecated)
 * When: Resource must be accessed through proxy
 * Usage: Deprecated - security concerns
 */
const status305 = {
  code: 305,
  name: 'Use Proxy',
  description: 'Use proxy (deprecated)',
  when: 'Resource must be accessed through proxy',
  usage: 'Deprecated - security concerns, rarely used'
};

/**
 * 306 SWITCH PROXY (Unused)
 * 
 * Meaning: No longer used
 * When: Was used for proxy switching
 * Usage: Unused - reserved
 */
const status306 = {
  code: 306,
  name: 'Switch Proxy',
  description: 'No longer used',
  when: 'Was used for proxy switching',
  usage: 'Unused - reserved status code'
};

/**
 * 307 TEMPORARY REDIRECT
 * 
 * Meaning: Temporary redirect, preserve method
 * When: Resource temporarily moved, keep same method
 * Usage: Temporary redirects preserving HTTP method
 */
const status307 = {
  code: 307,
  name: 'Temporary Redirect',
  description: 'Temporary redirect, preserve method',
  when: 'Resource temporarily moved, keep same method',
  example: 'POST /api/users → 307 → POST /api/v2/users',
  usage: 'Temporary redirect - preserves original HTTP method',
  common: true
};

/**
 * 308 PERMANENT REDIRECT
 * 
 * Meaning: Permanent redirect, preserve method
 * When: Resource permanently moved, keep same method
 * Usage: Permanent redirects preserving HTTP method
 */
const status308 = {
  code: 308,
  name: 'Permanent Redirect',
  description: 'Permanent redirect, preserve method',
  when: 'Resource permanently moved, keep same method',
  example: 'POST /api/users → 308 → POST /api/v2/users',
  usage: 'Permanent redirect - preserves original HTTP method',
  common: true
};

// ============================================
// 4XX - CLIENT ERROR RESPONSES
// ============================================

console.log('--- 4xx Client Error Responses ---\n');

/**
 * 400 BAD REQUEST
 * 
 * Meaning: Request syntax error
 * When: Client sent malformed request
 * Usage: Invalid request format
 */
const status400 = {
  code: 400,
  name: 'Bad Request',
  description: 'Request syntax error',
  when: 'Client sent malformed request',
  example: 'Invalid JSON, missing required fields, malformed URL',
  usage: 'Client error - request cannot be processed due to syntax error',
  common: true
};

/**
 * 401 UNAUTHORIZED
 * 
 * Meaning: Authentication required
 * When: Request requires authentication
 * Usage: Missing or invalid credentials
 */
const status401 = {
  code: 401,
  name: 'Unauthorized',
  description: 'Authentication required',
  when: 'Request requires authentication',
  example: 'Missing Authorization header, invalid token',
  usage: 'Authentication required - client must authenticate',
  common: true
};

/**
 * 402 PAYMENT REQUIRED
 * 
 * Meaning: Payment required (reserved)
 * When: Reserved for future use
 * Usage: Not commonly used
 */
const status402 = {
  code: 402,
  name: 'Payment Required',
  description: 'Payment required (reserved)',
  when: 'Reserved for future use',
  usage: 'Reserved - not commonly implemented'
};

/**
 * 403 FORBIDDEN
 * 
 * Meaning: Server understood but refuses to fulfill
 * When: Client doesn't have permission
 * Usage: Authorization failure (not authentication)
 */
const status403 = {
  code: 403,
  name: 'Forbidden',
  description: 'Server understood but refuses to fulfill',
  when: 'Client doesn\'t have permission',
  example: 'User authenticated but lacks permission for resource',
  usage: 'Authorization failure - authenticated but not authorized',
  common: true
};

/**
 * 404 NOT FOUND
 * 
 * Meaning: Resource not found
 * When: Requested resource doesn't exist
 * Usage: Most common error - resource doesn't exist
 */
const status404 = {
  code: 404,
  name: 'Not Found',
  description: 'Resource not found',
  when: 'Requested resource doesn\'t exist',
  example: 'GET /api/users/999 → User doesn\'t exist',
  usage: 'Most common error - resource not found on server',
  common: true
};

/**
 * 405 METHOD NOT ALLOWED
 * 
 * Meaning: HTTP method not allowed
 * When: Method not supported for resource
 * Usage: Wrong HTTP method used
 */
const status405 = {
  code: 405,
  name: 'Method Not Allowed',
  description: 'HTTP method not allowed',
  when: 'Method not supported for resource',
  example: 'DELETE /api/users (only GET, POST allowed)',
  usage: 'Method not allowed - should include Allow header with allowed methods',
  common: true
};

/**
 * 406 NOT ACCEPTABLE
 * 
 * Meaning: No acceptable representation
 * When: Server can't produce acceptable response
 * Usage: Content negotiation failure
 */
const status406 = {
  code: 406,
  name: 'Not Acceptable',
  description: 'No acceptable representation',
  when: 'Server can\'t produce acceptable response',
  example: 'Accept: application/xml but server only has JSON',
  usage: 'Content negotiation failure - no acceptable format available'
};

/**
 * 407 PROXY AUTHENTICATION REQUIRED
 * 
 * Meaning: Proxy authentication required
 * When: Client must authenticate with proxy
 * Usage: Proxy authentication
 */
const status407 = {
  code: 407,
  name: 'Proxy Authentication Required',
  description: 'Proxy authentication required',
  when: 'Client must authenticate with proxy',
  usage: 'Proxy authentication - client must authenticate with proxy server'
};

/**
 * 408 REQUEST TIMEOUT
 * 
 * Meaning: Request took too long
 * When: Server didn't receive complete request in time
 * Usage: Request timeout
 */
const status408 = {
  code: 408,
  name: 'Request Timeout',
  description: 'Request took too long',
  when: 'Server didn\'t receive complete request in time',
  example: 'Client sends headers but doesn\'t send body in time',
  usage: 'Request timeout - server waited too long for request',
  common: true
};

/**
 * 409 CONFLICT
 * 
 * Meaning: Request conflicts with current state
 * When: Request conflicts with resource state
 * Usage: Concurrent modification conflicts
 */
const status409 = {
  code: 409,
  name: 'Conflict',
  description: 'Request conflicts with current state',
  when: 'Request conflicts with resource state',
  example: 'PUT request conflicts with current resource state',
  usage: 'Conflict - request cannot be completed due to conflict with current state',
  common: true
};

/**
 * 410 GONE
 * 
 * Meaning: Resource no longer available
 * When: Resource permanently removed
 * Usage: Resource permanently deleted
 */
const status410 = {
  code: 410,
  name: 'Gone',
  description: 'Resource no longer available',
  when: 'Resource permanently removed',
  example: 'Resource was deleted and will not be available again',
  usage: 'Permanent removal - resource is gone and will not return',
  common: true
};

/**
 * 411 LENGTH REQUIRED
 * 
 * Meaning: Content-Length header required
 * When: Server requires Content-Length but it's missing
 * Usage: Content-Length validation
 */
const status411 = {
  code: 411,
  name: 'Length Required',
  description: 'Content-Length header required',
  when: 'Server requires Content-Length but it\'s missing',
  usage: 'Content-Length required - server needs to know request body size'
};

/**
 * 412 PRECONDITION FAILED
 * 
 * Meaning: Precondition in request failed
 * When: Conditional request precondition not met
 * Usage: Conditional requests (If-Match, If-Unmodified-Since)
 */
const status412 = {
  code: 412,
  name: 'Precondition Failed',
  description: 'Precondition in request failed',
  when: 'Conditional request precondition not met',
  example: 'If-Match: "etag" but resource ETag doesn\'t match',
  usage: 'Precondition failed - conditional request condition not met',
  common: true
};

/**
 * 413 PAYLOAD TOO LARGE
 * 
 * Meaning: Request entity too large
 * When: Request body exceeds server limits
 * Usage: File upload size limits
 */
const status413 = {
  code: 413,
  name: 'Payload Too Large',
  description: 'Request entity too large',
  when: 'Request body exceeds server limits',
  example: 'File upload exceeds 10MB limit',
  usage: 'Payload too large - request body exceeds server size limit',
  common: true
};

/**
 * 414 URI TOO LONG
 * 
 * Meaning: URI too long
 * When: Request URL exceeds server limits
 * Usage: URL length limits
 */
const status414 = {
  code: 414,
  name: 'URI Too Long',
  description: 'URI too long',
  when: 'Request URL exceeds server limits',
  example: 'GET /api/users?param=very-long-string...',
  usage: 'URI too long - request URL exceeds server length limit'
};

/**
 * 415 UNSUPPORTED MEDIA TYPE
 * 
 * Meaning: Media type not supported
 * When: Content-Type not supported by server
 * Usage: Unsupported content type
 */
const status415 = {
  code: 415,
  name: 'Unsupported Media Type',
  description: 'Media type not supported',
  when: 'Content-Type not supported by server',
  example: 'Content-Type: application/xml but server only accepts JSON',
  usage: 'Unsupported media type - server cannot process request content type',
  common: true
};

/**
 * 416 RANGE NOT SATISFIABLE
 * 
 * Meaning: Range not satisfiable
 * When: Range request cannot be satisfied
 * Usage: Invalid range request
 */
const status416 = {
  code: 416,
  name: 'Range Not Satisfiable',
  description: 'Range not satisfiable',
  when: 'Range request cannot be satisfied',
  example: 'Range: bytes=1000-2000 but file is only 500 bytes',
  usage: 'Range not satisfiable - requested range cannot be fulfilled',
  common: true
};

/**
 * 417 EXPECTATION FAILED
 * 
 * Meaning: Expectation in Expect header failed
 * When: Server cannot meet Expect header requirement
 * Usage: Expect header handling
 */
const status417 = {
  code: 417,
  name: 'Expectation Failed',
  description: 'Expectation in Expect header failed',
  when: 'Server cannot meet Expect header requirement',
  example: 'Expect: 100-continue but server cannot accept request',
  usage: 'Expectation failed - server cannot meet Expect header requirement'
};

/**
 * 418 I'M A TEAPOT
 * 
 * Meaning: I'm a teapot (RFC 2324)
 * When: April Fools' joke
 * Usage: Humor - not meant for real use
 */
const status418 = {
  code: 418,
  name: 'I\'m a Teapot',
  description: 'I\'m a teapot (RFC 2324)',
  when: 'April Fools\' joke',
  usage: 'Humor - originally an April Fools\' joke, sometimes used for fun'
};

/**
 * 421 MISDIRECTED REQUEST
 * 
 * Meaning: Request misdirected
 * When: Request sent to server unable to produce response
 * Usage: HTTP/2 connection reuse issues
 */
const status421 = {
  code: 421,
  name: 'Misdirected Request',
  description: 'Request misdirected',
  when: 'Request sent to server unable to produce response',
  example: 'HTTP/2 connection reused for different authority',
  usage: 'Misdirected request - request sent to wrong server'
};

/**
 * 422 UNPROCESSABLE ENTITY (WebDAV)
 * 
 * Meaning: Request well-formed but semantically incorrect
 * When: Validation errors, semantic errors
 * Usage: API validation errors
 */
const status422 = {
  code: 422,
  name: 'Unprocessable Entity',
  description: 'Request well-formed but semantically incorrect',
  when: 'Validation errors, semantic errors',
  example: 'Missing required fields, invalid data format',
  usage: 'Validation errors - request syntax OK but cannot be processed',
  common: true
};

/**
 * 423 LOCKED (WebDAV)
 * 
 * Meaning: Resource is locked
 * When: Resource is locked by another request
 * Usage: WebDAV locking
 */
const status423 = {
  code: 423,
  name: 'Locked',
  description: 'Resource is locked',
  when: 'Resource is locked by another request',
  usage: 'WebDAV - resource is locked and cannot be modified'
};

/**
 * 424 FAILED DEPENDENCY (WebDAV)
 * 
 * Meaning: Request failed due to failed dependency
 * When: Request depends on another request that failed
 * Usage: WebDAV operations
 */
const status424 = {
  code: 424,
  name: 'Failed Dependency',
  description: 'Request failed due to failed dependency',
  when: 'Request depends on another request that failed',
  usage: 'WebDAV - request failed because dependency failed'
};

/**
 * 425 TOO EARLY
 * 
 * Meaning: Server unwilling to process request
 * When: Server risks processing duplicate request
 * Usage: Replay attack prevention
 */
const status425 = {
  code: 425,
  name: 'Too Early',
  description: 'Server unwilling to process request',
  when: 'Server risks processing duplicate request',
  usage: 'Replay attack prevention - request sent too early'
};

/**
 * 426 UPGRADE REQUIRED
 * 
 * Meaning: Client should upgrade protocol
 * When: Server requires protocol upgrade
 * Usage: Protocol upgrade required
 */
const status426 = {
  code: 426,
  name: 'Upgrade Required',
  description: 'Client should upgrade protocol',
  when: 'Server requires protocol upgrade',
  example: 'Server requires HTTP/2, client using HTTP/1.1',
  usage: 'Protocol upgrade required - client must upgrade to continue'
};

/**
 * 428 PRECONDITION REQUIRED
 * 
 * Meaning: Origin server requires conditional request
 * When: Server requires conditional request
 * Usage: Prevents lost update problem
 */
const status428 = {
  code: 428,
  name: 'Precondition Required',
  description: 'Origin server requires conditional request',
  when: 'Server requires conditional request',
  example: 'Server requires If-Match header to prevent lost updates',
  usage: 'Precondition required - prevents lost update problem'
};

/**
 * 429 TOO MANY REQUESTS
 * 
 * Meaning: Too many requests in time period
 * When: Rate limit exceeded
 * Usage: Rate limiting
 */
const status429 = {
  code: 429,
  name: 'Too Many Requests',
  description: 'Too many requests in time period',
  when: 'Rate limit exceeded',
  example: 'More than 100 requests per minute',
  usage: 'Rate limiting - too many requests, should include Retry-After header',
  common: true
};

/**
 * 431 REQUEST HEADER FIELDS TOO LARGE
 * 
 * Meaning: Request headers too large
 * When: Headers exceed server size limit
 * Usage: Header size limits
 */
const status431 = {
  code: 431,
  name: 'Request Header Fields Too Large',
  description: 'Request headers too large',
  when: 'Headers exceed server size limit',
  usage: 'Headers too large - request headers exceed server size limit'
};

/**
 * 451 UNAVAILABLE FOR LEGAL REASONS
 * 
 * Meaning: Resource unavailable for legal reasons
 * When: Content blocked due to legal requirements
 * Usage: Content blocking (DMCA, etc.)
 */
const status451 = {
  code: 451,
  name: 'Unavailable For Legal Reasons',
  description: 'Resource unavailable for legal reasons',
  when: 'Content blocked due to legal requirements',
  example: 'Content blocked due to DMCA takedown',
  usage: 'Legal blocking - resource unavailable due to legal reasons'
};

// ============================================
// 5XX - SERVER ERROR RESPONSES
// ============================================

console.log('--- 5xx Server Error Responses ---\n');

/**
 * 500 INTERNAL SERVER ERROR
 * 
 * Meaning: Server encountered error
 * When: Unexpected server error
 * Usage: Generic server error
 */
const status500 = {
  code: 500,
  name: 'Internal Server Error',
  description: 'Server encountered error',
  when: 'Unexpected server error',
  example: 'Unhandled exception, database error, code bug',
  usage: 'Generic server error - something went wrong on server',
  common: true
};

/**
 * 501 NOT IMPLEMENTED
 * 
 * Meaning: Server doesn't support functionality
 * When: Method or feature not implemented
 * Usage: Unsupported functionality
 */
const status501 = {
  code: 501,
  name: 'Not Implemented',
  description: 'Server doesn\'t support functionality',
  when: 'Method or feature not implemented',
  example: 'Server doesn\'t support PATCH method',
  usage: 'Not implemented - server doesn\'t support requested functionality'
};

/**
 * 502 BAD GATEWAY
 * 
 * Meaning: Invalid response from upstream server
 * When: Gateway/proxy received invalid response
 * Usage: Gateway errors
 */
const status502 = {
  code: 502,
  name: 'Bad Gateway',
  description: 'Invalid response from upstream server',
  when: 'Gateway/proxy received invalid response',
  example: 'Reverse proxy cannot get valid response from backend',
  usage: 'Gateway error - proxy received invalid response from upstream',
  common: true
};

/**
 * 503 SERVICE UNAVAILABLE
 * 
 * Meaning: Server temporarily unavailable
 * When: Server overloaded or under maintenance
 * Usage: Temporary unavailability
 */
const status503 = {
  code: 503,
  name: 'Service Unavailable',
  description: 'Server temporarily unavailable',
  when: 'Server overloaded or under maintenance',
  example: 'Server down for maintenance, too many requests',
  usage: 'Service unavailable - should include Retry-After header',
  common: true
};

/**
 * 504 GATEWAY TIMEOUT
 * 
 * Meaning: Gateway didn't receive timely response
 * When: Upstream server didn't respond in time
 * Usage: Gateway timeout
 */
const status504 = {
  code: 504,
  name: 'Gateway Timeout',
  description: 'Gateway didn\'t receive timely response',
  when: 'Upstream server didn\'t respond in time',
  example: 'Reverse proxy timeout waiting for backend',
  usage: 'Gateway timeout - upstream server didn\'t respond in time',
  common: true
};

/**
 * 505 HTTP VERSION NOT SUPPORTED
 * 
 * Meaning: HTTP version not supported
 * When: Server doesn't support HTTP version
 * Usage: Unsupported HTTP version
 */
const status505 = {
  code: 505,
  name: 'HTTP Version Not Supported',
  description: 'HTTP version not supported',
  when: 'Server doesn\'t support HTTP version',
  example: 'Client uses HTTP/2 but server only supports HTTP/1.1',
  usage: 'HTTP version not supported - server cannot handle request HTTP version'
};

/**
 * 506 VARIANT ALSO NEGOTIATES
 * 
 * Meaning: Server has internal configuration error
 * When: Transparent content negotiation error
 * Usage: Content negotiation errors
 */
const status506 = {
  code: 506,
  name: 'Variant Also Negotiates',
  description: 'Server has internal configuration error',
  when: 'Transparent content negotiation error',
  usage: 'Content negotiation error - server configuration problem'
};

/**
 * 507 INSUFFICIENT STORAGE (WebDAV)
 * 
 * Meaning: Insufficient storage to complete request
 * When: Server doesn't have enough storage
 * Usage: Storage quota exceeded
 */
const status507 = {
  code: 507,
  name: 'Insufficient Storage',
  description: 'Insufficient storage to complete request',
  when: 'Server doesn\'t have enough storage',
  usage: 'WebDAV - insufficient storage to complete request'
};

/**
 * 508 LOOP DETECTED (WebDAV)
 * 
 * Meaning: Infinite loop detected
 * When: Server detected infinite loop processing request
 * Usage: WebDAV operation loops
 */
const status508 = {
  code: 508,
  name: 'Loop Detected',
  description: 'Infinite loop detected',
  when: 'Server detected infinite loop processing request',
  usage: 'WebDAV - infinite loop detected in operation'
};

/**
 * 510 NOT EXTENDED
 * 
 * Meaning: Further extensions required
 * When: Server requires extensions not in request
 * Usage: HTTP extensions
 */
const status510 = {
  code: 510,
  name: 'Not Extended',
  description: 'Further extensions required',
  when: 'Server requires extensions not in request',
  usage: 'HTTP extensions - server requires extensions not present'
};

/**
 * 511 NETWORK AUTHENTICATION REQUIRED
 * 
 * Meaning: Network authentication required
 * When: Client needs to authenticate to access network
 * Usage: Captive portals
 */
const status511 = {
  code: 511,
  name: 'Network Authentication Required',
  description: 'Network authentication required',
  when: 'Client needs to authenticate to access network',
  example: 'WiFi captive portal - need to login',
  usage: 'Network authentication - client must authenticate to access network'
};

// ============================================
// STATUS CODE SUMMARY
// ============================================

console.log('\n--- Status Code Summary ---\n');

/**
 * MOST COMMON STATUS CODES:
 * 
 * Success (2xx):
 * - 200 OK - Standard success
 * - 201 Created - Resource created
 * - 204 No Content - Success, no body
 * 
 * Redirection (3xx):
 * - 301 Moved Permanently - Permanent redirect
 * - 302 Found - Temporary redirect
 * - 304 Not Modified - Use cached version
 * 
 * Client Error (4xx):
 * - 400 Bad Request - Invalid request
 * - 401 Unauthorized - Authentication required
 * - 403 Forbidden - No permission
 * - 404 Not Found - Resource not found
 * - 422 Unprocessable Entity - Validation error
 * - 429 Too Many Requests - Rate limit
 * 
 * Server Error (5xx):
 * - 500 Internal Server Error - Server error
 * - 502 Bad Gateway - Gateway error
 * - 503 Service Unavailable - Temporarily unavailable
 * - 504 Gateway Timeout - Gateway timeout
 */

/**
 * STATUS CODE RANGES:
 * 
 * 1xx - Informational: Request received, continuing
 * 2xx - Success: Request successfully received and processed
 * 3xx - Redirection: Further action needed
 * 4xx - Client Error: Request contains error
 * 5xx - Server Error: Server failed to process request
 */

/**
 * WHEN TO USE WHICH STATUS CODE:
 * 
 * Success:
 * - 200: Standard GET, PUT, PATCH success
 * - 201: POST creates new resource
 * - 204: DELETE, PUT with no body
 * 
 * Redirection:
 * - 301: Permanent URL change (SEO)
 * - 302: Temporary redirect (old way)
 * - 307: Temporary redirect (preserve method)
 * - 308: Permanent redirect (preserve method)
 * - 304: Caching optimization
 * 
 * Client Errors:
 * - 400: Bad request syntax
 * - 401: Not authenticated
 * - 403: Authenticated but not authorized
 * - 404: Resource doesn't exist
 * - 409: Conflict (concurrent modification)
 * - 422: Validation errors
 * - 429: Rate limiting
 * 
 * Server Errors:
 * - 500: Unexpected server error
 * - 502: Gateway/proxy error
 * - 503: Temporarily unavailable
 * - 504: Gateway timeout
 */

// ============================================
// PART 4: PRACTICAL EXAMPLES & USE CASES
// ============================================

console.log('\n\n=== PRACTICAL EXAMPLES & USE CASES ===\n');

// ============================================
// 1. COMPLETE HTTP REQUEST/RESPONSE EXAMPLES
// ============================================

console.log('--- Complete HTTP Examples ---\n');

/**
 * EXAMPLE 1: GET Request
 */
const getRequestExample = `
GET /api/users/123 HTTP/1.1
Host: api.example.com
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
Accept: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Cache-Control: no-cache

`;

const getResponseExample = `
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 156
Date: Mon, 23 May 2024 22:38:34 GMT
Cache-Control: private, max-age=3600
ETag: "abc123def456"
Last-Modified: Mon, 23 May 2024 00:00:00 GMT

{
  "id": 123,
  "name": "John Doe",
  "email": "john@example.com",
  "created_at": "2024-01-01T00:00:00Z"
}
`;

/**
 * EXAMPLE 2: POST Request (Create)
 */
const postRequestExample = `
POST /api/users HTTP/1.1
Host: api.example.com
Content-Type: application/json
Content-Length: 89
Authorization: Bearer token123
Accept: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "age": 30
}
`;

const postResponseExample = `
HTTP/1.1 201 Created
Content-Type: application/json
Content-Length: 156
Location: /api/users/124
Date: Mon, 23 May 2024 22:38:34 GMT

{
  "id": 124,
  "name": "Jane Doe",
  "email": "jane@example.com",
  "age": 30,
  "created_at": "2024-05-23T22:38:34Z"
}
`;

/**
 * EXAMPLE 3: PUT Request (Update)
 */
const putRequestExample = `
PUT /api/users/123 HTTP/1.1
Host: api.example.com
Content-Type: application/json
Content-Length: 89
Authorization: Bearer token123
If-Match: "abc123def456"

{
  "id": 123,
  "name": "John Updated",
  "email": "john.updated@example.com",
  "age": 31
}
`;

const putResponseExample = `
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 156
ETag: "xyz789ghi012"
Date: Mon, 23 May 2024 22:38:34 GMT

{
  "id": 123,
  "name": "John Updated",
  "email": "john.updated@example.com",
  "age": 31,
  "updated_at": "2024-05-23T22:38:34Z"
}
`;

/**
 * EXAMPLE 4: DELETE Request
 */
const deleteRequestExample = `
DELETE /api/users/123 HTTP/1.1
Host: api.example.com
Authorization: Bearer token123
If-Match: "xyz789ghi012"

`;

const deleteResponseExample = `
HTTP/1.1 204 No Content
Date: Mon, 23 May 2024 22:38:34 GMT

`;

/**
 * EXAMPLE 5: Conditional Request (304 Not Modified)
 */
const conditionalRequestExample = `
GET /api/users/123 HTTP/1.1
Host: api.example.com
If-None-Match: "abc123def456"
If-Modified-Since: Mon, 23 May 2024 00:00:00 GMT

`;

const conditionalResponseExample = `
HTTP/1.1 304 Not Modified
ETag: "abc123def456"
Date: Mon, 23 May 2024 22:38:34 GMT
Cache-Control: private, max-age=3600

`;

/**
 * EXAMPLE 6: Error Response (404 Not Found)
 */
const errorRequestExample = `
GET /api/users/999 HTTP/1.1
Host: api.example.com
Accept: application/json

`;

const errorResponseExample = `
HTTP/1.1 404 Not Found
Content-Type: application/json
Content-Length: 72
Date: Mon, 23 May 2024 22:38:34 GMT

{
  "error": "Not Found",
  "message": "User with id 999 does not exist",
  "status": 404
}
`;

/**
 * EXAMPLE 7: Authentication Error (401 Unauthorized)
 */
const authErrorResponseExample = `
HTTP/1.1 401 Unauthorized
Content-Type: application/json
WWW-Authenticate: Bearer realm="api", error="invalid_token"
Content-Length: 85
Date: Mon, 23 May 2024 22:38:34 GMT

{
  "error": "Unauthorized",
  "message": "Invalid or expired token",
  "status": 401
}
`;

/**
 * EXAMPLE 8: Validation Error (422 Unprocessable Entity)
 */
const validationErrorResponseExample = `
HTTP/1.1 422 Unprocessable Entity
Content-Type: application/json
Content-Length: 156
Date: Mon, 23 May 2024 22:38:34 GMT

{
  "error": "Validation Error",
  "message": "The request data is invalid",
  "status": 422,
  "errors": {
    "email": ["Email is required", "Email must be valid"],
    "age": ["Age must be a number", "Age must be between 18 and 100"]
  }
}
`;

// ============================================
// 2. REAL-WORLD USE CASES
// ============================================

console.log('--- Real-World Use Cases ---\n');

/**
 * USE CASE 1: RESTful API Design
 * 
 * GET    /api/users        → 200 OK (list users)
 * GET    /api/users/123    → 200 OK (get user)
 * POST   /api/users        → 201 Created (create user)
 * PUT    /api/users/123    → 200 OK (update user)
 * PATCH  /api/users/123    → 200 OK (partial update)
 * DELETE /api/users/123    → 204 No Content (delete user)
 */

/**
 * USE CASE 2: Caching Strategy
 * 
 * First Request:
 * GET /api/users/123
 * Response: 200 OK, ETag: "abc123", Cache-Control: max-age=3600
 * 
 * Second Request (within 1 hour):
 * GET /api/users/123
 * If-None-Match: "abc123"
 * Response: 304 Not Modified (use cached version)
 */

/**
 * USE CASE 3: Pagination
 * 
 * GET /api/users?page=1&limit=10
 * Response: 200 OK
 * Headers: Link: </api/users?page=2>; rel="next"
 * Body: { data: [...], pagination: { page: 1, limit: 10, total: 100 } }
 */

/**
 * USE CASE 4: File Upload
 * 
 * POST /api/upload
 * Content-Type: multipart/form-data; boundary=----WebKitFormBoundary
 * Content-Length: 1024000
 * 
 * Body: multipart form data with file
 * Response: 201 Created, Location: /api/files/123
 */

/**
 * USE CASE 5: Rate Limiting
 * 
 * Request 1-100: 200 OK
 * Request 101: 429 Too Many Requests
 * Headers: Retry-After: 60
 * Body: { error: "Rate limit exceeded", retry_after: 60 }
 */

/**
 * USE CASE 6: Authentication Flow
 * 
 * 1. POST /api/auth/login
 *    Body: { email, password }
 *    Response: 200 OK, Set-Cookie: sessionId=abc123
 * 
 * 2. GET /api/users/me
 *    Cookie: sessionId=abc123
 *    Response: 200 OK (user data)
 * 
 * 3. GET /api/users/me (expired session)
 *    Cookie: sessionId=expired
 *    Response: 401 Unauthorized
 */

/**
 * USE CASE 7: Optimistic Concurrency Control
 * 
 * 1. GET /api/users/123
 *    Response: 200 OK, ETag: "abc123"
 * 
 * 2. PUT /api/users/123
 *    If-Match: "abc123"
 *    Response: 200 OK, ETag: "xyz789"
 * 
 * 3. PUT /api/users/123 (stale ETag)
 *    If-Match: "abc123"
 *    Response: 412 Precondition Failed
 */

/**
 * USE CASE 8: Redirects
 * 
 * Old URL: GET /old-page
 * Response: 301 Moved Permanently
 * Location: /new-page
 * 
 * Browser automatically redirects to /new-page
 */

/**
 * USE CASE 9: CORS Preflight
 * 
 * 1. OPTIONS /api/users
 *    Origin: https://example.com
 *    Access-Control-Request-Method: POST
 *    Response: 200 OK
 *    Access-Control-Allow-Origin: https://example.com
 *    Access-Control-Allow-Methods: GET, POST, PUT, DELETE
 * 
 * 2. POST /api/users
 *    Origin: https://example.com
 *    Response: 201 Created
 */

/**
 * USE CASE 10: Error Handling
 * 
 * Client Error (4xx):
 * - 400: Invalid JSON, missing fields
 * - 401: Missing/invalid token
 * - 403: User doesn't have permission
 * - 404: Resource doesn't exist
 * - 409: Concurrent modification conflict
 * - 422: Validation errors
 * - 429: Rate limit exceeded
 * 
 * Server Error (5xx):
 * - 500: Unexpected error (log for investigation)
 * - 502: Backend service down
 * - 503: Server overloaded (retry later)
 * - 504: Backend timeout (retry later)
 */

// ============================================
// 3. BEST PRACTICES
// ============================================

console.log('--- Best Practices ---\n');

/**
 * STATUS CODE BEST PRACTICES:
 * 
 * 1. Use appropriate status codes
 *    - Don't always return 200 for errors
 *    - Use 201 for creation, 204 for deletion
 *    - Use 4xx for client errors, 5xx for server errors
 * 
 * 2. Include helpful error messages
 *    - 400: Explain what's wrong with request
 *    - 401: Explain authentication issue
 *    - 404: Resource not found (don't reveal if resource exists)
 *    - 422: List validation errors
 * 
 * 3. Use headers effectively
 *    - ETag for caching
 *    - Location for redirects and created resources
 *    - Content-Type for proper parsing
 *    - Cache-Control for caching strategy
 * 
 * 4. Security headers
 *    - X-Frame-Options: Prevent clickjacking
 *    - X-Content-Type-Options: Prevent MIME sniffing
 *    - Content-Security-Policy: Prevent XSS
 *    - Strict-Transport-Security: Force HTTPS
 * 
 * 5. Caching strategy
 *    - Use ETag and Last-Modified for validation
 *    - Set appropriate Cache-Control
 *    - Use 304 Not Modified for unchanged resources
 * 
 * 6. Rate limiting
 *    - Return 429 with Retry-After header
 *    - Include rate limit info in headers
 *    - Provide clear error messages
 * 
 * 7. Versioning
 *    - Use URL versioning: /api/v1/users
 *    - Or header versioning: Accept: application/vnd.api+json;version=1
 * 
 * 8. Pagination
 *    - Use Link header for navigation
 *    - Include pagination info in response
 *    - Support page and cursor-based pagination
 */

// ============================================
// 4. COMMON MISTAKES TO AVOID
// ============================================

console.log('--- Common Mistakes to Avoid ---\n');

/**
 * COMMON MISTAKES:
 * 
 * 1. ❌ Always returning 200 OK for errors
 *    ✅ Use appropriate status codes (4xx, 5xx)
 * 
 * 2. ❌ Returning 200 OK for DELETE
 *    ✅ Use 204 No Content for successful DELETE
 * 
 * 3. ❌ Using 302 for permanent redirects
 *    ✅ Use 301 for permanent, 307/308 for temporary
 * 
 * 4. ❌ Not including Location header with 201 Created
 *    ✅ Always include Location header for created resources
 * 
 * 5. ❌ Not using ETag for caching
 *    ✅ Use ETag and conditional requests for efficient caching
 * 
 * 6. ❌ Returning 500 for validation errors
 *    ✅ Use 422 Unprocessable Entity for validation errors
 * 
 * 7. ❌ Not setting Content-Type header
 *    ✅ Always set Content-Type for proper parsing
 * 
 * 8. ❌ Exposing sensitive information in error messages
 *    ✅ Don't reveal internal errors, database structure, etc.
 * 
 * 9. ❌ Not handling CORS properly
 *    ✅ Set appropriate CORS headers for cross-origin requests
 * 
 * 10. ❌ Not using HTTPS
 *     ✅ Always use HTTPS in production
 */

// ============================================
// 5. DEBUGGING HTTP REQUESTS
// ============================================

console.log('--- Debugging HTTP Requests ---\n');

/**
 * TOOLS FOR DEBUGGING:
 * 
 * Browser DevTools:
 * - Network tab: See all requests/responses
 * - Headers: View request/response headers
 * - Preview/Response: View response body
 * - Timing: See request timing breakdown
 * 
 * Command Line:
 * - curl: Make HTTP requests from terminal
 * - httpie: User-friendly HTTP client
 * - wget: Download files via HTTP
 * 
 * Examples:
 * 
 * curl -X GET https://api.example.com/users/123 \
 *   -H "Authorization: Bearer token123" \
 *   -H "Accept: application/json" \
 *   -v
 * 
 * http GET https://api.example.com/users/123 \
 *   Authorization:"Bearer token123" \
 *   Accept:application/json
 */

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. HTTP is the foundation of web communication
 *    - Client-server model
 *    - Request-response cycle
 *    - Stateless protocol
 * 
 * 2. HTTP Versions:
 *    - HTTP/1.1: Most common today
 *    - HTTP/2: Better performance
 *    - HTTP/3: Latest, fastest
 * 
 * 3. HTTP Methods:
 *    - GET: Retrieve data
 *    - POST: Create resource
 *    - PUT: Replace resource
 *    - PATCH: Partial update
 *    - DELETE: Remove resource
 * 
 * 4. HTTP Headers:
 *    - Request headers: Tell server about client
 *    - Response headers: Tell client about response
 *    - Important: Content-Type, Authorization, Cache-Control, ETag
 * 
 * 5. HTTP Status Codes:
 *    - 2xx: Success
 *    - 3xx: Redirection
 *    - 4xx: Client error
 *    - 5xx: Server error
 * 
 * 6. Best Practices:
 *    - Use appropriate status codes
 *    - Include helpful error messages
 *    - Use headers effectively
 *    - Implement proper caching
 *    - Handle errors gracefully
 *    - Use HTTPS in production
 * 
 * 7. Common Status Codes:
 *    - 200 OK: Success
 *    - 201 Created: Resource created
 *    - 204 No Content: Success, no body
 *    - 301/308: Permanent redirect
 *    - 304 Not Modified: Use cache
 *    - 400 Bad Request: Invalid request
 *    - 401 Unauthorized: Not authenticated
 *    - 403 Forbidden: Not authorized
 *    - 404 Not Found: Resource doesn't exist
 *    - 422 Unprocessable Entity: Validation error
 *    - 429 Too Many Requests: Rate limit
 *    - 500 Internal Server Error: Server error
 *    - 503 Service Unavailable: Temporarily unavailable
 * 
 * Understanding HTTP is essential for:
 * - Web development
 * - API design
 * - Debugging
 * - Performance optimization
 * - Security
 */
