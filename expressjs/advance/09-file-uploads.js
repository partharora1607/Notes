/**
 * ============================================
 * FILE UPLOADS & STORAGE
 * ============================================
 * 
 * 1. Multer setup
 * 2. Single file upload
 * 3. Multiple file upload
 * 4. File validation
 * 5. Cloud storage (AWS S3)
 * 6. Image processing
 */

const express = require('express');
const multer = require('multer');
const app = express();

// ============================================
// 1. MULTER SETUP
// ============================================

/**
 * File upload middleware
 * npm install multer
 */

// Memory storage (temporary)
const memoryStorage = multer.memoryStorage();

// Disk storage (permanent)
const diskStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// ============================================
// 2. SINGLE FILE UPLOAD
// ============================================

/**
 * Upload single file
 */

const upload = multer({
  storage: diskStorage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  },
  fileFilter: (req, file, cb) => {
    // Accept only images
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files allowed'));
    }
  }
});

// Single file
app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  
  res.json({
    message: 'File uploaded',
    file: {
      filename: req.file.filename,
      originalname: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype
    }
  });
});

// ============================================
// 3. MULTIPLE FILE UPLOAD
// ============================================

/**
 * Upload multiple files
 */

// Multiple files (same field)
app.post('/upload-multiple', upload.array('files', 5), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ error: 'No files uploaded' });
  }
  
  const files = req.files.map(file => ({
    filename: file.filename,
    originalname: file.originalname,
    size: file.size
  }));
  
  res.json({
    message: 'Files uploaded',
    files
  });
});

// Multiple fields
const uploadFields = multer().fields([
  { name: 'avatar', maxCount: 1 },
  { name: 'gallery', maxCount: 5 }
]);

app.post('/upload-fields', uploadFields, (req, res) => {
  res.json({
    avatar: req.files.avatar,
    gallery: req.files.gallery
  });
});

// ============================================
// 4. FILE VALIDATION
// ============================================

/**
 * Validate uploaded files
 */

const validateFile = (req, file, cb) => {
  // Check file type
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
  if (!allowedTypes.includes(file.mimetype)) {
    return cb(new Error('Invalid file type'));
  }
  
  // Check file size (5MB)
  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    return cb(new Error('File too large'));
  }
  
  cb(null, true);
};

const validatedUpload = multer({
  storage: diskStorage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: validateFile
});

app.post('/upload-validated', validatedUpload.single('file'), (req, res) => {
  res.json({ message: 'File uploaded successfully' });
});

// ============================================
// 5. CLOUD STORAGE (AWS S3)
// ============================================

/**
 * Upload to AWS S3
 * npm install aws-sdk multer-s3
 */

// const AWS = require('aws-sdk');
// const multerS3 = require('multer-s3');
// 
// const s3 = new AWS.S3({
//   accessKeyId: process.env.AWS_ACCESS_KEY_ID,
//   secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
//   region: process.env.AWS_REGION
// });
// 
// const s3Upload = multer({
//   storage: multerS3({
//     s3: s3,
//     bucket: process.env.AWS_BUCKET_NAME,
//     acl: 'public-read',
//     key: (req, file, cb) => {
//       const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//       cb(null, `uploads/${uniqueSuffix}-${file.originalname}`);
//     }
//   }),
//   limits: { fileSize: 10 * 1024 * 1024 } // 10MB
// });
// 
// app.post('/upload-s3', s3Upload.single('file'), (req, res) => {
//   res.json({
//     message: 'File uploaded to S3',
//     url: req.file.location
//   });
// });

// ============================================
// 6. IMAGE PROCESSING
// ============================================

/**
 * Process images after upload
 * npm install sharp
 */

// const sharp = require('sharp');
// 
// app.post('/upload-image', upload.single('image'), async (req, res) => {
//   if (!req.file) {
//     return res.status(400).json({ error: 'No image uploaded' });
//   }
//   
//   try {
//     // Resize image
//     await sharp(req.file.path)
//       .resize(800, 600)
//       .jpeg({ quality: 80 })
//       .toFile(`uploads/resized-${req.file.filename}`);
//     
//     // Create thumbnail
//     await sharp(req.file.path)
//       .resize(200, 200)
//       .jpeg({ quality: 70 })
//       .toFile(`uploads/thumb-${req.file.filename}`);
//     
//     res.json({
//       message: 'Image processed',
//       original: req.file.filename,
//       resized: `resized-${req.file.filename}`,
//       thumbnail: `thumb-${req.file.filename}`
//     });
//   } catch (error) {
//     res.status(500).json({ error: 'Image processing failed' });
//   }
// });

// ============================================
// 7. PROGRESS TRACKING
// ============================================

/**
 * Track upload progress
 */

// Client-side progress tracking
// const formData = new FormData();
// formData.append('file', fileInput.files[0]);
// 
// const xhr = new XMLHttpRequest();
// 
// xhr.upload.addEventListener('progress', (e) => {
//   if (e.lengthComputable) {
//     const percentComplete = (e.loaded / e.total) * 100;
//     console.log(`Upload progress: ${percentComplete}%`);
//   }
// });
// 
// xhr.open('POST', '/upload');
// xhr.send(formData);

// ============================================
// 8. FILE DELETION
// ============================================

/**
 * Delete uploaded files
 */

const fs = require('fs');
const path = require('path');

app.delete('/files/:filename', (req, res) => {
  const filename = req.params.filename;
  const filePath = path.join('uploads', filename);
  
  fs.unlink(filePath, (err) => {
    if (err) {
      return res.status(404).json({ error: 'File not found' });
    }
    
    res.json({ message: 'File deleted' });
  });
});

// ============================================
// SUMMARY
// ============================================

/**
 * FILE UPLOADS SUMMARY:
 * 
 * 1. Multer: File upload middleware
 * 2. Single: Upload one file
 * 3. Multiple: Upload multiple files
 * 4. Validation: Validate file type/size
 * 5. S3: Cloud storage integration
 * 6. Processing: Image resizing/optimization
 * 7. Progress: Track upload progress
 * 8. Deletion: Remove uploaded files
 */