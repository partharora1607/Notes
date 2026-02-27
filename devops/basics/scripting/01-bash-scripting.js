/**
 * ============================================
 * BASH SCRIPTING
 * ============================================
 * 
 * 1. Bash Scripting Basics
 * 2. Variables
 * 3. Conditionals
 * 4. Loops
 * 5. Functions
 * 6. Error Handling
 * 7. Practical Examples
 */

// ============================================
// 1. BASH SCRIPTING BASICS
// ============================================

/**
 * BASH SCRIPT:
 * 
 * Shell script for automation.
 * File extension: .sh
 * Shebang: #!/bin/bash
 */

// Basic Script Template
const basicScript = `#!/bin/bash

# Script description
# Author: Your Name
# Date: $(date)

echo "Hello, World!"
`;

// ============================================
// 2. VARIABLES
// ============================================

/**
 * VARIABLES:
 */

// Variable Examples
const variableExamples = `#!/bin/bash

# Define variable
NAME="John"
AGE=30

# Use variable
echo "Name: $NAME"
echo "Age: $AGE"

# Command substitution
DATE=$(date)
echo "Current date: $DATE"

# Environment variables
echo "Home: $HOME"
echo "User: $USER"
echo "Path: $PATH"

# Read input
read -p "Enter your name: " USERNAME
echo "Hello, $USERNAME"
`;

// ============================================
// 3. CONDITIONALS
// ============================================

/**
 * CONDITIONALS:
 */

// If-Else Examples
const conditionalExamples = `#!/bin/bash

# Basic if-else
if [ "$1" == "start" ]; then
    echo "Starting service..."
elif [ "$1" == "stop" ]; then
    echo "Stopping service..."
else
    echo "Usage: $0 {start|stop}"
fi

# File checks
if [ -f "/etc/passwd" ]; then
    echo "File exists"
fi

if [ -d "/var/www" ]; then
    echo "Directory exists"
fi

# Numeric comparisons
AGE=25
if [ $AGE -ge 18 ]; then
    echo "Adult"
else
    echo "Minor"
fi

# String comparisons
NAME="admin"
if [ "$NAME" == "admin" ]; then
    echo "Admin user"
fi
`;

// ============================================
// 4. LOOPS
// ============================================

/**
 * LOOPS:
 */

// Loop Examples
const loopExamples = `#!/bin/bash

# For loop
for i in {1..5}; do
    echo "Number: $i"
done

# For loop with array
FRUITS=("apple" "banana" "orange")
for fruit in "${FRUITS[@]}"; do
    echo "Fruit: $fruit"
done

# While loop
COUNT=0
while [ $COUNT -lt 5 ]; do
    echo "Count: $COUNT"
    COUNT=$((COUNT + 1))
done

# Loop through files
for file in *.txt; do
    echo "Processing: $file"
done

# Loop with command output
for user in $(cat /etc/passwd | cut -d: -f1); do
    echo "User: $user"
done
`;

// ============================================
// 5. FUNCTIONS
// ============================================

/**
 * FUNCTIONS:
 */

// Function Examples
const functionExamples = `#!/bin/bash

# Define function
greet() {
    echo "Hello, $1!"
}

# Call function
greet "John"

# Function with return value
add() {
    local sum=$(( $1 + $2 ))
    echo $sum
}

RESULT=$(add 5 3)
echo "Sum: $RESULT"

# Function with multiple operations
deploy() {
    local app_name=$1
    local env=$2
    
    echo "Deploying $app_name to $env..."
    # Deployment logic here
    return 0
}

deploy "myapp" "production"
`;

// ============================================
// 6. ERROR HANDLING
// ============================================

/**
 * ERROR HANDLING:
 */

// Error Handling Examples
const errorHandling = `#!/bin/bash

# Exit on error
set -e

# Exit on undefined variable
set -u

# Exit on pipe failure
set -o pipefail

# Error handling function
handle_error() {
    echo "Error occurred at line $1"
    exit 1
}

trap 'handle_error $LINENO' ERR

# Command with error checking
if ! command -v node &> /dev/null; then
    echo "Node.js not found"
    exit 1
fi

# Check command success
if command -v npm; then
    echo "npm found"
else
    echo "npm not found"
    exit 1
fi
`;

// ============================================
// 7. PRACTICAL EXAMPLES
// ============================================

/**
 * EXAMPLE: Deployment Script
 */

const deploymentScript = `#!/bin/bash

set -e

APP_NAME="myapp"
APP_DIR="/var/www/$APP_NAME"
BACKUP_DIR="/var/backups/$APP_NAME"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m' # No Color

# Logging function
log() {
    echo -e "${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1"
}

error() {
    echo -e "${RED}[ERROR]${NC} $1"
    exit 1
}

# Backup function
backup() {
    log "Creating backup..."
    mkdir -p "$BACKUP_DIR"
    tar -czf "$BACKUP_DIR/backup_$TIMESTAMP.tar.gz" "$APP_DIR" || error "Backup failed"
    log "Backup created: backup_$TIMESTAMP.tar.gz"
}

# Deploy function
deploy() {
    log "Starting deployment..."
    
    # Check if app directory exists
    if [ ! -d "$APP_DIR" ]; then
        log "Creating app directory..."
        mkdir -p "$APP_DIR"
    fi
    
    # Backup existing deployment
    if [ -d "$APP_DIR" ] && [ "$(ls -A $APP_DIR)" ]; then
        backup
    fi
    
    # Copy new files
    log "Copying files..."
    cp -r ./dist/* "$APP_DIR/" || error "Copy failed"
    
    # Install dependencies
    log "Installing dependencies..."
    cd "$APP_DIR"
    npm install --production || error "npm install failed"
    
    # Restart service
    log "Restarting service..."
    systemctl restart "$APP_NAME" || error "Service restart failed"
    
    # Health check
    log "Running health check..."
    sleep 5
    if curl -f http://localhost:3000/health > /dev/null 2>&1; then
        log "Deployment successful!"
    else
        error "Health check failed"
    fi
}

# Main execution
main() {
    log "Deployment script started"
    deploy
    log "Deployment completed successfully"
}

main "$@"
`;

/**
 * EXAMPLE: System Monitoring Script
 */

const monitoringScript = `#!/bin/bash

# System monitoring script

check_disk() {
    USAGE=$(df -h / | awk 'NR==2 {print $5}' | sed 's/%//')
    if [ $USAGE -gt 80 ]; then
        echo "WARNING: Disk usage is ${USAGE}%"
        return 1
    fi
    return 0
}

check_memory() {
    MEMORY=$(free | grep Mem | awk '{printf "%.0f", $3/$2 * 100}')
    if [ $MEMORY -gt 90 ]; then
        echo "WARNING: Memory usage is ${MEMORY}%"
        return 1
    fi
    return 0
}

check_cpu() {
    CPU=$(top -bn1 | grep "Cpu(s)" | awk '{print $2}' | sed 's/%us,//')
    CPU_INT=${CPU%.*}
    if [ $CPU_INT -gt 80 ]; then
        echo "WARNING: CPU usage is ${CPU}%"
        return 1
    fi
    return 0
}

# Run checks
check_disk
check_memory
check_cpu

echo "System checks completed"
`;

/**
 * EXAMPLE: Log Rotation Script
 */

const logRotationScript = `#!/bin/bash

LOG_DIR="/var/log/myapp"
MAX_SIZE=100M
KEEP_DAYS=7

# Rotate logs
rotate_logs() {
    cd "$LOG_DIR"
    
    for logfile in *.log; do
        if [ -f "$logfile" ]; then
            # Check file size
            SIZE=$(du -h "$logfile" | cut -f1)
            
            # Compress old logs
            if [ -f "$logfile" ] && [ $(find "$logfile" -mtime +$KEEP_DAYS) ]; then
                gzip "$logfile"
            fi
            
            # Remove old compressed logs
            find . -name "*.log.gz" -mtime +$KEEP_DAYS -delete
        fi
    done
}

rotate_logs
echo "Log rotation completed"
`;

// ============================================
// SUMMARY
// ============================================

/**
 * BASH SCRIPTING SUMMARY:
 * 
 * 1. Basics: Shebang, variables, commands
 * 2. Conditionals: if-else, file checks
 * 3. Loops: for, while
 * 4. Functions: Reusable code blocks
 * 5. Error Handling: set -e, trap, error checking
 * 6. Practical: Deployment, monitoring, automation
 */