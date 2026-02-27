/**
 * ============================================
 * INFRASTRUCTURE AS CODE (IaC)
 * ============================================
 * 
 * 1. What is IaC
 * 2. Terraform Basics
 * 3. Terraform State
 * 4. Terraform Modules
 * 5. CloudFormation (AWS)
 * 6. Versioning Infrastructure
 */

// ============================================
// 1. WHAT IS IAC
// ============================================

/**
 * INFRASTRUCTURE AS CODE:
 * 
 * Manage infrastructure using code.
 * Version control infrastructure.
 * Reproducible environments.
 * 
 * Benefits:
 * - Version control
 * - Reproducibility
 * - Consistency
 * - Automation
 * - Documentation
 */

// ============================================
// 2. TERRAFORM BASICS
// ============================================

/**
 * TERRAFORM:
 * 
 * Infrastructure provisioning tool.
 * Declarative configuration.
 * Multi-cloud support.
 */

// Basic Terraform Configuration
const terraformBasic = `
# main.tf
provider "aws" {
  region = "us-east-1"
}

resource "aws_instance" "web" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"
  
  tags = {
    Name = "WebServer"
  }
}
`;

// Terraform Commands
const terraformCommands = `
# Initialize
terraform init

# Plan (preview changes)
terraform plan

# Apply (create resources)
terraform apply

# Destroy (remove resources)
terraform destroy

# Show state
terraform show

# Format code
terraform fmt

# Validate
terraform validate
`;

// ============================================
// 3. TERRAFORM STATE
// ============================================

/**
 * TERRAFORM STATE:
 * 
 * Tracks infrastructure state.
 * Maps resources to real-world.
 * 
 * State Backends:
 * - Local (default)
 * - S3 (remote)
 * - Terraform Cloud
 * 
 * State Locking:
 * - Prevent concurrent modifications
 * - DynamoDB for S3 backend
 */

// Remote State Configuration
const remoteState = `
terraform {
  backend "s3" {
    bucket = "my-terraform-state"
    key    = "terraform.tfstate"
    region = "us-east-1"
    
    dynamodb_table = "terraform-locks"
    encrypt        = true
  }
}
`;

// ============================================
// 4. TERRAFORM MODULES
// ============================================

/**
 * TERRAFORM MODULES:
 * 
 * Reusable infrastructure components.
 * Encapsulate resources.
 * Promote reusability.
 */

// Module Definition
const terraformModule = `
# modules/web-server/main.tf
variable "instance_type" {
  type = string
}

variable "ami" {
  type = string
}

resource "aws_instance" "web" {
  ami           = var.ami
  instance_type = var.instance_type
  
  tags = {
    Name = "WebServer"
  }
}

output "instance_id" {
  value = aws_instance.web.id
}
`;

// Using Module
const usingModule = `
# main.tf
module "web_server" {
  source = "./modules/web-server"
  
  instance_type = "t2.micro"
  ami           = "ami-0c55b159cbfafe1f0"
}
`;

// ============================================
// 5. CLOUDFORMATION (AWS)
// ============================================

/**
 * CLOUDFORMATION:
 * 
 * AWS-native IaC tool.
 * JSON or YAML templates.
 * Stack management.
 */

// CloudFormation Template
const cloudFormationTemplate = `
AWSTemplateFormatVersion: '2010-09-09'
Description: 'Simple EC2 instance'

Resources:
  WebServer:
    Type: AWS::EC2::Instance
    Properties:
      ImageId: ami-0c55b159cbfafe1f0
      InstanceType: t2.micro
      Tags:
        - Key: Name
          Value: WebServer

Outputs:
  InstanceId:
    Description: Instance ID
    Value: !Ref WebServer
`;

// CloudFormation Commands
const cloudFormationCommands = `
# Create stack
aws cloudformation create-stack \\
  --stack-name my-stack \\
  --template-body file://template.yaml

# Update stack
aws cloudformation update-stack \\
  --stack-name my-stack \\
  --template-body file://template.yaml

# Delete stack
aws cloudformation delete-stack \\
  --stack-name my-stack

# Describe stack
aws cloudformation describe-stacks \\
  --stack-name my-stack
`;

// ============================================
// 6. VERSIONING INFRASTRUCTURE
// ============================================

/**
 * VERSIONING:
 * 
 * Use Git for infrastructure code.
 * Tag releases.
 * Review changes.
 * Rollback capability.
 * 
 * Best Practices:
 * - Version control all IaC
 * - Use branches for environments
 * - Tag releases
 * - Review before apply
 * - Document changes
 */

// ============================================
// SUMMARY
// ============================================

/**
 * IAC SUMMARY:
 * 
 * 1. IaC: Manage infrastructure with code
 * 2. Terraform: Multi-cloud IaC tool
 * 3. State: Track infrastructure state
 * 4. Modules: Reusable components
 * 5. CloudFormation: AWS-native IaC
 * 6. Versioning: Use Git for infrastructure code
 */