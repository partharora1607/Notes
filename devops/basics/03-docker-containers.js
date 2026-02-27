/**
 * ============================================
 * DOCKER CONTAINERS
 * ============================================
 * 
 * 1. What is Docker
 * 2. Docker Architecture
 * 3. Images vs Containers
 * 4. Dockerfile
 * 5. Docker Layers
 * 6. Docker Volumes
 * 7. Docker Networks
 * 8. Docker Compose
 * 9. Container Lifecycle
 */

// ============================================
// 1. WHAT IS DOCKER
// ============================================

/**
 * DOCKER:
 * 
 * Platform for containerization.
 * 
 * Definition:
 * - Containerization platform
 * - Package application with dependencies
 * - Run anywhere consistently
 * - Lightweight virtualization
 * 
 * Benefits:
 * - Consistency across environments
 * - Isolation
 * - Portability
 * - Resource efficiency
 * - Fast deployment
 */

/**
 * DOCKER vs VIRTUAL MACHINES:
 * 
 * Virtual Machines:
 * - Full OS per VM
 * - Heavy resource usage
 * - Slow startup
 * - Hypervisor needed
 * 
 * Docker Containers:
 * - Share host OS kernel
 * - Lightweight
 * - Fast startup
 * - Docker engine needed
 */

// ============================================
// 2. DOCKER ARCHITECTURE
// ============================================

/**
 * DOCKER ARCHITECTURE:
 * 
 * Components:
 * 
 * 1. Docker Daemon
 *    - Background process
 *    - Manages containers
 *    - Handles API requests
 * 
 * 2. Docker Client
 *    - CLI interface
 *    - Communicates with daemon
 * 
 * 3. Docker Images
 *    - Read-only templates
 *    - Used to create containers
 * 
 * 4. Docker Containers
 *    - Running instances of images
 *    - Isolated environments
 * 
 * 5. Docker Registry
 *    - Store and share images
 *    - Docker Hub, private registries
 */

// ============================================
// 3. IMAGES vs CONTAINERS
// ============================================

/**
 * IMAGES:
 * 
 * - Read-only templates
 * - Define what to run
 * - Built from Dockerfile
 * - Stored in registry
 * 
 * Example:
 * docker pull node:18
 * docker images
 */

/**
 * CONTAINERS:
 * 
 * - Running instances of images
 * - Writable layer on top of image
 * - Isolated environment
 * - Can be started/stopped
 * 
 * Example:
 * docker run node:18
 * docker ps
 * docker stop <container-id>
 */

// ============================================
// 4. DOCKERFILE
// ============================================

/**
 * DOCKERFILE:
 * 
 * Instructions to build Docker image.
 */

// Basic Dockerfile
const basicDockerfile = `
FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["node", "server.js"]
`;

// Multi-stage Dockerfile
const multiStageDockerfile = `
# Build stage
FROM node:18 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./
EXPOSE 3000
CMD ["node", "dist/server.js"]
`;

// Dockerfile Best Practices
const bestPracticesDockerfile = `
# Use specific version tags
FROM node:18.17.0-alpine

# Use non-root user
RUN addgroup -g 1001 -S nodejs && \\
    adduser -S nodejs -u 1001

# Set working directory
WORKDIR /app

# Copy package files first (layer caching)
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application code
COPY . .

# Change ownership
RUN chown -R nodejs:nodejs /app
USER nodejs

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s \\
  CMD node healthcheck.js

# Use exec form for CMD
CMD ["node", "server.js"]
`;

// ============================================
// 5. DOCKER LAYERS
// ============================================

/**
 * DOCKER LAYERS:
 * 
 * Images are built in layers.
 * Each instruction creates a layer.
 * Layers are cached for faster builds.
 * 
 * Optimization:
 * - Order instructions by change frequency
 * - Copy package.json before code
 * - Use .dockerignore
 */

// .dockerignore
const dockerignore = `
node_modules
npm-debug.log
.git
.env
dist
coverage
`;

// ============================================
// 6. DOCKER VOLUMES
// ============================================

/**
 * DOCKER VOLUMES:
 * 
 * Persistent data storage.
 * Survive container deletion.
 * 
 * Types:
 * - Named volumes
 * - Bind mounts
 * - tmpfs mounts
 */

// Named Volume
const namedVolume = `
docker volume create mydata
docker run -v mydata:/data node:18
`;

// Bind Mount
const bindMount = `
docker run -v /host/path:/container/path node:18
`;

// ============================================
// 7. DOCKER NETWORKS
// ============================================

/**
 * DOCKER NETWORKS:
 * 
 * Isolated networks for containers.
 * Containers can communicate.
 * 
 * Types:
 * - Bridge (default)
 * - Host
 * - None
 * - Custom networks
 */

// Create Network
const createNetwork = `
docker network create mynetwork
docker run --network mynetwork node:18
`;

// ============================================
// 8. DOCKER COMPOSE
// ============================================

/**
 * DOCKER COMPOSE:
 * 
 * Define and run multi-container applications.
 * YAML file for configuration.
 */

// docker-compose.yml
const dockerCompose = `
version: '3.8'

services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    volumes:
      - ./data:/app/data
    depends_on:
      - db
      - redis
  
  db:
    image: postgres:14
    environment:
      POSTGRES_DB: myapp
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
  
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  postgres_data:
`;

// ============================================
// 9. CONTAINER LIFECYCLE
// ============================================

/**
 * CONTAINER LIFECYCLE:
 * 
 * 1. Create: docker create
 * 2. Start: docker start
 * 3. Run: docker run (create + start)
 * 4. Stop: docker stop
 * 5. Remove: docker rm
 * 
 * States:
 * - Created
 * - Running
 * - Stopped
 * - Removed
 */

// Common Docker Commands
const dockerCommands = `
# Build image
docker build -t myapp:latest .

# Run container
docker run -d -p 3000:3000 myapp:latest

# List containers
docker ps
docker ps -a

# List images
docker images

# Stop container
docker stop <container-id>

# Remove container
docker rm <container-id>

# Remove image
docker rmi <image-id>

# View logs
docker logs <container-id>

# Execute command in container
docker exec -it <container-id> /bin/sh

# Inspect container
docker inspect <container-id>
`;

// ============================================
// SUMMARY
// ============================================

/**
 * DOCKER SUMMARY:
 * 
 * 1. Docker: Containerization platform
 * 2. Architecture: Daemon, Client, Images, Containers, Registry
 * 3. Dockerfile: Instructions to build images
 * 4. Volumes: Persistent data storage
 * 5. Networks: Container communication
 * 6. Compose: Multi-container applications
 */