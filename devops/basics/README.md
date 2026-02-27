# DevOps - Basics

This folder contains fundamental DevOps concepts and practices.

## 📚 Files Overview

### 01-devops-fundamentals.js
**DevOps Fundamentals**
- What is DevOps
- Why DevOps is needed
- DevOps vs Traditional SDLC
- DevOps lifecycle (8 phases)
- CALMS model
- DevOps principles

**Key Concepts:**
- DevOps = Development + Operations
- Continuous Integration/Delivery/Deployment
- CALMS: Culture, Automation, Lean, Measurement, Sharing

### 02-cicd-pipelines.js
**CI/CD Pipelines**
- What is CI/CD
- CI vs CD (Delivery) vs CD (Deployment)
- Pipeline stages (Source → Build → Test → Deploy)
- Pipeline triggers
- Rollback strategies
- Examples (GitHub Actions, Jenkins)

**Key Concepts:**
- CI: Continuous Integration
- CD: Continuous Delivery (manual) or Deployment (automatic)
- Stages: Source, Build, Test, Deploy
- Rollback: Blue-Green, Canary, Rolling, Feature Flags

### 03-docker-containers.js
**Docker Containers**
- What is Docker
- Docker architecture
- Images vs containers
- Dockerfile
- Docker layers
- Docker volumes
- Docker networks
- Docker Compose
- Container lifecycle

**Key Concepts:**
- Docker: Containerization platform
- Images: Read-only templates
- Containers: Running instances
- Dockerfile: Build instructions
- Compose: Multi-container applications

### 04-kubernetes.js
**Kubernetes (K8s)**
- What is Kubernetes
- K8s architecture
- Pods, Nodes, Deployments
- Services, ConfigMaps, Secrets
- Ingress
- Helm
- Auto-scaling
- Rolling updates

**Key Concepts:**
- K8s: Container orchestration
- Pods: Smallest deployable unit
- Deployments: Manage replica sets
- Services: Expose pods to network
- Helm: Package manager

### 05-cloud-computing.js
**Cloud Computing**
- Cloud basics
- IaaS / PaaS / SaaS
- Regions & Availability Zones
- AWS services (EC2, S3, IAM, VPC, RDS, ELB, CloudWatch)
- GCP services
- Azure services

**Key Concepts:**
- Cloud: On-demand computing resources
- Models: IaaS, PaaS, SaaS
- Regions: Geographic locations
- Availability Zones: Data centers within region

### 06-infrastructure-as-code.js
**Infrastructure as Code (IaC)**
- What is IaC
- Terraform basics
- Terraform state
- Terraform modules
- CloudFormation (AWS)
- Versioning infrastructure

**Key Concepts:**
- IaC: Manage infrastructure with code
- Terraform: Multi-cloud IaC tool
- State: Track infrastructure state
- Modules: Reusable components

### 07-networking-basics.js
**Networking Basics**
- TCP/IP
- DNS
- HTTP/HTTPS
- Load balancers
- Reverse proxies
- Firewalls
- Ports
- SSL/TLS

**Key Concepts:**
- TCP/IP: Transport and network protocols
- DNS: Domain name resolution
- Load Balancers: Traffic distribution
- SSL/TLS: Secure communication

## 🎯 Learning Path

1. Start with **01-devops-fundamentals.js** to understand DevOps
2. Learn **02-cicd-pipelines.js** for CI/CD
3. Study **03-docker-containers.js** for containerization
4. Master **04-kubernetes.js** for orchestration
5. Understand **05-cloud-computing.js** for cloud
6. Practice **06-infrastructure-as-code.js** for IaC
7. Review **07-networking-basics.js** for networking

## 🔑 Key Takeaways

- **DevOps** = Development + Operations collaboration
- **CI/CD** = Continuous Integration and Delivery/Deployment
- **Docker** = Containerization platform
- **Kubernetes** = Container orchestration
- **Cloud** = On-demand computing resources
- **IaC** = Infrastructure as Code

## 📖 Related Topics

- Monitoring (see `/advance/01-monitoring-and-logging.js`)
- Security (see `/advance/02-security-devsecops.js`)
- Deployment Strategies (see `/advance/03-deployment-strategies.js`)

## 🚀 Next Steps

After mastering the basics, proceed to the **advance** folder for:
- Monitoring and logging
- Security (DevSecOps)
- Deployment strategies
- Scaling and high availability
- Best practices
- Interview scenarios