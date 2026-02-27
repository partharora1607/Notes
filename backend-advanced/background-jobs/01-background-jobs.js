/**
 * ============================================
 * BACKGROUND JOBS - COMPLETE GUIDE
 * ============================================
 * 
 * This file covers:
 * - What are background jobs
 * - Bull (Redis-based job queue)
 * - Agenda.js
 * - Job scheduling
 * - Retry logic
 * - Job priorities
 * - Job monitoring
 */

// ============================================
// 1. WHAT ARE BACKGROUND JOBS?
// ============================================

/**
 * BACKGROUND JOBS: Async task processing
 * 
 * Use Cases:
 * - Email sending
 * - Image processing
 * - Data processing
 * - Report generation
 * - Scheduled tasks
 * - Long-running operations
 */

// ============================================
// 2. BULL (REDIS-BASED JOB QUEUE)
// ============================================

/**
 * INSTALLATION:
 * npm install bull
 * npm install redis
 */

class BullJobs {
  // Basic Bull setup
  static basicSetup() {
    const Queue = require('bull');
    
    return {
      setup: `
const Queue = require('bull');
const redis = require('redis');

// Create queue
const emailQueue = new Queue('email', {
  redis: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT
  }
});

// Add job
async function sendEmail(data) {
  await emailQueue.add({
    to: data.to,
    subject: data.subject,
    body: data.body
  });
}

// Process jobs
emailQueue.process(async (job) => {
  const { to, subject, body } = job.data;
  
  // Send email
  await sendEmailToUser(to, subject, body);
  
  return { success: true };
});

// Job events
emailQueue.on('completed', (job, result) => {
  console.log(\`Job \${job.id} completed\`, result);
});

emailQueue.on('failed', (job, error) => {
  console.error(\`Job \${job.id} failed\`, error);
});`
    };
  }

  // Job options
  static jobOptions() {
    return {
      example: `
// Job with options
await emailQueue.add(
  { to: 'user@example.com', subject: 'Hello', body: 'World' },
  {
    attempts: 3,           // Retry 3 times
    backoff: {
      type: 'exponential',
      delay: 2000
    },
    delay: 5000,          // Delay 5 seconds
    priority: 10,          // Higher priority
    removeOnComplete: true // Remove when complete
  }
);`
    };
  }

  // Scheduled jobs
  static scheduledJobs() {
    return {
      example: `
// Schedule job for specific time
const scheduledTime = new Date('2024-01-01T00:00:00Z');
await emailQueue.add(
  { to: 'user@example.com', subject: 'Happy New Year', body: '...' },
  {
    delay: scheduledTime.getTime() - Date.now()
  }
);

// Recurring jobs (using cron)
await emailQueue.add(
  { type: 'daily-report' },
  {
    repeat: {
      cron: '0 0 * * *' // Every day at midnight
    }
  }
);`
    };
  }
}

// ============================================
// 3. AGENDA.JS
// ============================================

/**
 * INSTALLATION:
 * npm install agenda
 */

class AgendaJobs {
  static setup() {
    const Agenda = require('agenda');
    
    return {
      setup: `
const Agenda = require('agenda');

const agenda = new Agenda({
  db: { address: process.env.MONGODB_URI, collection: 'jobs' }
});

// Define job
agenda.define('send email', async (job) => {
  const { to, subject, body } = job.attrs.data;
  await sendEmailToUser(to, subject, body);
});

// Schedule job
await agenda.schedule('in 5 minutes', 'send email', {
  to: 'user@example.com',
  subject: 'Hello',
  body: 'World'
});

// Recurring job
await agenda.every('1 hour', 'send reminder');

// Start agenda
await agenda.start();`
    };
  }
}

// ============================================
// 4. JOB BEST PRACTICES
// ============================================

class JobBestPractices {
  static practices() {
    return {
      design: [
        'Keep jobs idempotent',
        'Make jobs atomic',
        'Handle errors gracefully',
        'Log job progress'
      ],
      performance: [
        'Use job priorities',
        'Limit concurrent jobs',
        'Use job batching',
        'Monitor job queue size'
      ],
      reliability: [
        'Implement retry logic',
        'Use exponential backoff',
        'Set job timeouts',
        'Handle job failures'
      ]
    };
  }
}

module.exports = {
  BullJobs,
  AgendaJobs,
  JobBestPractices
};
