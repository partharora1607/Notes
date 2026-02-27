/**
 * ============================================
 * FILE STORAGE - COMPLETE GUIDE
 * ============================================
 * 
 * This file covers:
 * - AWS S3 integration
 * - Cloudinary
 * - File upload best practices
 * - CDN integration
 * - Image processing
 */

// ============================================
// 1. AWS S3
// ============================================

/**
 * INSTALLATION:
 * npm install aws-sdk
 */

class S3Storage {
  static setup() {
    const AWS = require('aws-sdk');
    
    return {
      setup: `
const AWS = require('aws-sdk');
const multer = require('multer');
const multerS3 = require('multer-s3');

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
});

// Upload to S3
const upload = multer({
  storage: multerS3({
    s3: s3,
    bucket: process.env.S3_BUCKET_NAME,
    acl: 'public-read',
    key: (req, file, cb) => {
      const fileName = \`\${Date.now()}-\${file.originalname}\`;
      cb(null, fileName);
    }
  })
});

app.post('/api/upload', upload.single('file'), (req, res) => {
  res.json({
    url: req.file.location,
    key: req.file.key
  });
});

// Delete from S3
async function deleteFile(key) {
  await s3.deleteObject({
    Bucket: process.env.S3_BUCKET_NAME,
    Key: key
  }).promise();
}`
    };
  }
}

// ============================================
// 2. CLOUDINARY
// ============================================

/**
 * INSTALLATION:
 * npm install cloudinary multer-storage-cloudinary
 */

class CloudinaryStorage {
  static setup() {
    const cloudinary = require('cloudinary').v2;
    
    return {
      setup: `
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Upload
async function uploadFile(filePath) {
  const result = await cloudinary.uploader.upload(filePath, {
    folder: 'uploads',
    transformation: [
      { width: 800, height: 600, crop: 'limit' }
    ]
  });
  
  return result.secure_url;
}

// Delete
async function deleteFile(publicId) {
  await cloudinary.uploader.destroy(publicId);
}`
    };
  }
}

// ============================================
// 3. FILE UPLOAD BEST PRACTICES
// ============================================

class FileUploadBestPractices {
  static practices() {
    return {
      validation: [
        'Validate file type',
        'Validate file size',
        'Scan for viruses',
        'Sanitize file names'
      ],
      storage: [
        'Use cloud storage (S3, Cloudinary)',
        'Don\'t store in application server',
        'Use CDN for delivery',
        'Implement file versioning'
      ],
      security: [
        'Restrict file types',
        'Limit file size',
        'Validate file content',
        'Use signed URLs for private files'
      ]
    };
  }
}

module.exports = {
  S3Storage,
  CloudinaryStorage,
  FileUploadBestPractices
};
