# Anadhanam - Terraform Infrastructure

## Project
Anadhanam - Rescue Food. Reduce Waste. Share Hope.

## Purpose
Infrastructure as Code (IaC) configuration for managing Anadhanam AWS resources.

## AWS Configuration
- Provider: AWS
- Region: us-east-2 (Ohio)
- Environment: Development

## Terraform Files
- versions.tf: Terraform and AWS provider requirements.
- main.tf: AWS provider configuration and default tags.
- variables.tf: Reusable project variables.
- outputs.tf: Terraform output definitions.
- terraform.tfvars: Optional variable overrides.

## Authentication
Uses the existing EC2 instance IAM role.
No permanent AWS access keys are stored in this project.

## Important
Terraform state files must not be committed to GitHub.
Existing AWS resources must be inspected and imported before Terraform manages them.
