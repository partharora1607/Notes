/**
 * ============================================
 * FILE UPLOAD USING MULTER - COMPLETE GUIDE
 * ============================================
 * 
 * From Basics to Advanced - All Topics Covered
 */

const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const app = express();

// ============================================
// 1. WHAT IS MULTER (BASICS)
// ============================================

/**
 * WHAT MULTER DOES:
 * 
 * Multer is a Node.js middleware for handling
 * multipart/form-data, which is primarily used
 * for uploading files.
 * 
 * Key Points:
 * - Handles multipart/form-data
 * - Works with Express.js
 * - Stores files on disk or in memory
 * - Provides file metadata
 */

/**
 * WHY MULTER IS NEEDED IN EXPRESS:
 * 
 * 1. express.json() can't handle file uploads
 * 2. Files are binary data, not JSON
 * 3. multipart/form-data requires special parsing
 * 4. Multer handles file streams efficiently
 */

/**
 * MULTIPART/FORM-DATA:
 * 
 * Content-Type: multipart/form-data; boundary=----WebKitFormBoundary...
 * 
 * Used when:
 * - Uploading files
 * - Forms with files + text fields
 * - Binary data transmission
 */

/**
 * MULTER vs express.json():
 * 
 * express.json():
 * - Handles application/json
 * - Parses JSON body
 * - Stores in req.body
 * - Cannot handle files
 * 
 * Multer:
 * - Handles multipart/form-data
 * - Parses files + form fields
 * - Stores files in req.file(s)
 * - Stores text in req.body
 */

/**
 * WHEN MULTER IS USED:
 * 
 * - User profile pictures
 * - Document uploads
 * - Image galleries
 * - File sharing
 * - Any form with file input
 */

// ============================================
// 2. INSTALLING & IMPORTING MULTER
// ============================================

/**
 * INSTALLATION:
 * 
 * npm install multer
 * 
 * IMPORT:
 */

const multer = require('multer');

// ============================================
// 3. STORAGE ENGINES
// ============================================

/**
 * STORAGE ENGINES:
 * 
 * 1. Disk Storage: Files saved to disk
 * 2. Memory Storage: Files in RAM (for cloud uploads)
 */

// ============================================
// 3.1 DISK STORAGE
// ============================================

/**
 * DISK STORAGE:
 * 
 * Files are saved to the filesystem.
 * Use when you want to store files locally.
 */

// Basic Disk Storage
const diskStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Destination folder
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    // Custom filename logic
    cb(null, Date.now() + '-' + file.originalname);
  }
});

// Advanced Disk Storage
const advancedDiskStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Create folder based on file type
    let uploadPath = 'uploads/';
    
    if (file.mimetype.startsWith('image/')) {
      uploadPath = 'uploads/images/';
    } else if (file.mimetype === 'application/pdf') {
      uploadPath = 'uploads/documents/';
    } else {
      uploadPath = 'uploads/others/';
    }
    
    // Create directory if it doesn't exist
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    // Custom filename: timestamp-userId-originalname
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext);
    
    cb(null, `${uniqueSuffix}-${req.user?.id || 'anonymous'}-${name}${ext}`);
  }
});

// ============================================
// 3.2 MEMORY STORAGE
// ============================================

/**
 * MEMORY STORAGE:
 * 
 * Files stored in RAM as Buffer.
 * Use for cloud uploads (S3, GCS, Cloudinary).
 */

const memoryStorage = multer.memoryStorage();

// Usage with cloud upload
const uploadToMemory = multer({ storage: memoryStorage });

app.post('/api/upload-to-cloud', uploadToMemory.single('file'), async (req, res) => {
  // File is in req.file.buffer
  const fileBuffer = req.file.buffer;
  const fileName = req.file.originalname;
  
  // Upload to cloud storage (S3, GCS, etc.)
  // await uploadToS3(fileBuffer, fileName);
  
  res.json({ message: 'File uploaded to cloud' });
});

// ============================================
// 4. UPLOAD MIDDLEWARE CREATION
// ============================================

/**
 * CREATING UPLOAD MIDDLEWARE:
 * 
 * const upload = multer({ storage });
 * 
 * This creates a middleware function that can be
 * used in routes.
 */

// Basic upload middleware
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// ============================================
// 5. SINGLE FILE UPLOAD
// ============================================

/**
 * SINGLE FILE UPLOAD:
 * 
 * upload.single("fieldname")
 * 
 * File available in req.file
 */

// Single file upload route
app.post('/api/upload', upload.single('avatar'), (req, res) => {
  // File is in req.file
  console.log(req.file);
  
  res.json({
    message: 'File uploaded successfully',
    file: req.file
  });
});

/**
 * HTML FORM EXAMPLE:
 * 
 * <form action="/api/upload" method="POST" enctype="multipart/form-data">
 *   <input type="file" name="avatar" />
 *   <button type="submit">Upload</button>
 * </form>
 * 
 * IMPORTANT: enctype="multipart/form-data" is required!
 */

// ============================================
// 6. MULTIPLE FILE UPLOAD
// ============================================

/**
 * MULTIPLE FILE UPLOAD:
 * 
 * Two approaches:
 * 1. Same field name: upload.array("fieldname", maxCount)
 * 2. Multiple fields: upload.fields([...])
 */

// ============================================
// 6.1 SAME FIELD NAME (ARRAY)
// ============================================

/**
 * SAME FIELD NAME:
 * 
 * upload.array("images", 5)
 * 
 * Files available in req.files (array)
 * maxCount: Maximum number of files
 */

app.post('/api/upload-multiple', upload.array('images', 5), (req, res) => {
  // Files are in req.files (array)
  console.log(req.files);
  
  res.json({
    message: `${req.files.length} files uploaded`,
    files: req.files
  });
});

/**
 * HTML FORM:
 * 
 * <form enctype="multipart/form-data">
 *   <input type="file" name="images" multiple />
 *   <button type="submit">Upload</button>
 * </form>
 */

// ============================================
// 6.2 MULTIPLE FIELDS
// ============================================

/**
 * MULTIPLE FIELDS:
 * 
 * upload.fields([
 *   { name: "avatar", maxCount: 1 },
 *   { name: "docs", maxCount: 3 }
 * ])
 * 
 * Files available in req.files (object)
 */

app.post('/api/upload-fields', upload.fields([
  { name: 'avatar', maxCount: 1 },
  { name: 'documents', maxCount: 3 },
  { name: 'gallery', maxCount: 10 }
]), (req, res) => {
  // Files are in req.files (object)
  console.log(req.files.avatar);      // Array with 1 file
  console.log(req.files.documents);   // Array with up to 3 files
  console.log(req.files.gallery);     // Array with up to 10 files
  
  res.json({
    message: 'Files uploaded',
    avatar: req.files.avatar,
    documents: req.files.documents,
    gallery: req.files.gallery
  });
});

/**
 * HTML FORM:
 * 
 * <form enctype="multipart/form-data">
 *   <input type="file" name="avatar" />
 *   <input type="file" name="documents" multiple />
 *   <input type="file" name="gallery" multiple />
 *   <button type="submit">Upload</button>
 * </form>
 */

// ============================================
// 7. ACCESSING UPLOADED FILE DATA
// ============================================

/**
 * FILE OBJECT PROPERTIES:
 * 
 * req.file contains:
 * - fieldname: Name of the form field
 * - originalname: Original filename
 * - encoding: File encoding
 * - mimetype: MIME type (e.g., "image/jpeg")
 * - size: File size in bytes
 * - destination: Destination folder
 * - filename: Saved filename
 * - path: Full path to file
 * - buffer: File buffer (memory storage only)
 */

app.post('/api/upload', upload.single('file'), (req, res) => {
  const file = req.file;
  
  if (!file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  
  // Access file properties
  const fileInfo = {
    fieldname: file.fieldname,        // "file"
    originalname: file.originalname,  // "photo.jpg"
    encoding: file.encoding,          // "7bit"
    mimetype: file.mimetype,          // "image/jpeg"
    size: file.size,                  // 123456 (bytes)
    destination: file.destination,    // "uploads/"
    filename: file.filename,          // "1234567890-photo.jpg"
    path: file.path                    // "uploads/1234567890-photo.jpg"
  };
  
  res.json({
    message: 'File uploaded',
    file: fileInfo
  });
});

// Memory storage file properties
app.post('/api/upload-memory', uploadToMemory.single('file'), (req, res) => {
  const file = req.file;
  
  // Memory storage has buffer instead of path
  const fileInfo = {
    originalname: file.originalname,
    mimetype: file.mimetype,
    size: file.size,
    buffer: file.buffer  // File content as Buffer
  };
  
  res.json({
    message: 'File in memory',
    file: fileInfo
  });
});

// ============================================
// 8. FILE FILTERING (VERY IMPORTANT)
// ============================================

/**
 * FILE FILTERING:
 * 
 * Validate file types before upload.
 * Critical for security!
 * 
 * Used for:
 * - Security (prevent malicious files)
 * - Image-only uploads
 * - PDF-only uploads
 * - File type restrictions
 */

// Basic file filter
const imageFilter = (req, file, cb) => {
  // Check if file is an image
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);  // Accept file
  } else {
    cb(new Error('Only image files are allowed!'), false);  // Reject file
  }
};

// Advanced file filter
const advancedFileFilter = (req, file, cb) => {
  // Allowed MIME types
  const allowedMimes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'application/pdf'
  ];
  
  // Check MIME type
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`File type ${file.mimetype} not allowed`), false);
  }
};

// File filter with extension check
const strictFileFilter = (req, file, cb) => {
  // Allowed extensions
  const allowedExts = ['.jpg', '.jpeg', '.png', '.gif', '.pdf'];
  const ext = path.extname(file.originalname).toLowerCase();
  
  // Check extension
  if (allowedExts.includes(ext)) {
    // Also check MIME type (don't trust client)
    const allowedMimes = [
      'image/jpeg',
      'image/png',
      'image/gif',
      'application/pdf'
    ];
    
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('File MIME type does not match extension'), false);
    }
  } else {
    cb(new Error(`File extension ${ext} not allowed`), false);
  }
};

// Usage with file filter
const uploadWithFilter = multer({
  storage: diskStorage,
  fileFilter: imageFilter  // Apply filter
});

app.post('/api/upload-image', uploadWithFilter.single('image'), (req, res) => {
  res.json({ message: 'Image uploaded', file: req.file });
});

// ============================================
// 9. FILE SIZE LIMITS
// ============================================

/**
 * FILE SIZE LIMITS:
 * 
 * Prevent large file uploads.
 * Protect server resources.
 */

// Basic size limit
const uploadWithLimit = multer({
  storage: diskStorage,
  limits: {
    fileSize: 2 * 1024 * 1024  // 2MB
  }
});

// Advanced limits
const uploadAdvancedLimits = multer({
  storage: diskStorage,
  limits: {
    fileSize: 5 * 1024 * 1024,      // 5MB max file size
    files: 5,                        // Max 5 files
    fieldSize: 1024 * 1024,          // 1MB max field size
    fields: 10,                      // Max 10 fields
    parts: 20                        // Max 20 parts
  }
});

// Different limits for different routes
const uploadSmall = multer({
  storage: diskStorage,
  limits: { fileSize: 1 * 1024 * 1024 }  // 1MB
});

const uploadLarge = multer({
  storage: diskStorage,
  limits: { fileSize: 50 * 1024 * 1024 }  // 50MB
});

app.post('/api/upload-avatar', uploadSmall.single('avatar'), (req, res) => {
  res.json({ message: 'Avatar uploaded' });
});

app.post('/api/upload-video', uploadLarge.single('video'), (req, res) => {
  res.json({ message: 'Video uploaded' });
});

// ============================================
// 10. ERROR HANDLING IN MULTER
// ============================================

/**
 * ERROR HANDLING:
 * 
 * Multer errors vs normal errors.
 * Handle MulterError specifically.
 */

// Error handling middleware
app.post('/api/upload', upload.single('file'), (req, res) => {
  res.json({ message: 'File uploaded', file: req.file });
});

// Global error handler
app.use((error, req, res, next) => {
  // Check if it's a Multer error
  if (error instanceof multer.MulterError) {
    // Multer-specific errors
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        error: 'File too large',
        message: 'File size exceeds the limit'
      });
    }
    
    if (error.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({
        error: 'Too many files',
        message: 'File count exceeds the limit'
      });
    }
    
    if (error.code === 'LIMIT_UNEXPECTED_FILE') {
      return res.status(400).json({
        error: 'Unexpected file field',
        message: 'File field name does not match'
      });
    }
    
    return res.status(400).json({
      error: 'Multer error',
      code: error.code,
      message: error.message
    });
  }
  
  // File filter errors
  if (error.message) {
    return res.status(400).json({
      error: 'File upload error',
      message: error.message
    });
  }
  
  // Other errors
  res.status(500).json({
    error: 'Internal server error',
    message: error.message
  });
});

// Route-specific error handling
app.post('/api/upload-safe', upload.single('file'), (req, res, next) => {
  // Handle errors in route
  if (req.fileValidationError) {
    return res.status(400).json({
      error: req.fileValidationError
    });
  }
  
  if (!req.file) {
    return res.status(400).json({
      error: 'No file uploaded'
    });
  }
  
  res.json({ message: 'File uploaded', file: req.file });
});

// ============================================
// 11. UPLOAD + OTHER FORM DATA
// ============================================

/**
 * UPLOAD + FORM DATA:
 * 
 * Multer handles both files and text fields.
 * Files in req.file(s)
 * Text fields in req.body
 */

app.post('/api/user-profile', upload.single('avatar'), (req, res) => {
  // Text fields in req.body
  const { name, email, bio } = req.body;
  
  // File in req.file
  const avatar = req.file;
  
  // Create user profile
  const profile = {
    name,
    email,
    bio,
    avatarPath: avatar ? avatar.path : null
  };
  
  res.json({
    message: 'Profile created',
    profile
  });
});

/**
 * HTML FORM:
 * 
 * <form enctype="multipart/form-data">
 *   <input type="text" name="name" />
 *   <input type="email" name="email" />
 *   <textarea name="bio"></textarea>
 *   <input type="file" name="avatar" />
 *   <button type="submit">Submit</button>
 * </form>
 */

// ============================================
// 12. FOLDER MANAGEMENT
// ============================================

/**
 * FOLDER MANAGEMENT:
 * 
 * - Auto-create upload folders
 * - Directory permissions
 * - Cleaning unused files
 */

// Auto-create folders
const ensureUploadDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

const storageWithAutoCreate = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/images/';
    ensureUploadDir(uploadDir);
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

// Clean unused files (cron job example)
const cleanUnusedFiles = () => {
  const uploadDir = 'uploads/';
  const files = fs.readdirSync(uploadDir);
  const now = Date.now();
  const maxAge = 7 * 24 * 60 * 60 * 1000; // 7 days
  
  files.forEach(file => {
    const filePath = path.join(uploadDir, file);
    const stats = fs.statSync(filePath);
    
    if (now - stats.mtime.getTime() > maxAge) {
      // Check if file is referenced in database
      // If not, delete it
      fs.unlinkSync(filePath);
    }
  });
};

// ============================================
// 13. SECURITY BEST PRACTICES
// ============================================

/**
 * SECURITY BEST PRACTICES:
 * 
 * 1. Validate file type & extension
 * 2. Rename files (avoid original name)
 * 3. Virus scanning
 * 4. Prevent path traversal
 * 5. Do NOT trust client file type
 * 6. Limit file size
 */

// 1. Validate file type & extension
const secureFileFilter = (req, file, cb) => {
  // Whitelist approach (only allow specific types)
  const allowedMimes = ['image/jpeg', 'image/png'];
  const allowedExts = ['.jpg', '.jpeg', '.png'];
  
  const ext = path.extname(file.originalname).toLowerCase();
  
  // Check both extension and MIME type
  if (allowedExts.includes(ext) && allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type'), false);
  }
};

// 2. Rename files (prevent path traversal)
const secureStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    // Sanitize filename
    const sanitizedName = file.originalname
      .replace(/[^a-zA-Z0-9.-]/g, '_')  // Remove special chars
      .substring(0, 100);                // Limit length
    
    // Use timestamp + random + sanitized name
    const uniqueName = `${Date.now()}-${Math.random().toString(36).substring(7)}-${sanitizedName}`;
    cb(null, uniqueName);
  }
});

// 3. Prevent path traversal
const preventPathTraversal = (filename) => {
  // Remove any path separators
  return filename.replace(/[/\\]/g, '');
};

// 4. Size limits
const secureUpload = multer({
  storage: secureStorage,
  fileFilter: secureFileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,  // 5MB max
    files: 1                     // Single file
  }
});

// 5. Additional validation after upload
app.post('/api/upload-secure', secureUpload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  
  // Additional checks
  const file = req.file;
  
  // Check file size (double check)
  if (file.size > 5 * 1024 * 1024) {
    // Delete uploaded file
    fs.unlinkSync(file.path);
    return res.status(400).json({ error: 'File too large' });
  }
  
  // Check MIME type again (don't trust client)
  const allowedMimes = ['image/jpeg', 'image/png'];
  if (!allowedMimes.includes(file.mimetype)) {
    fs.unlinkSync(file.path);
    return res.status(400).json({ error: 'Invalid file type' });
  }
  
  res.json({ message: 'File uploaded securely', file });
});

// ============================================
// 14. MULTER WITH CLOUD STORAGE
// ============================================

/**
 * CLOUD STORAGE:
 * 
 * Use memory storage, then upload to cloud.
 * Examples: AWS S3, Google Cloud Storage, Cloudinary
 */

// AWS S3 Example (conceptual)
const uploadToS3 = async (buffer, filename, mimetype) => {
  // const s3 = new AWS.S3();
  // const params = {
  //   Bucket: 'my-bucket',
  //   Key: filename,
  //   Body: buffer,
  //   ContentType: mimetype
  // };
  // return await s3.upload(params).promise();
};

// Multer with S3
const uploadToMemory = multer({ storage: multer.memoryStorage() });

app.post('/api/upload-s3', uploadToMemory.single('file'), async (req, res) => {
  try {
    const file = req.file;
    
    // Upload to S3
    // const result = await uploadToS3(
    //   file.buffer,
    //   file.originalname,
    //   file.mimetype
    // );
    
    res.json({
      message: 'File uploaded to S3',
      // url: result.Location
    });
  } catch (error) {
    res.status(500).json({ error: 'Upload failed' });
  }
});

// Cloudinary Example (conceptual)
const uploadToCloudinary = async (buffer) => {
  // const cloudinary = require('cloudinary').v2;
  // return await cloudinary.uploader.upload(buffer, {
  //   resource_type: 'auto'
  // });
};

app.post('/api/upload-cloudinary', uploadToMemory.single('file'), async (req, res) => {
  try {
    // const result = await uploadToCloudinary(req.file.buffer);
    res.json({
      message: 'File uploaded to Cloudinary',
      // url: result.secure_url
    });
  } catch (error) {
    res.status(500).json({ error: 'Upload failed' });
  }
});

// ============================================
// 15. MULTER vs ALTERNATIVES
// ============================================

/**
 * MULTER vs ALTERNATIVES:
 * 
 * Multer:
 * - Most popular
 * - Express-friendly
 * - Good documentation
 * - Active maintenance
 * 
 * Busboy:
 * - Lower level
 * - More control
 * - Harder to use
 * 
 * Formidable:
 * - Older library
 * - Less maintained
 * - More features
 * 
 * express-fileupload:
 * - Simpler API
 * - Less features
 * - Good for basic needs
 */

// ============================================
// 16. PERFORMANCE CONSIDERATIONS
// ============================================

/**
 * PERFORMANCE:
 * 
 * Disk Storage:
 * - Slower (disk I/O)
 * - Uses disk space
 * - Good for local storage
 * 
 * Memory Storage:
 * - Faster (RAM)
 * - Uses memory
 * - Good for cloud uploads
 * - Risk of memory issues with large files
 */

// Streaming for large files (conceptual)
const streamUpload = (req, res) => {
  // For very large files, consider streaming
  // instead of buffering entire file
  // Use streams to process file in chunks
};

// ============================================
// 17. MULTIPART REQUEST FLOW
// ============================================

/**
 * REQUEST FLOW:
 * 
 * Client
 *   ↓
 * multipart/form-data request
 *   ↓
 * Multer middleware
 *   ↓
 * Parse multipart data
 *   ↓
 * Save file (disk/memory)
 *   ↓
 * req.file(s) + req.body
 *   ↓
 * Route handler
 *   ↓
 * Response
 */

// ============================================
// 18. COMMON MISTAKES (INTERVIEW TRAPS)
// ============================================

/**
 * COMMON MISTAKES:
 * 
 * 1. ❌ Forgetting enctype="multipart/form-data"
 *    ✅ Always include in HTML form
 * 
 * 2. ❌ Field name mismatch
 *    ✅ Ensure form field name matches upload.single("fieldname")
 * 
 * 3. ❌ Using express.json() for files
 *    ✅ Use Multer, not express.json()
 * 
 * 4. ❌ Not handling Multer errors
 *    ✅ Always handle MulterError
 * 
 * 5. ❌ Uploading unlimited file size
 *    ✅ Always set file size limits
 * 
 * 6. ❌ Saving files with original names
 *    ✅ Always rename files (security)
 */

// ❌ MISTAKE 1: Missing enctype
// <form method="POST">  // ❌ Missing enctype
// ✅ <form method="POST" enctype="multipart/form-data">

// ❌ MISTAKE 2: Field name mismatch
// upload.single("avatar")
// <input type="file" name="image" />  // ❌ Mismatch
// ✅ <input type="file" name="avatar" />

// ❌ MISTAKE 3: Using express.json()
// app.use(express.json());  // ❌ Can't handle files
// ✅ Use Multer middleware

// ❌ MISTAKE 4: No error handling
// app.post('/upload', upload.single('file'), (req, res) => {
//   res.json({ file: req.file });  // ❌ No error handling
// });
// ✅ Add error handling middleware

// ❌ MISTAKE 5: No size limit
// const upload = multer({ storage });  // ❌ No limit
// ✅ const upload = multer({ storage, limits: { fileSize: 5MB } });

// ❌ MISTAKE 6: Using original filename
// filename: (req, file, cb) => {
//   cb(null, file.originalname);  // ❌ Security risk
// }
// ✅ cb(null, Date.now() + '-' + sanitize(file.originalname));

// ============================================
// 19. MULTER WITH VALIDATION LIBRARIES
// ============================================

/**
 * VALIDATION LIBRARIES:
 * 
 * Combine Multer with Joi/Zod for validation.
 * Validate both files and form data.
 */

// Joi validation example
const Joi = require('joi');

const uploadSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  bio: Joi.string().max(500)
});

app.post('/api/profile', upload.single('avatar'), (req, res) => {
  // Validate form data
  const { error, value } = uploadSchema.validate(req.body);
  
  if (error) {
    // Delete uploaded file if validation fails
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.status(400).json({ error: error.details[0].message });
  }
  
  // Validate file
  if (!req.file) {
    return res.status(400).json({ error: 'Avatar is required' });
  }
  
  // File size check
  if (req.file.size > 2 * 1024 * 1024) {
    fs.unlinkSync(req.file.path);
    return res.status(400).json({ error: 'File too large' });
  }
  
  res.json({
    message: 'Profile created',
    data: value,
    avatar: req.file
  });
});

// Zod validation example
const { z } = require('zod');

const uploadSchemaZod = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  bio: z.string().max(500).optional()
});

app.post('/api/profile-zod', upload.single('avatar'), (req, res) => {
  try {
    // Validate form data
    const data = uploadSchemaZod.parse(req.body);
    
    // Validate file
    if (!req.file) {
      return res.status(400).json({ error: 'Avatar required' });
    }
    
    res.json({
      message: 'Profile created',
      data,
      avatar: req.file
    });
  } catch (error) {
    // Delete file on validation error
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(400).json({ error: error.errors });
  }
});

// ============================================
// 20. COMPLETE EXAMPLE
// ============================================

/**
 * COMPLETE UPLOAD SYSTEM:
 * 
 * All features combined:
 * - Disk storage
 * - File filtering
 * - Size limits
 * - Error handling
 * - Security
 * - Validation
 */

// Complete storage configuration
const completeStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/images/';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    const sanitizedName = file.originalname
      .replace(/[^a-zA-Z0-9.-]/g, '_')
      .substring(0, 50);
    cb(null, `${uniqueSuffix}-${sanitizedName}${ext}`);
  }
});

// Complete file filter
const completeFileFilter = (req, file, cb) => {
  const allowedMimes = ['image/jpeg', 'image/png', 'image/gif'];
  const allowedExts = ['.jpg', '.jpeg', '.png', '.gif'];
  
  const ext = path.extname(file.originalname).toLowerCase();
  
  if (allowedExts.includes(ext) && allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only JPEG, PNG, and GIF images are allowed'), false);
  }
};

// Complete upload configuration
const completeUpload = multer({
  storage: completeStorage,
  fileFilter: completeFileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,  // 5MB
    files: 1
  }
});

// Complete route
app.post('/api/upload-complete', completeUpload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    
    res.json({
      message: 'File uploaded successfully',
      file: {
        filename: req.file.filename,
        size: req.file.size,
        mimetype: req.file.mimetype,
        path: req.file.path
      }
    });
  } catch (error) {
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: 'Upload failed' });
  }
});

// Complete error handling
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large' });
    }
    return res.status(400).json({ error: error.message });
  }
  
  if (error.message) {
    return res.status(400).json({ error: error.message });
  }
  
  res.status(500).json({ error: 'Internal server error' });
});

// ============================================
// SUMMARY
// ============================================

/**
 * MULTER SUMMARY:
 * 
 * 1. What: Middleware for multipart/form-data
 * 2. Storage: Disk or Memory
 * 3. Upload: Single, Array, or Fields
 * 4. Filtering: Validate file types
 * 5. Limits: File size and count
 * 6. Errors: Handle MulterError
 * 7. Security: Validate, rename, limit
 * 8. Cloud: Use memory storage
 * 9. Validation: Combine with Joi/Zod
 * 10. Best Practices: Always validate and limit
 */