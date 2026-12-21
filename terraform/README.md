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

## Existing DynamoDB Resources

The following DynamoDB tables already exist in AWS region us-east-2:

| Table | Partition Key | Billing Mode |
|---|---|---|
| AnadhanamUsers | email (String) | PAY_PER_REQUEST |
| AnadhanamDonations | donationId (String) | PAY_PER_REQUEST |

Both tables currently have:
- No Global Secondary Indexes.
- DynamoDB Streams disabled.
- Deletion protection disabled.

## Terraform Import Safety

These tables must be imported into Terraform state before Terraform manages them.

Do not run `terraform apply` before reviewing the imported resource state and execution plan.

Never commit Terraform state files or sensitive variable files to Git.
