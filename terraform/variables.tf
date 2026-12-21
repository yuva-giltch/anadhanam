variable "aws_region" {
  description = "AWS region for Anadhanam"
  type        = string
  default     = "us-east-2"
}

variable "project_name" {
  description = "Project name"
  type        = string
  default     = "Anadhanam"
}

variable "environment" {
  description = "Deployment environment"
  type        = string
  default     = "Development"
}
