/**
 * ============================================
 * PYTHON AUTOMATION
 * ============================================
 * 
 * 1. Python Scripting Basics
 * 2. File Operations
 * 3. System Operations
 * 4. API Automation
 * 5. Database Automation
 * 6. Deployment Scripts
 * 7. Multiple Examples
 */

// ============================================
// 1. PYTHON SCRIPTING BASICS
// ============================================

/**
 * PYTHON AUTOMATION:
 * 
 * Python for DevOps automation.
 * Cross-platform.
 * Rich libraries.
 */

// Basic Python Script Template
const basicPythonScript = `#!/usr/bin/env python3
"""
Script description
Author: Your Name
Date: 2024
"""

import sys
import os
import logging

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

def main():
    logging.info("Script started")
    # Your code here
    logging.info("Script completed")

if __name__ == "__main__":
    main()
`;

// ============================================
// 2. FILE OPERATIONS
// ============================================

/**
 * FILE OPERATIONS:
 */

// File Operations Examples
const fileOperations = `#!/usr/bin/env python3
import os
import shutil
import json
from pathlib import Path

# Read file
def read_file(file_path):
    with open(file_path, 'r') as f:
        return f.read()

# Write file
def write_file(file_path, content):
    with open(file_path, 'w') as f:
        f.write(content)

# Copy file
def copy_file(src, dst):
    shutil.copy2(src, dst)

# Create directory
def create_directory(path):
    os.makedirs(path, exist_ok=True)

# List files
def list_files(directory):
    return [f for f in os.listdir(directory) if os.path.isfile(os.path.join(directory, f))]

# Read JSON
def read_json(file_path):
    with open(file_path, 'r') as f:
        return json.load(f)

# Write JSON
def write_json(file_path, data):
    with open(file_path, 'w') as f:
        json.dump(data, f, indent=2)
`;

// ============================================
// 3. SYSTEM OPERATIONS
// ============================================

/**
 * SYSTEM OPERATIONS:
 */

// System Operations Examples
const systemOperations = `#!/usr/bin/env python3
import subprocess
import os
import platform
import psutil

# Execute command
def run_command(command):
    result = subprocess.run(
        command,
        shell=True,
        capture_output=True,
        text=True
    )
    return result.stdout, result.stderr, result.returncode

# Check disk usage
def check_disk_usage(path="/"):
    stat = shutil.disk_usage(path)
    total = stat.total / (1024**3)  # GB
    used = stat.used / (1024**3)
    free = stat.free / (1024**3)
    percent = (used / total) * 100
    return {
        'total': total,
        'used': used,
        'free': free,
        'percent': percent
    }

# Check memory usage
def check_memory():
    memory = psutil.virtual_memory()
    return {
        'total': memory.total / (1024**3),
        'used': memory.used / (1024**3),
        'free': memory.free / (1024**3),
        'percent': memory.percent
    }

# Check CPU usage
def check_cpu():
    return psutil.cpu_percent(interval=1)

# Get system info
def get_system_info():
    return {
        'platform': platform.system(),
        'release': platform.release(),
        'architecture': platform.machine(),
        'hostname': platform.node()
    }
`;

// ============================================
// 4. API AUTOMATION
// ============================================

/**
 * API AUTOMATION:
 */

// API Automation Examples
const apiAutomation = `#!/usr/bin/env python3
import requests
import json
from typing import Dict, Any

class APIClient:
    def __init__(self, base_url: str, api_key: str = None):
        self.base_url = base_url
        self.session = requests.Session()
        if api_key:
            self.session.headers.update({'Authorization': f'Bearer {api_key}'})
    
    def get(self, endpoint: str, params: Dict = None) -> Dict[str, Any]:
        response = self.session.get(f"{self.base_url}{endpoint}", params=params)
        response.raise_for_status()
        return response.json()
    
    def post(self, endpoint: str, data: Dict) -> Dict[str, Any]:
        response = self.session.post(
            f"{self.base_url}{endpoint}",
            json=data
        )
        response.raise_for_status()
        return response.json()
    
    def put(self, endpoint: str, data: Dict) -> Dict[str, Any]:
        response = self.session.put(
            f"{self.base_url}{endpoint}",
            json=data
        )
        response.raise_for_status()
        return response.json()
    
    def delete(self, endpoint: str) -> None:
        response = self.session.delete(f"{self.base_url}{endpoint}")
        response.raise_for_status()

# Usage
client = APIClient("https://api.example.com", api_key="your-key")
data = client.get("/users")
`;

// ============================================
// 5. DEPLOYMENT SCRIPT
// ============================================

/**
 * DEPLOYMENT SCRIPT:
 */

// Complete Deployment Script
const deploymentScript = `#!/usr/bin/env python3
"""
Deployment automation script
"""

import os
import shutil
import subprocess
import logging
from datetime import datetime
from pathlib import Path

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

class Deployment:
    def __init__(self, app_name: str, app_dir: str, backup_dir: str):
        self.app_name = app_name
        self.app_dir = Path(app_dir)
        self.backup_dir = Path(backup_dir)
        self.timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
    
    def create_backup(self):
        """Create backup of current deployment"""
        logging.info("Creating backup...")
        backup_path = self.backup_dir / f"backup_{self.timestamp}.tar.gz"
        self.backup_dir.mkdir(parents=True, exist_ok=True)
        
        if self.app_dir.exists():
            shutil.make_archive(
                str(backup_path).replace('.tar.gz', ''),
                'gztar',
                self.app_dir
            )
            logging.info(f"Backup created: {backup_path}")
            return backup_path
        return None
    
    def deploy_files(self, source_dir: str):
        """Deploy application files"""
        logging.info("Deploying files...")
        source = Path(source_dir)
        
        # Create app directory
        self.app_dir.mkdir(parents=True, exist_ok=True)
        
        # Copy files
        for item in source.iterdir():
            dest = self.app_dir / item.name
            if item.is_dir():
                shutil.copytree(item, dest, dirs_exist_ok=True)
            else:
                shutil.copy2(item, dest)
        
        logging.info("Files deployed")
    
    def install_dependencies(self):
        """Install application dependencies"""
        logging.info("Installing dependencies...")
        result = subprocess.run(
            ['npm', 'install', '--production'],
            cwd=self.app_dir,
            capture_output=True,
            text=True
        )
        
        if result.returncode != 0:
            raise Exception(f"npm install failed: {result.stderr}")
        
        logging.info("Dependencies installed")
    
    def restart_service(self):
        """Restart application service"""
        logging.info("Restarting service...")
        result = subprocess.run(
            ['systemctl', 'restart', self.app_name],
            capture_output=True,
            text=True
        )
        
        if result.returncode != 0:
            raise Exception(f"Service restart failed: {result.stderr}")
        
        logging.info("Service restarted")
    
    def health_check(self, url: str, timeout: int = 30):
        """Check application health"""
        import time
        import requests
        
        logging.info("Running health check...")
        time.sleep(5)  # Wait for service to start
        
        for i in range(timeout):
            try:
                response = requests.get(url, timeout=5)
                if response.status_code == 200:
                    logging.info("Health check passed")
                    return True
            except:
                pass
            time.sleep(1)
        
        raise Exception("Health check failed")
    
    def deploy(self, source_dir: str, health_url: str):
        """Complete deployment process"""
        try:
            self.create_backup()
            self.deploy_files(source_dir)
            self.install_dependencies()
            self.restart_service()
            self.health_check(health_url)
            logging.info("Deployment completed successfully")
        except Exception as e:
            logging.error(f"Deployment failed: {e}")
            raise

# Usage
if __name__ == "__main__":
    deployment = Deployment(
        app_name="myapp",
        app_dir="/var/www/myapp",
        backup_dir="/var/backups/myapp"
    )
    
    deployment.deploy(
        source_dir="./dist",
        health_url="http://localhost:3000/health"
    )
`;

// ============================================
// 6. MONITORING SCRIPT
// ============================================

/**
 * MONITORING SCRIPT:
 */

// Monitoring Script
const monitoringScript = `#!/usr/bin/env python3
"""
System monitoring script
"""

import psutil
import time
import logging
from datetime import datetime

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

class SystemMonitor:
    def __init__(self, thresholds: dict):
        self.thresholds = thresholds
    
    def check_disk(self):
        """Check disk usage"""
        disk = psutil.disk_usage('/')
        percent = disk.percent
        
        if percent > self.thresholds.get('disk', 80):
            logging.warning(f"Disk usage: {percent}%")
            return False
        return True
    
    def check_memory(self):
        """Check memory usage"""
        memory = psutil.virtual_memory()
        percent = memory.percent
        
        if percent > self.thresholds.get('memory', 90):
            logging.warning(f"Memory usage: {percent}%")
            return False
        return True
    
    def check_cpu(self):
        """Check CPU usage"""
        cpu = psutil.cpu_percent(interval=1)
        
        if cpu > self.thresholds.get('cpu', 80):
            logging.warning(f"CPU usage: {cpu}%")
            return False
        return True
    
    def monitor(self, interval: int = 60):
        """Continuous monitoring"""
        while True:
            logging.info("Running system checks...")
            self.check_disk()
            self.check_memory()
            self.check_cpu()
            time.sleep(interval)

# Usage
if __name__ == "__main__":
    monitor = SystemMonitor({
        'disk': 80,
        'memory': 90,
        'cpu': 80
    })
    monitor.monitor(interval=60)
`;

// ============================================
// SUMMARY
// ============================================

/**
 * PYTHON AUTOMATION SUMMARY:
 * 
 * 1. Basics: Script structure, logging
 * 2. File Operations: Read, write, copy, JSON
 * 3. System Operations: Commands, disk, memory, CPU
 * 4. API Automation: HTTP requests, API client
 * 5. Deployment: Backup, deploy, restart, health check
 * 6. Monitoring: System monitoring, alerts
 */