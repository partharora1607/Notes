/**
 * ============================================
 * CRON JOBS
 * ============================================
 * 
 * 1. What are Cron Jobs
 * 2. Cron Syntax
 * 3. Cron Examples
 * 4. Crontab Management
 * 5. Best Practices
 * 6. Multiple Examples
 */

// ============================================
// 1. WHAT ARE CRON JOBS
// ============================================

/**
 * CRON JOBS:
 * 
 * Scheduled tasks in Linux/Unix.
 * Automate repetitive tasks.
 * Run at specified times.
 * 
 * Use Cases:
 * - Backups
 * - Log rotation
 * - System maintenance
 * - Data synchronization
 * - Monitoring
 */

// ============================================
// 2. CRON SYNTAX
// ============================================

/**
 * CRON SYNTAX:
 * 
 * * * * * * command
 * │ │ │ │ │
 * │ │ │ │ └─── Day of week (0-7, Sunday = 0 or 7)
 * │ │ │ └───── Month (1-12)
 * │ │ └─────── Day of month (1-31)
 * │ └───────── Hour (0-23)
 * └─────────── Minute (0-59)
 * 
 * Special Characters:
 * - * : Any value
 * - , : Value list separator
 * - - : Range
 * - / : Step values
 */

// ============================================
// 3. CRON EXAMPLES
// ============================================

/**
 * CRON EXAMPLES:
 */

// Common Cron Patterns
const cronExamples = `
# Every minute
* * * * * /path/to/script.sh

# Every hour
0 * * * * /path/to/script.sh

# Every day at midnight
0 0 * * * /path/to/script.sh

# Every day at 2 AM
0 2 * * * /path/to/script.sh

# Every week (Sunday at midnight)
0 0 * * 0 /path/to/script.sh

# Every month (1st day at midnight)
0 0 1 * * /path/to/script.sh

# Every 5 minutes
*/5 * * * * /path/to/script.sh

# Every 30 minutes
*/30 * * * * /path/to/script.sh

# Every weekday at 9 AM
0 9 * * 1-5 /path/to/script.sh

# Every day at 6 PM
0 18 * * * /path/to/script.sh

# Twice daily (9 AM and 9 PM)
0 9,21 * * * /path/to/script.sh

# Every 15 minutes
*/15 * * * * /path/to/script.sh
`;

// ============================================
// 4. CRONTAB MANAGEMENT
// ============================================

/**
 * CRONTAB COMMANDS:
 */

const crontabCommands = `
# Edit crontab
crontab -e

# List crontab
crontab -l

# Remove crontab
crontab -r

# Edit specific user's crontab (as root)
crontab -u username -e

# List specific user's crontab
crontab -u username -l
`;

// ============================================
// 5. PRACTICAL EXAMPLES
// ============================================

/**
 * EXAMPLE: Backup Script
 */

const backupCron = `
# Daily backup at 2 AM
0 2 * * * /usr/local/bin/backup.sh

# Weekly backup on Sunday at 3 AM
0 3 * * 0 /usr/local/bin/weekly-backup.sh

# Monthly backup on 1st day at 4 AM
0 4 1 * * /usr/local/bin/monthly-backup.sh
`;

/**
 * EXAMPLE: Log Rotation
 */

const logRotationCron = `
# Rotate logs daily at midnight
0 0 * * * /usr/local/bin/rotate-logs.sh

# Clean old logs weekly
0 1 * * 0 /usr/local/bin/clean-logs.sh
`;

/**
 * EXAMPLE: System Monitoring
 */

const monitoringCron = `
# Check disk usage every hour
0 * * * * /usr/local/bin/check-disk.sh

# Check system health every 15 minutes
*/15 * * * * /usr/local/bin/health-check.sh

# Send system report daily
0 8 * * 1-5 /usr/local/bin/send-report.sh
`;

/**
 * EXAMPLE: Application Tasks
 */

const applicationCron = `
# Clear cache every hour
0 * * * * /usr/local/bin/clear-cache.sh

# Generate reports daily at 6 AM
0 6 * * * /usr/local/bin/generate-reports.sh

# Sync data every 30 minutes
*/30 * * * * /usr/local/bin/sync-data.sh

# Database backup every 6 hours
0 */6 * * * /usr/local/bin/db-backup.sh
`;

// ============================================
// 6. BEST PRACTICES
// ============================================

/**
 * CRON BEST PRACTICES:
 * 
 * 1. Use absolute paths
 * 2. Redirect output to logs
 * 3. Set environment variables
 * 4. Use locking to prevent overlaps
 * 5. Log all output
 * 6. Test scripts manually first
 * 7. Document cron jobs
 */

// Best Practice Cron Entry
const bestPracticeCron = `
# Best practice format
0 2 * * * /usr/local/bin/script.sh >> /var/log/script.log 2>&1

# With environment variables
PATH=/usr/local/bin:/usr/bin:/bin
SHELL=/bin/bash
0 2 * * * /usr/local/bin/script.sh >> /var/log/script.log 2>&1

# With locking (prevent overlap)
0 2 * * * flock -n /tmp/script.lock /usr/local/bin/script.sh >> /var/log/script.log 2>&1
`;

// ============================================
// 7. COMPLETE CRONTAB EXAMPLE
// ============================================

/**
 * COMPLETE CRONTAB:
 */

const completeCrontab = `
# Environment variables
PATH=/usr/local/bin:/usr/bin:/bin
SHELL=/bin/bash
MAILTO=admin@example.com

# Application backups
0 2 * * * /usr/local/bin/app-backup.sh >> /var/log/backup.log 2>&1

# Log rotation
0 0 * * * /usr/local/bin/rotate-logs.sh >> /var/log/rotation.log 2>&1

# System monitoring
*/15 * * * * /usr/local/bin/monitor.sh >> /var/log/monitor.log 2>&1

# Cache cleanup
0 3 * * * /usr/local/bin/clear-cache.sh >> /var/log/cache.log 2>&1

# Database maintenance
0 4 * * 0 /usr/local/bin/db-maintenance.sh >> /var/log/db.log 2>&1

# Health checks
*/5 * * * * /usr/local/bin/health-check.sh >> /var/log/health.log 2>&1
`;

// ============================================
// SUMMARY
// ============================================

/**
 * CRON JOBS SUMMARY:
 * 
 * 1. Cron: Scheduled tasks in Linux
 * 2. Syntax: * * * * * command
 * 3. Management: crontab -e, -l, -r
 * 4. Best Practices: Absolute paths, logging, locking
 * 5. Use Cases: Backups, monitoring, maintenance
 */