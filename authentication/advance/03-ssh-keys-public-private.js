/**
 * ============================================
 * SSH KEYS & PUBLIC/PRIVATE KEY AUTHENTICATION
 * ============================================
 * 
 * 1. What are SSH Keys?
 * 2. Public/Private Key Cryptography
 * 3. How SSH Keys Work
 * 4. Generating SSH Keys
 * 5. Using SSH Keys for Authentication
 * 6. RSA vs Ed25519
 * 7. Key-based API Authentication
 */

const crypto = require('crypto');
const express = require('express');
const app = express();

// ============================================
// 1. WHAT ARE SSH KEYS?
// ============================================

/**
 * SSH KEY DEFINITION:
 * 
 * SSH (Secure Shell) keys are a pair of cryptographic keys
 * used for authentication without passwords.
 * 
 * Key Pair:
 * - Private Key: Secret, kept by user (never share)
 * - Public Key: Shared, stored on server
 * 
 * How it works:
 * - Private key signs data
 * - Public key verifies signature
 * - Server has public key
 * - Client has private key
 * - Authentication happens through cryptographic proof
 */

/**
 * SSH KEY AUTHENTICATION FLOW:
 * 
 * ┌─────────┐
 * │ Client  │
 * └────┬────┘
 *      │ 1. Connect to server
 *      ▼
 * ┌─────────┐
 * │ Server  │
 * └────┬────┘
 *      │ 2. Send challenge
 *      ▼
 * ┌─────────┐
 * │ Client  │
 * └────┬────┘
 *      │ 3. Sign challenge with private key
 *      │ 4. Send signed challenge
 *      ▼
 * ┌─────────┐
 * │ Server  │
 * └────┬────┘
 *      │ 5. Verify signature with public key
 *      │ 6. Grant access if valid
 *      ▼
 * ┌─────────┐
 * │ Client  │
 * └─────────┘
 */

// ============================================
// 2. PUBLIC/PRIVATE KEY CRYPTOGRAPHY
// ============================================

/**
 * ASYMMETRIC CRYPTOGRAPHY:
 * 
 * Two keys:
 * - Private Key: Used to sign/decrypt (secret)
 * - Public Key: Used to verify/encrypt (shared)
 * 
 * Properties:
 * - Data signed with private key can be verified with public key
 * - Data encrypted with public key can be decrypted with private key
 * - Cannot derive private key from public key
 * 
 * Algorithms:
 * - RSA (Rivest-Shamir-Adleman)
 * - Ed25519 (Edwards-curve Digital Signature)
 * - ECDSA (Elliptic Curve Digital Signature)
 */

// ============================================
// 3. GENERATING SSH KEYS
// ============================================

/**
 * GENERATE KEY PAIR IN NODE.JS
 */

// Generate RSA key pair
const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
  modulusLength: 2048,
  publicKeyEncoding: {
    type: 'spki',
    format: 'pem'
  },
  privateKeyEncoding: {
    type: 'pkcs8',
    format: 'pem'
  }
});

console.log('Public Key:', publicKey);
console.log('Private Key:', privateKey);

// Generate Ed25519 key pair (more secure, faster)
const { publicKey: edPublicKey, privateKey: edPrivateKey } = crypto.generateKeyPairSync('ed25519', {
  publicKeyEncoding: {
    type: 'spki',
    format: 'pem'
  },
  privateKeyEncoding: {
    type: 'pkcs8',
    format: 'pem'
  }
});

// ============================================
// 4. USING SSH KEYS FOR AUTHENTICATION
// ============================================

/**
 * KEY-BASED API AUTHENTICATION
 */

// User Model with Public Key
const userSchema = new mongoose.Schema({
  email: String,
  publicKey: String,  // Store user's public key
  keyAlgorithm: String  // 'rsa', 'ed25519', etc.
});

const User = mongoose.model('User', userSchema);

// Register with public key
app.post('/api/register', async (req, res) => {
  const { email, publicKey, keyAlgorithm } = req.body;
  
  // Validate public key format
  if (!isValidPublicKey(publicKey)) {
    return res.status(400).json({ error: 'Invalid public key' });
  }
  
  // Create user with public key
  const user = await User.create({
    email,
    publicKey,
    keyAlgorithm
  });
  
  res.status(201).json({
    success: true,
    user: { id: user.id, email: user.email }
  });
});

// Authenticate with private key
app.post('/api/auth/key', async (req, res) => {
  const { email, signature, challenge } = req.body;
  
  // Find user
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ error: 'User not found' });
  }
  
  // Verify signature
  const isValid = verifySignature(
    challenge,
    signature,
    user.publicKey,
    user.keyAlgorithm
  );
  
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  
  // Generate session token
  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET
  );
  
  res.json({
    success: true,
    token,
    user: { id: user.id, email: user.email }
  });
});

// ============================================
// 5. SIGNATURE VERIFICATION
// ============================================

/**
 * VERIFY SIGNATURES
 */

// Sign data with private key
const signData = (data, privateKey) => {
  const sign = crypto.createSign('SHA256');
  sign.update(data);
  sign.end();
  return sign.sign(privateKey, 'base64');
};

// Verify signature with public key
const verifySignature = (data, signature, publicKey, algorithm = 'rsa') => {
  try {
    const verify = crypto.createVerify('SHA256');
    verify.update(data);
    verify.end();
    return verify.verify(publicKey, signature, 'base64');
  } catch (error) {
    return false;
  }
};

// Challenge-response authentication
app.get('/api/auth/challenge', async (req, res) => {
  // Generate random challenge
  const challenge = crypto.randomBytes(32).toString('base64');
  
  // Store challenge (with expiration)
  await Challenge.create({
    challenge,
    expiresAt: new Date(Date.now() + 5 * 60 * 1000)  // 5 minutes
  });
  
  res.json({ challenge });
});

app.post('/api/auth/verify', async (req, res) => {
  const { email, challenge, signature } = req.body;
  
  // Verify challenge exists and not expired
  const challengeDoc = await Challenge.findOne({
    challenge,
    expiresAt: { $gt: new Date() }
  });
  
  if (!challengeDoc) {
    return res.status(400).json({ error: 'Invalid or expired challenge' });
  }
  
  // Get user's public key
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ error: 'User not found' });
  }
  
  // Verify signature
  const isValid = verifySignature(challenge, signature, user.publicKey);
  
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  
  // Delete used challenge
  await Challenge.deleteOne({ challenge });
  
  // Generate token
  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET
  );
  
  res.json({
    success: true,
    token,
    user: { id: user.id, email: user.email }
  });
});

// ============================================
// 6. RSA vs ED25519
// ============================================

/**
 * KEY ALGORITHM COMPARISON:
 * 
 * RSA:
 * - Older, widely supported
 * - Larger key sizes (2048, 4096 bits)
 * - Slower operations
 * - More secure at larger sizes
 * 
 * Ed25519:
 * - Modern, faster
 * - Smaller key sizes (256 bits)
 * - Faster operations
 * - More secure per bit
 * - Recommended for new applications
 */

// Generate RSA key
const generateRSAKey = () => {
  return crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: { type: 'spki', format: 'pem' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
  });
};

// Generate Ed25519 key
const generateEd25519Key = () => {
  return crypto.generateKeyPairSync('ed25519', {
    publicKeyEncoding: { type: 'spki', format: 'pem' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
  });
};

// ============================================
// 7. KEY-BASED API AUTHENTICATION MIDDLEWARE
// ============================================

/**
 * AUTHENTICATE REQUESTS WITH PUBLIC KEY
 */

// Middleware for key-based authentication
const authenticateWithKey = async (req, res, next) => {
  const signature = req.headers['x-signature'];
  const publicKeyId = req.headers['x-public-key-id'];
  const timestamp = req.headers['x-timestamp'];
  
  if (!signature || !publicKeyId || !timestamp) {
    return res.status(401).json({ error: 'Missing authentication headers' });
  }
  
  // Check timestamp (prevent replay attacks)
  const requestTime = parseInt(timestamp);
  const currentTime = Date.now();
  const timeDiff = Math.abs(currentTime - requestTime);
  
  if (timeDiff > 5 * 60 * 1000) {  // 5 minutes
    return res.status(401).json({ error: 'Request expired' });
  }
  
  // Get user's public key
  const user = await User.findById(publicKeyId);
  if (!user) {
    return res.status(401).json({ error: 'Invalid public key' });
  }
  
  // Create signature string
  const method = req.method;
  const path = req.path;
  const body = JSON.stringify(req.body);
  const signatureString = `${method}${path}${body}${timestamp}`;
  
  // Verify signature
  const isValid = verifySignature(
    signatureString,
    signature,
    user.publicKey
  );
  
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  
  req.user = user;
  next();
};

// Use middleware
app.post('/api/data', authenticateWithKey, (req, res) => {
  res.json({ message: 'Authenticated with public key', user: req.user });
});

// ============================================
// SUMMARY
// ============================================

/**
 * SSH KEYS & PUBLIC/PRIVATE KEY AUTH SUMMARY:
 * 
 * 1. What: Pair of cryptographic keys
 * 2. Private Key: Secret, signs data
 * 3. Public Key: Shared, verifies signatures
 * 4. Algorithms: RSA, Ed25519, ECDSA
 * 5. Use: Passwordless authentication
 * 6. Security: Very secure, no password needed
 */