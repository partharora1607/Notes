/**
 * ============================================
 * NODEMAILER - COMPLETE GUIDE
 * ============================================
 * 
 * From Basics to Advanced - All Topics Covered
 */

const nodemailer = require('nodemailer');
const express = require('express');
const app = express();

// ============================================
// 1. WHAT IS NODEMAILER
// ============================================

/**
 * NODEMAILER:
 * 
 * Nodemailer is a module for Node.js applications
 * to send emails easily.
 * 
 * Key Features:
 * - Send emails from Node.js
 * - Support for HTML and text emails
 * - File attachments
 * - Multiple transport methods
 * - Template support
 * - SMTP, OAuth2, and more
 */

/**
 * USE CASES:
 * 
 * - User registration emails
 * - Password reset emails
 * - Newsletter
 * - Notifications
 * - Transactional emails
 * - Email verification
 */

// ============================================
// 2. INSTALLATION
// ============================================

/**
 * INSTALLATION:
 * 
 * npm install nodemailer
 * 
 * For TypeScript:
 * npm install nodemailer @types/nodemailer
 */

// ============================================
// 3. BASIC SETUP
// ============================================

/**
 * BASIC SETUP:
 * 
 * 1. Create transporter
 * 2. Configure mail options
 * 3. Send email
 */

// Basic Transporter (Gmail example)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-app-password'  // Use App Password, not regular password
  }
});

// Basic Email
const mailOptions = {
  from: 'your-email@gmail.com',
  to: 'recipient@example.com',
  subject: 'Test Email',
  text: 'Hello, this is a test email!'
};

// Send Email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log('Error:', error);
  } else {
    console.log('Email sent:', info.response);
  }
});

// ============================================
// 4. SMTP CONFIGURATION
// ============================================

/**
 * SMTP CONFIGURATION:
 * 
 * Different email providers have different SMTP settings.
 */

// Gmail SMTP
const gmailTransporter = nodemailer.createTransport({
  service: 'gmail',
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,  // true for 465, false for other ports
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-app-password'
  }
});

// Outlook/Hotmail SMTP
const outlookTransporter = nodemailer.createTransport({
  service: 'hotmail',
  host: 'smtp-mail.outlook.com',
  port: 587,
  secure: false,
  auth: {
    user: 'your-email@outlook.com',
    pass: 'your-password'
  }
});

// Custom SMTP
const customTransporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: 'username',
    pass: 'password'
  },
  tls: {
    rejectUnauthorized: false  // For self-signed certificates
  }
});

// ============================================
// 5. SENDING TEXT EMAILS
// ============================================

/**
 * TEXT EMAILS:
 * 
 * Simple plain text emails.
 */

const sendTextEmail = async () => {
  const mailOptions = {
    from: 'sender@example.com',
    to: 'recipient@example.com',
    subject: 'Plain Text Email',
    text: 'This is a plain text email message.'
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

// ============================================
// 6. SENDING HTML EMAILS
// ============================================

/**
 * HTML EMAILS:
 * 
 * Rich HTML formatted emails.
 */

const sendHtmlEmail = async () => {
  const mailOptions = {
    from: 'sender@example.com',
    to: 'recipient@example.com',
    subject: 'HTML Email',
    html: `
      <h1>Welcome!</h1>
      <p>This is an <strong>HTML</strong> email.</p>
      <ul>
        <li>Feature 1</li>
        <li>Feature 2</li>
        <li>Feature 3</li>
      </ul>
    `
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

// HTML Email with Both Text and HTML
const sendMultipartEmail = async () => {
  const mailOptions = {
    from: 'sender@example.com',
    to: 'recipient@example.com',
    subject: 'Multipart Email',
    text: 'This is the plain text version.',
    html: '<h1>This is the HTML version</h1>'
  };

  await transporter.sendMail(mailOptions);
};

// ============================================
// 7. SENDING TO MULTIPLE RECIPIENTS
// ============================================

/**
 * MULTIPLE RECIPIENTS:
 * 
 * Send to multiple recipients.
 */

// Multiple Recipients
const sendToMultiple = async () => {
  const mailOptions = {
    from: 'sender@example.com',
    to: 'user1@example.com, user2@example.com, user3@example.com',
    subject: 'Multiple Recipients',
    text: 'This email is sent to multiple recipients.'
  };

  await transporter.sendMail(mailOptions);
};

// CC and BCC
const sendWithCcBcc = async () => {
  const mailOptions = {
    from: 'sender@example.com',
    to: 'recipient@example.com',
    cc: 'cc@example.com',
    bcc: 'bcc@example.com',
    subject: 'Email with CC and BCC',
    text: 'This email has CC and BCC recipients.'
  };

  await transporter.sendMail(mailOptions);
};

// Array Format
const sendToArray = async () => {
  const mailOptions = {
    from: 'sender@example.com',
    to: ['user1@example.com', 'user2@example.com'],
    subject: 'Array Recipients',
    text: 'Recipients as array.'
  };

  await transporter.sendMail(mailOptions);
};

// ============================================
// 8. FILE ATTACHMENTS
// ============================================

/**
 * ATTACHMENTS:
 * 
 * Attach files to emails.
 */

// Single Attachment
const sendWithAttachment = async () => {
  const mailOptions = {
    from: 'sender@example.com',
    to: 'recipient@example.com',
    subject: 'Email with Attachment',
    text: 'Please find the attachment.',
    attachments: [
      {
        filename: 'document.pdf',
        path: './path/to/document.pdf'
      }
    ]
  };

  await transporter.sendMail(mailOptions);
};

// Multiple Attachments
const sendWithMultipleAttachments = async () => {
  const mailOptions = {
    from: 'sender@example.com',
    to: 'recipient@example.com',
    subject: 'Multiple Attachments',
    text: 'Multiple files attached.',
    attachments: [
      {
        filename: 'file1.pdf',
        path: './path/to/file1.pdf'
      },
      {
        filename: 'file2.jpg',
        path: './path/to/file2.jpg'
      },
      {
        filename: 'file3.docx',
        path: './path/to/file3.docx'
      }
    ]
  };

  await transporter.sendMail(mailOptions);
};

// Attachment from Buffer
const sendAttachmentFromBuffer = async () => {
  const fs = require('fs');
  const fileBuffer = fs.readFileSync('./path/to/file.pdf');

  const mailOptions = {
    from: 'sender@example.com',
    to: 'recipient@example.com',
    subject: 'Attachment from Buffer',
    text: 'File attached from buffer.',
    attachments: [
      {
        filename: 'document.pdf',
        content: fileBuffer
      }
    ]
  };

  await transporter.sendMail(mailOptions);
};

// Inline Images
const sendWithInlineImage = async () => {
  const mailOptions = {
    from: 'sender@example.com',
    to: 'recipient@example.com',
    subject: 'Email with Inline Image',
    html: `
      <h1>Welcome!</h1>
      <img src="cid:logo" alt="Logo">
      <p>This is an inline image.</p>
    `,
    attachments: [
      {
        filename: 'logo.png',
        path: './path/to/logo.png',
        cid: 'logo'  // Content ID for inline image
      }
    ]
  };

  await transporter.sendMail(mailOptions);
};

// ============================================
// 9. EMAIL TEMPLATES
// ============================================

/**
 * EMAIL TEMPLATES:
 * 
 * Use templates for consistent email design.
 */

// Simple Template Function
const createEmailTemplate = (name, message) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #4CAF50; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background-color: #f9f9f9; }
        .footer { text-align: center; padding: 20px; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Welcome ${name}!</h1>
        </div>
        <div class="content">
          <p>${message}</p>
        </div>
        <div class="footer">
          <p>&copy; 2024 Your Company</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

const sendTemplatedEmail = async (userEmail, userName) => {
  const mailOptions = {
    from: 'sender@example.com',
    to: userEmail,
    subject: 'Welcome Email',
    html: createEmailTemplate(userName, 'Thank you for joining us!')
  };

  await transporter.sendMail(mailOptions);
};

// Using Template Engine (Handlebars)
const handlebars = require('handlebars');
const fs = require('fs');

const sendHandlebarsTemplate = async () => {
  // Read template file
  const templateSource = fs.readFileSync('./templates/welcome.hbs', 'utf8');
  const template = handlebars.compile(templateSource);

  // Template data
  const data = {
    name: 'John Doe',
    message: 'Welcome to our platform!'
  };

  // Render template
  const html = template(data);

  const mailOptions = {
    from: 'sender@example.com',
    to: 'recipient@example.com',
    subject: 'Welcome',
    html: html
  };

  await transporter.sendMail(mailOptions);
};

// ============================================
// 10. OAuth2 AUTHENTICATION
// ============================================

/**
 * OAUTH2 AUTHENTICATION:
 * 
 * Use OAuth2 for Gmail and other providers.
 */

// Gmail OAuth2
const oauth2Transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: 'your-email@gmail.com',
    clientId: 'your-client-id',
    clientSecret: 'your-client-secret',
    refreshToken: 'your-refresh-token',
    accessToken: 'your-access-token'
  }
});

// ============================================
// 11. ERROR HANDLING
// ============================================

/**
 * ERROR HANDLING:
 * 
 * Proper error handling for email sending.
 */

// Try-Catch with Async/Await
const sendEmailWithErrorHandling = async () => {
  const mailOptions = {
    from: 'sender@example.com',
    to: 'recipient@example.com',
    subject: 'Test Email',
    text: 'This is a test email.'
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending email:', error);
    
    // Handle specific errors
    if (error.code === 'EAUTH') {
      console.error('Authentication failed');
    } else if (error.code === 'ECONNECTION') {
      console.error('Connection failed');
    }
    
    return { success: false, error: error.message };
  }
};

// Callback Error Handling
const sendEmailWithCallback = () => {
  const mailOptions = {
    from: 'sender@example.com',
    to: 'recipient@example.com',
    subject: 'Test Email',
    text: 'This is a test email.'
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error:', error);
      return;
    }
    console.log('Email sent:', info.messageId);
  });
};

// ============================================
// 12. VERIFY TRANSPORTER
// ============================================

/**
 * VERIFY TRANSPORTER:
 * 
 * Verify SMTP connection before sending.
 */

const verifyTransporter = async () => {
  try {
    await transporter.verify();
    console.log('Server is ready to take our messages');
  } catch (error) {
    console.error('Server verification failed:', error);
  }
};

// ============================================
// 13. REPLY-TO AND CUSTOM HEADERS
// ============================================

/**
 * REPLY-TO AND HEADERS:
 * 
 * Set reply-to address and custom headers.
 */

const sendWithReplyTo = async () => {
  const mailOptions = {
    from: 'sender@example.com',
    to: 'recipient@example.com',
    replyTo: 'support@example.com',
    subject: 'Email with Reply-To',
    text: 'Reply to support@example.com',
    headers: {
      'X-Custom-Header': 'Custom Value',
      'X-Priority': '1'
    }
  };

  await transporter.sendMail(mailOptions);
};

// ============================================
// 14. EXPRESS ROUTE INTEGRATION
// ============================================

/**
 * EXPRESS INTEGRATION:
 * 
 * Send emails from Express routes.
 */

// Send Welcome Email Route
app.post('/api/send-welcome-email', async (req, res) => {
  const { email, name } = req.body;

  const mailOptions = {
    from: 'noreply@example.com',
    to: email,
    subject: 'Welcome!',
    html: `
      <h1>Welcome ${name}!</h1>
      <p>Thank you for joining us.</p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ message: 'Welcome email sent successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send email' });
  }
});

// Password Reset Email Route
app.post('/api/send-password-reset', async (req, res) => {
  const { email, resetToken } = req.body;
  const resetUrl = `https://example.com/reset-password?token=${resetToken}`;

  const mailOptions = {
    from: 'noreply@example.com',
    to: email,
    subject: 'Password Reset',
    html: `
      <h1>Password Reset Request</h1>
      <p>Click the link below to reset your password:</p>
      <a href="${resetUrl}">Reset Password</a>
      <p>This link will expire in 1 hour.</p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ message: 'Password reset email sent' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send email' });
  }
});

// ============================================
// 15. ENVIRONMENT VARIABLES
// ============================================

/**
 * ENVIRONMENT VARIABLES:
 * 
 * Use environment variables for configuration.
 */

require('dotenv').config();

const envTransporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// .env file:
// EMAIL_USER=your-email@gmail.com
// EMAIL_PASSWORD=your-app-password
// EMAIL_FROM=noreply@example.com

// ============================================
// 16. BULK EMAIL SENDING
// ============================================

/**
 * BULK EMAIL:
 * 
 * Send emails to multiple recipients.
 */

const sendBulkEmails = async (recipients, subject, html) => {
  const results = [];

  for (const recipient of recipients) {
    const mailOptions = {
      from: 'sender@example.com',
      to: recipient.email,
      subject: subject,
      html: html.replace('{{name}}', recipient.name)
    };

    try {
      const info = await transporter.sendMail(mailOptions);
      results.push({ email: recipient.email, success: true, messageId: info.messageId });
    } catch (error) {
      results.push({ email: recipient.email, success: false, error: error.message });
    }
  }

  return results;
};

// Usage
const recipients = [
  { email: 'user1@example.com', name: 'User 1' },
  { email: 'user2@example.com', name: 'User 2' },
  { email: 'user3@example.com', name: 'User 3' }
];

const htmlTemplate = '<h1>Hello {{name}}!</h1><p>This is a bulk email.</p>';

// sendBulkEmails(recipients, 'Bulk Email', htmlTemplate);

// ============================================
// 17. EMAIL QUEUE (ADVANCED)
// ============================================

/**
 * EMAIL QUEUE:
 * 
 * Queue emails for better performance.
 */

// Using Bull Queue (example)
const Queue = require('bull');
const emailQueue = new Queue('email', {
  redis: { host: '127.0.0.1', port: 6379 }
});

// Add email to queue
const queueEmail = async (mailOptions) => {
  await emailQueue.add('send-email', mailOptions);
};

// Process queue
emailQueue.process('send-email', async (job) => {
  const mailOptions = job.data;
  await transporter.sendMail(mailOptions);
});

// ============================================
// 18. TESTING EMAIL (ETIQUETTE)
// ============================================

/**
 * TESTING TRANSPORTER:
 * 
 * Use Ethereal Email for testing.
 */

const createTestAccount = async () => {
  const testAccount = await nodemailer.createTestAccount();

  const testTransporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass
    }
  });

  return testTransporter;
};

// ============================================
// 19. BEST PRACTICES
// ============================================

/**
 * BEST PRACTICES:
 * 
 * 1. Use environment variables
 * 2. Handle errors properly
 * 3. Use templates for consistency
 * 4. Verify transporter before sending
 * 5. Use queue for bulk emails
 * 6. Set proper from address
 * 7. Include text version with HTML
 * 8. Test emails before production
 * 9. Use rate limiting
 * 10. Monitor email delivery
 */

// Best Practice Example
class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    });
  }

  async sendWelcomeEmail(userEmail, userName) {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: userEmail,
      subject: 'Welcome!',
      text: `Welcome ${userName}!`,
      html: this.getWelcomeTemplate(userName)
    };

    try {
      const info = await this.transporter.sendMail(mailOptions);
      return { success: true, messageId: info.messageId };
    } catch (error) {
      console.error('Error sending welcome email:', error);
      return { success: false, error: error.message };
    }
  }

  getWelcomeTemplate(name) {
    return `
      <h1>Welcome ${name}!</h1>
      <p>Thank you for joining us.</p>
    `;
  }

  async verifyConnection() {
    try {
      await this.transporter.verify();
      return true;
    } catch (error) {
      return false;
    }
  }
}

// ============================================
// 20. COMPLETE EXAMPLE
// ============================================

/**
 * COMPLETE EMAIL SERVICE:
 */

// Email Service Class
class CompleteEmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    });
  }

  async sendEmail(options) {
    const mailOptions = {
      from: process.env.EMAIL_FROM || options.from,
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html,
      attachments: options.attachments || []
    };

    try {
      const info = await this.transporter.sendMail(mailOptions);
      return { success: true, messageId: info.messageId };
    } catch (error) {
      console.error('Email error:', error);
      return { success: false, error: error.message };
    }
  }

  async sendWelcomeEmail(email, name) {
    return await this.sendEmail({
      to: email,
      subject: 'Welcome!',
      html: `<h1>Welcome ${name}!</h1>`
    });
  }

  async sendPasswordReset(email, resetToken) {
    const resetUrl = `${process.env.APP_URL}/reset-password?token=${resetToken}`;
    return await this.sendEmail({
      to: email,
      subject: 'Password Reset',
      html: `
        <h1>Password Reset</h1>
        <p>Click <a href="${resetUrl}">here</a> to reset your password.</p>
      `
    });
  }
}

// Usage
const emailService = new CompleteEmailService();

// Send welcome email
// emailService.sendWelcomeEmail('user@example.com', 'John Doe');

// Send password reset
// emailService.sendPasswordReset('user@example.com', 'reset-token-123');

// ============================================
// SUMMARY
// ============================================

/**
 * NODEMAILER SUMMARY:
 * 
 * 1. Installation: npm install nodemailer
 * 2. Transporter: Create with SMTP config
 * 3. Mail Options: from, to, subject, text/html
 * 4. Send: transporter.sendMail()
 * 5. Attachments: Array of file objects
 * 6. Templates: HTML templates with variables
 * 7. Error Handling: Try-catch or callbacks
 * 8. Best Practices: Env vars, templates, error handling
 * 9. Testing: Use Ethereal Email
 * 10. Production: Use queues for bulk emails
 */