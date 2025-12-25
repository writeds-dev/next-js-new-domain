terraform {
  required_version = ">= 1.4.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

provider "aws" {
  region = "us-east-1"
}

# -------------------------------------------------
# ECR Repository
# -------------------------------------------------
resource "aws_ecr_repository" "this" {
  name         = "tabla-catering"
  force_delete = true
}

# -------------------------------------------------
# IAM Role for App Runner (ECR pull access)
# -------------------------------------------------
resource "aws_iam_role" "apprunner" {
  name = "tabla-catering-apprunner-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Principal = {
          Service = "build.apprunner.amazonaws.com"
        }
        Action = "sts:AssumeRole"
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "ecr_access" {
  role       = aws_iam_role.apprunner.name
  policy_arn = "arn:aws:iam::aws:policy/AmazonEC2ContainerRegistryReadOnly"
}

# -------------------------------------------------
# App Runner Autoscaling Configuration
# -------------------------------------------------
resource "aws_apprunner_auto_scaling_configuration_version" "this" {
  auto_scaling_configuration_name = "tabla-catering-autoscaling"

  max_concurrency = 50
  min_size        = 1
  max_size        = 3
}

# -------------------------------------------------
# App Runner Service
# -------------------------------------------------
resource "aws_apprunner_service" "this" {
  service_name = "tabla-catering"

  auto_scaling_configuration_arn = aws_apprunner_auto_scaling_configuration_version.this.arn

  source_configuration {
    auto_deployments_enabled = true

    authentication_configuration {
      access_role_arn = aws_iam_role.apprunner.arn
    }

    image_repository {
      image_repository_type = "ECR"
      image_identifier      = "${aws_ecr_repository.this.repository_url}:latest"

      image_configuration {
        port = "3000"
      }
    }
  }

  instance_configuration {
    cpu    = "0.5 vCPU"
    memory = "1 GB"
  }
}

# -------------------------------------------------
# Outputs
# -------------------------------------------------
output "service_url" {
  value = aws_apprunner_service.this.service_url
}

output "ecr_repository_url" {
  value = aws_ecr_repository.this.repository_url
}
  