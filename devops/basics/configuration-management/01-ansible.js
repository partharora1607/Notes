/**
 * ============================================
 * ANSIBLE - CONFIGURATION MANAGEMENT
 * ============================================
 * 
 * 1. What is Ansible
 * 2. Ansible Architecture
 * 3. Playbooks
 * 4. Inventory
 * 5. Modules
 * 6. Roles
 * 7. Multiple Examples
 */

// ============================================
// 1. WHAT IS ANSIBLE
// ============================================

/**
 * ANSIBLE:
 * 
 * Configuration management and automation tool.
 * Agentless (uses SSH).
 * YAML-based configuration.
 * 
 * Benefits:
 * - Agentless
 * - Simple YAML syntax
 * - Idempotent
 * - Multi-platform
 */

// ============================================
// 2. ANSIBLE ARCHITECTURE
// ============================================

/**
 * ANSIBLE ARCHITECTURE:
 * 
 * Control Node:
 * - Runs Ansible
 * - Manages nodes
 * 
 * Managed Nodes:
 * - Target systems
 * - No agent needed
 * - SSH access
 * 
 * Inventory:
 * - List of managed nodes
 * - Groups and variables
 */

// ============================================
// 3. INVENTORY
// ============================================

/**
 * INVENTORY:
 * 
 * List of managed hosts.
 */

// Basic Inventory (inventory.ini)
const basicInventory = `
[web]
web1.example.com
web2.example.com

[db]
db1.example.com

[web:vars]
ansible_user=ubuntu
ansible_ssh_private_key_file=~/.ssh/id_rsa

[db:vars]
ansible_user=admin
`;

// Inventory with Groups
const inventoryWithGroups = `
[webservers]
web1 ansible_host=192.168.1.10
web2 ansible_host=192.168.1.11

[dbservers]
db1 ansible_host=192.168.1.20

[all:vars]
ansible_user=ubuntu
ansible_ssh_private_key_file=~/.ssh/id_rsa
ansible_python_interpreter=/usr/bin/python3
`;

// ============================================
// 4. PLAYBOOKS
// ============================================

/**
 * PLAYBOOKS:
 * 
 * YAML files defining automation tasks.
 */

// Basic Playbook (deploy.yml)
const basicPlaybook = `
---
- name: Deploy Node.js Application
  hosts: webservers
  become: yes
  
  tasks:
    - name: Update apt cache
      apt:
        update_cache: yes
    
    - name: Install Node.js
      apt:
        name: nodejs
        state: present
    
    - name: Install npm
      apt:
        name: npm
        state: present
    
    - name: Create app directory
      file:
        path: /var/www/myapp
        state: directory
        owner: www-data
        group: www-data
    
    - name: Copy application files
      copy:
        src: ./app
        dest: /var/www/myapp
    
    - name: Install dependencies
      npm:
        path: /var/www/myapp
        state: present
    
    - name: Start application
      systemd:
        name: myapp
        enabled: yes
        state: started
`;

// Playbook with Variables
const playbookWithVariables = `
---
- name: Configure Web Server
  hosts: webservers
  vars:
    app_name: myapp
    app_port: 3000
    app_user: www-data
  
  tasks:
    - name: Install packages
      apt:
        name:
          - nginx
          - nodejs
          - npm
        state: present
    
    - name: Configure Nginx
      template:
        src: nginx.conf.j2
        dest: /etc/nginx/sites-available/{{ app_name }}
      notify: restart nginx
    
    - name: Enable site
      file:
        src: /etc/nginx/sites-available/{{ app_name }}
        dest: /etc/nginx/sites-enabled/{{ app_name }}
        state: link
  
  handlers:
    - name: restart nginx
      systemd:
        name: nginx
        state: restarted
`;

// ============================================
// 5. MODULES
// ============================================

/**
 * ANSIBLE MODULES:
 * 
 * Pre-built tasks.
 * 
 * Common Modules:
 * - apt/yum: Package management
 * - copy: Copy files
 * - template: Template files
 * - service/systemd: Service management
 * - user: User management
 * - file: File operations
 * - command/shell: Execute commands
 */

// Module Examples
const moduleExamples = `
# Package Management
- name: Install packages
  apt:
    name:
      - nginx
      - nodejs
    state: present
    update_cache: yes

# File Operations
- name: Create directory
  file:
    path: /var/www/app
    state: directory
    mode: '0755'

- name: Copy file
  copy:
    src: /local/file.txt
    dest: /remote/file.txt
    owner: root
    group: root
    mode: '0644'

# Service Management
- name: Start and enable service
  systemd:
    name: nginx
    enabled: yes
    state: started

# User Management
- name: Create user
  user:
    name: appuser
    groups: www-data
    shell: /bin/bash
    create_home: yes

# Command Execution
- name: Run command
  command: npm install
  args:
    chdir: /var/www/app

# Template
- name: Configure app
  template:
    src: config.j2
    dest: /etc/app/config.conf
    owner: root
    group: root
    mode: '0644'
`;

// ============================================
// 6. ROLES
// ============================================

/**
 * ROLES:
 * 
 * Reusable playbook components.
 * Organized structure.
 */

// Role Structure
const roleStructure = `
roles/
  common/
    tasks/
      main.yml
    handlers/
      main.yml
    templates/
      nginx.conf.j2
    vars/
      main.yml
    defaults/
      main.yml
    meta/
      main.yml
`;

// Role Example (roles/web/tasks/main.yml)
const roleTasks = `
---
- name: Install Nginx
  apt:
    name: nginx
    state: present

- name: Configure Nginx
  template:
    src: nginx.conf.j2
    dest: /etc/nginx/nginx.conf
  notify: restart nginx

- name: Start Nginx
  systemd:
    name: nginx
    enabled: yes
    state: started
`;

// Using Roles in Playbook
const playbookWithRoles = `
---
- name: Configure Servers
  hosts: all
  become: yes
  
  roles:
    - common
    - web
    - db
`;

// ============================================
// 7. COMPLETE EXAMPLE
// ============================================

/**
 * COMPLETE DEPLOYMENT EXAMPLE:
 */

// Complete Playbook (deploy-app.yml)
const completePlaybook = `
---
- name: Deploy Node.js Application
  hosts: webservers
  become: yes
  vars:
    app_name: myapp
    app_port: 3000
    app_user: nodejs
    app_dir: /var/www/{{ app_name }}
  
  tasks:
    - name: Update system
      apt:
        update_cache: yes
        upgrade: dist
    
    - name: Install Node.js
      apt:
        name:
          - nodejs
          - npm
        state: present
    
    - name: Create app user
      user:
        name: "{{ app_user }}"
        system: yes
        shell: /bin/bash
        create_home: yes
    
    - name: Create app directory
      file:
        path: "{{ app_dir }}"
        state: directory
        owner: "{{ app_user }}"
        group: "{{ app_user }}"
        mode: '0755'
    
    - name: Copy application files
      copy:
        src: ./app/
        dest: "{{ app_dir }}"
        owner: "{{ app_user }}"
        group: "{{ app_user }}"
    
    - name: Install dependencies
      npm:
        path: "{{ app_dir }}"
        state: present
      become_user: "{{ app_user }}"
    
    - name: Create systemd service
      template:
        src: app.service.j2
        dest: /etc/systemd/system/{{ app_name }}.service
      notify:
        - reload systemd
        - restart app
  
  handlers:
    - name: reload systemd
      systemd:
        daemon_reload: yes
    
    - name: restart app
      systemd:
        name: "{{ app_name }}"
        state: restarted
        enabled: yes
`;

// Systemd Service Template (app.service.j2)
const systemdServiceTemplate = `
[Unit]
Description={{ app_name }} Node.js Application
After=network.target

[Service]
Type=simple
User={{ app_user }}
WorkingDirectory={{ app_dir }}
ExecStart=/usr/bin/node {{ app_dir }}/server.js
Restart=always
RestartSec=10
Environment=NODE_ENV=production
Environment=PORT={{ app_port }}

[Install]
WantedBy=multi-user.target
`;

// ============================================
// 8. ANSIBLE COMMANDS
// ============================================

/**
 * ANSIBLE COMMANDS:
 */

const ansibleCommands = `
# Run playbook
ansible-playbook deploy.yml

# Run with specific inventory
ansible-playbook -i inventory.ini deploy.yml

# Run with extra variables
ansible-playbook deploy.yml -e "app_port=8080"

# Run specific task
ansible-playbook deploy.yml --tags "install"

# Check mode (dry-run)
ansible-playbook deploy.yml --check

# Run ad-hoc command
ansible webservers -m ping

# Run command on hosts
ansible webservers -m shell -a "uptime"

# Copy file
ansible webservers -m copy -a "src=/local/file dest=/remote/file"
`;

// ============================================
// SUMMARY
// ============================================

/**
 * ANSIBLE SUMMARY:
 * 
 * 1. Ansible: Agentless configuration management
 * 2. Inventory: List of managed hosts
 * 3. Playbooks: YAML automation tasks
 * 4. Modules: Pre-built tasks
 * 5. Roles: Reusable components
 * 6. Idempotent: Safe to run multiple times
 */