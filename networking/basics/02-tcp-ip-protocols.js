/**
 * ============================================
 * TCP/IP PROTOCOLS
 * ============================================
 * 
 * 1. TCP (Transmission Control Protocol)
 * 2. UDP (User Datagram Protocol)
 * 3. IP (Internet Protocol)
 * 4. HTTP/HTTPS
 * 5. DNS
 * 6. Multiple Examples
 */

// ============================================
// 1. TCP (TRANSMISSION CONTROL PROTOCOL)
// ============================================

/**
 * TCP:
 * 
 * Connection-oriented protocol.
 * Reliable delivery.
 * Ordered packets.
 * Error checking.
 * Flow control.
 * 
 * Features:
 * - Three-way handshake
 * - Acknowledgments
 * - Retransmission
 * - Congestion control
 * 
 * Use Cases:
 * - Web browsing (HTTP)
 * - Email (SMTP)
 * - File transfer (FTP)
 * - Database connections
 */

// TCP Connection Example (Node.js)
const tcpExample = `
const net = require('net');

// TCP Server
const server = net.createServer((socket) => {
  console.log('Client connected');
  
  socket.on('data', (data) => {
    console.log('Received:', data.toString());
    socket.write('Echo: ' + data);
  });
  
  socket.on('end', () => {
    console.log('Client disconnected');
  });
});

server.listen(3000, () => {
  console.log('TCP Server listening on port 3000');
});

// TCP Client
const client = net.createConnection({ port: 3000 }, () => {
  console.log('Connected to server');
  client.write('Hello Server!');
});

client.on('data', (data) => {
  console.log('Received:', data.toString());
  client.end();
});
`;

// ============================================
// 2. UDP (USER DATAGRAM PROTOCOL)
// ============================================

/**
 * UDP:
 * 
 * Connectionless protocol.
 * Fast delivery.
 * No guarantees.
 * No ordering.
 * No error recovery.
 * 
 * Features:
 * - Low overhead
 * - Fast
 * - No connection setup
 * 
 * Use Cases:
 * - Video streaming
 * - Online gaming
 * - DNS queries
 * - VoIP
 */

// UDP Example (Node.js)
const udpExample = `
const dgram = require('dgram');

// UDP Server
const server = dgram.createSocket('udp4');

server.on('message', (msg, rinfo) => {
  console.log(\`Received: \${msg} from \${rinfo.address}:\${rinfo.port}\`);
});

server.bind(3000, () => {
  console.log('UDP Server listening on port 3000');
});

// UDP Client
const client = dgram.createSocket('udp4');
const message = Buffer.from('Hello Server!');

client.send(message, 3000, 'localhost', (err) => {
  if (err) {
    console.error('Error:', err);
  } else {
    console.log('Message sent');
    client.close();
  }
});
`;

// ============================================
// 3. IP (INTERNET PROTOCOL)
// ============================================

/**
 * IP:
 * 
 * Network layer protocol.
 * Routing packets.
 * Logical addressing.
 * 
 * IPv4:
 * - 32-bit addresses
 * - 4.3 billion addresses
 * - Format: 192.168.1.1
 * 
 * IPv6:
 * - 128-bit addresses
 * - Virtually unlimited
 * - Format: 2001:0db8:85a3::8a2e:0370:7334
 * 
 * IP Address Classes:
 * - Class A: 1.0.0.0 to 126.255.255.255
 * - Class B: 128.0.0.0 to 191.255.255.255
 * - Class C: 192.0.0.0 to 223.255.255.255
 * - Private: 10.0.0.0, 172.16.0.0, 192.168.0.0
 */

// ============================================
// 4. HTTP/HTTPS
// ============================================

/**
 * HTTP (HyperText Transfer Protocol):
 * 
 * Application layer protocol.
 * Request-response model.
 * Stateless.
 * Port 80.
 * 
 * HTTPS:
 * 
 * HTTP over SSL/TLS.
 * Encrypted.
 * Port 443.
 * Secure.
 */

// HTTP Request Example
const httpExample = `
// HTTP Client Request
const http = require('http');

const options = {
  hostname: 'www.example.com',
  port: 80,
  path: '/',
  method: 'GET'
};

const req = http.request(options, (res) => {
  console.log(\`Status: \${res.statusCode}\`);
  console.log(\`Headers: \${JSON.stringify(res.headers)}\`);
  
  res.on('data', (chunk) => {
    console.log('Body:', chunk.toString());
  });
});

req.on('error', (e) => {
  console.error(\`Problem: \${e.message}\`);
});

req.end();
`;

// ============================================
// 5. DNS (DOMAIN NAME SYSTEM)
// ============================================

/**
 * DNS:
 * 
 * Translates domain names to IP addresses.
 * Hierarchical system.
 * 
 * Process:
 * 1. Query local cache
 * 2. Query DNS server
 * 3. Recursive/Iterative resolution
 * 4. Return IP address
 * 
 * Record Types:
 * - A: IPv4 address
 * - AAAA: IPv6 address
 * - CNAME: Alias
 * - MX: Mail exchange
 * - NS: Name server
 * - TXT: Text records
 */

// DNS Lookup Example
const dnsExample = `
const dns = require('dns');

// Lookup IP address
dns.lookup('www.google.com', (err, address, family) => {
  console.log('Address:', address);
  console.log('Family:', family);
});

// Resolve all addresses
dns.resolve4('www.google.com', (err, addresses) => {
  if (err) throw err;
  console.log('Addresses:', addresses);
});

// Reverse lookup
dns.reverse('8.8.8.8', (err, hostnames) => {
  if (err) throw err;
  console.log('Hostnames:', hostnames);
});
`;

// ============================================
// SUMMARY
// ============================================

/**
 * TCP/IP PROTOCOLS SUMMARY:
 * 
 * 1. TCP: Reliable, connection-oriented
 * 2. UDP: Fast, connectionless
 * 3. IP: Network layer, routing
 * 4. HTTP/HTTPS: Application layer, web
 * 5. DNS: Domain name resolution
 */