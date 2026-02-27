/**
 * ============================================
 * DEPLOYMENT & PRODUCTION
 * ============================================
 * 
 * 1. Environment configuration
 * 2. Process managers (PM2)
 * 3. Reverse proxy (Nginx)
 * 4. SSL/HTTPS
 * 5. Monitoring and logging
 * 6. CI/CD
 */

const express = require('express');
const app = express();

// ============================================
// 1. ENVIRONMENT CONFIGURATION
// ============================================

/**
 * Production-ready configuration
 */

// Environment variables
const config = {
  port: process.env.PORT || 3000,
  env: process.env.NODE_ENV || 'development',
  mongodb: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || 6379
  }
};

// Production settings
if (config.env === 'production') {
  // Trust proxy (for Nginx, load balancer)
  app.set('trust proxy', 1);
  
  // Disable x-powered-by header
  app.disable('x-powered-by');
  
  // Compression
  const compression = require('compression');
  app.use(compression());
  
  // Security headers
  const helmet = require('helmet');
  app.use(helmet());
}

// ============================================
// 2. PROCESS MANAGERS (PM2)
// ============================================

/**
 * PM2 for process management
 * npm install -g pm2
 */

// PM2 ecosystem file (ecosystem.config.js)
// module.exports = {
//   apps: [{
//     name: 'my-app',
//     script: './app.js',
//     instances: 'max', // Use all CPU cores
//     exec_mode: 'cluster',
//     env: {
//       NODE_ENV: 'development',
//       PORT: 3000
//     },
//     env_production: {
//       NODE_ENV: 'production',
//       PORT: 3000
//     },
//     error_file: './logs/err.log',
//     out_file: './logs/out.log',
//     log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
//     merge_logs: true,
//     autorestart: true,
//     max_memory_restart: '1G',
//     watch: false
//   }]
// };

// PM2 Commands:
// pm2 start ecosystem.config.js --env production
// pm2 stop my-app
// pm2 restart my-app
// pm2 reload my-app (zero-downtime)
// pm2 delete my-app
// pm2 logs
// pm2 monit
// pm2 save
// pm2 startup

// ============================================
// 3. REVERSE PROXY (NGINX)
// ============================================

/**
 * Nginx configuration for Express
 */

// /etc/nginx/sites-available/my-app
// upstream nodejs {
//   server 127.0.0.1:3000;
//   server 127.0.0.1:3001;
//   keepalive 64;
// }
// 
// server {
//   listen 80;
//   server_name example.com;
//   
//   # Redirect to HTTPS
//   return 301 https://$server_name$request_uri;
// }
// 
// server {
//   listen 443 ssl http2;
//   server_name example.com;
//   
//   ssl_certificate /path/to/cert.pem;
//   ssl_certificate_key /path/to/key.pem;
//   
//   # Security headers
//   add_header X-Frame-Options "SAMEORIGIN" always;
//   add_header X-Content-Type-Options "nosniff" always;
//   add_header X-XSS-Protection "1; mode=block" always;
//   
//   # Gzip compression
//   gzip on;
//   gzip_types text/plain text/css application/json application/javascript;
//   
//   location / {
//     proxy_pass http://nodejs;
//     proxy_http_version 1.1;
//     proxy_set_header Upgrade $http_upgrade;
//     proxy_set_header Connection 'upgrade';
//     proxy_set_header Host $host;
//     proxy_set_header X-Real-IP $remote_addr;
//     proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
//     proxy_set_header X-Forwarded-Proto $scheme;
//     proxy_cache_bypass $http_upgrade;
//   }
//   
//   # Static files
//   location /static {
//     alias /var/www/my-app/public;
//     expires 30d;
//     add_header Cache-Control "public, immutable";
//   }
// }

// ============================================
// 4. SSL/HTTPS
// ============================================

/**
 * HTTPS configuration
 */

const https = require('https');
const fs = require('fs');

// SSL certificates
const options = {
  key: fs.readFileSync('path/to/private-key.pem'),
  cert: fs.readFileSync('path/to/certificate.pem')
};

// HTTPS server
// https.createServer(options, app).listen(443, () => {
//   console.log('HTTPS server running on port 443');
// });

// Let's Encrypt (free SSL)
// Use certbot for automatic certificate management

// ============================================
// 5. MONITORING AND LOGGING
// ============================================

/**
 * Production monitoring
 */

// Winston logger
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  defaultMeta: { service: 'my-app' },
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

// Use logger
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.url}`, {
    ip: req.ip,
    userAgent: req.get('user-agent')
  });
  next();
});

// Error logging
app.use((err, req, res, next) => {
  logger.error('Error:', {
    error: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method
  });
  next(err);
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Metrics endpoint
app.get('/metrics', (req, res) => {
  res.json({
    memory: process.memoryUsage(),
    cpu: process.cpuUsage(),
    uptime: process.uptime()
  });
});

// ============================================
// 6. CI/CD PIPELINE
// ============================================

/**
 * Continuous Integration/Deployment
 */

// GitHub Actions example (.github/workflows/deploy.yml)
// name: Deploy
// 
// on:
//   push:
//     branches: [ main ]
// 
// jobs:
//   deploy:
//     runs-on: ubuntu-latest
//     steps:
//       - uses: actions/checkout@v2
//       
//       - name: Setup Node.js
//         uses: actions/setup-node@v2
//         with:
//           node-version: '18'
//       
//       - name: Install dependencies
//         run: npm ci
//       
//       - name: Run tests
//         run: npm test
//       
//       - name: Deploy to server
//         uses: appleboy/ssh-action@master
//         with:
//           host: ${{ secrets.HOST }}
//           username: ${{ secrets.USERNAME }}
//           key: ${{ secrets.SSH_KEY }}
//           script: |
//             cd /var/www/my-app
//             git pull
//             npm install --production
//             pm2 restart my-app

// ============================================
// 7. DOCKER DEPLOYMENT
// ============================================

/**
 * Docker configuration
 */

// Dockerfile
// FROM node:18-alpine
// 
// WORKDIR /app
// 
// COPY package*.json ./
// RUN npm ci --only=production
// 
// COPY . .
// 
// EXPOSE 3000
// 
// CMD ["node", "app.js"]

// docker-compose.yml
// version: '3.8'
// services:
//   app:
//     build: .
//     ports:
//       - "3000:3000"
//     environment:
//       - NODE_ENV=production
//       - MONGODB_URI=mongodb://mongo:27017/myapp
//     depends_on:
//       - mongo
//   
//   mongo:
//     image: mongo:latest
//     volumes:
//       - mongo-data:/data/db
// 
// volumes:
//   mongo-data:

// ============================================
// 8. PRODUCTION CHECKLIST
// ============================================

/**
 * Production deployment checklist
 */

// ✅ Environment variables set
// ✅ NODE_ENV=production
// ✅ Error handling configured
// ✅ Logging configured
// ✅ Security headers (helmet)
// ✅ Rate limiting enabled
// ✅ CORS configured
// ✅ Database connection pooling
// ✅ SSL/HTTPS enabled
// ✅ Process manager (PM2) configured
// ✅ Reverse proxy (Nginx) configured
// ✅ Monitoring set up
// ✅ Backup strategy
// ✅ Health check endpoint
// ✅ Graceful shutdown
// ✅ Compression enabled
// ✅ Static files optimized
// ✅ Database indexes created
// ✅ Cache configured

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Process terminated');
    mongoose.connection.close(false, () => {
      process.exit(0);
    });
  });
});

// ============================================
// SUMMARY
// ============================================

/**
 * DEPLOYMENT & PRODUCTION SUMMARY:
 * 
 * 1. Environment: Configure for production
 * 2. PM2: Process management
 * 3. Nginx: Reverse proxy
 * 4. SSL: HTTPS configuration
 * 5. Monitoring: Logging and metrics
 * 6. CI/CD: Automated deployment
 * 7. Docker: Containerization
 * 8. Checklist: Production readiness
 */