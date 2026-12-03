output "vpc_id" {
  description = "Created VPC ID."
  value       = aws_vpc.main.id
}

output "app_instance_id" {
  description = "EC2 application host instance ID."
  value       = aws_instance.app.id
}

output "app_public_ip" {
  description = "Public IPv4 address of the application host."
  value       = aws_instance.app.public_ip
}

output "frontend_ecr_repository_url" {
  description = "Frontend ECR repository URL."
  value       = aws_ecr_repository.frontend.repository_url
}

output "backend_ecr_repository_url" {
  description = "Backend ECR repository URL."
  value       = aws_ecr_repository.backend.repository_url
}

output "rds_endpoint" {
  description = "Private PostgreSQL endpoint (hostname:port)."
  value       = aws_db_instance.postgres.endpoint
}

output "rds_master_secret_arn" {
  description = "ARN of the RDS-managed master password secret. This is not the password."
  value       = aws_db_instance.postgres.master_user_secret[0].secret_arn
}
