# Multi-Tenant Healthcare POC

A starter DevOps project with a React frontend, Django REST API, Nginx reverse proxy,
Docker Compose, Amazon ECR build workflow, and Terraform infrastructure skeleton.

## Architecture

- React/Vite frontend
- Django REST API backend
- Nginx routes `/api/` to Django and all other paths to React
- PostgreSQL is intended to run on Amazon RDS (not inside Docker Compose)
- GitHub Actions builds and pushes frontend/backend images to separate ECR repositories
- Terraform provisions the AWS foundation

This is a learning POC, not a production-ready healthcare system. Do not use real patient data.

## Repository layout

```text
.
├── .github/workflows/ecr-build-push.yml
├── backend/
├── frontend/
├── nginx/
├── terraform/
├── docker-compose.prod.yml
└── README.md
```

## Run locally (frontend + backend)

1. Install Docker Desktop.
2. From the repository root, run:

   ```bash
   docker compose -f docker-compose.dev.yml up --build
   ```

3. Open `http://localhost` for the frontend and `http://localhost/api/health/` for the API.

The local development Compose file uses a temporary PostgreSQL container. The production
Compose file expects an external RDS PostgreSQL database.

## GitHub / AWS setup

Create these ECR repositories in `ap-south-1`:

- `healthcare-poc-frontend`
- `healthcare-poc-backend`

Configure the GitHub repository secret:

- `AWS_ROLE_TO_ASSUME`: ARN of the IAM role trusted for this repository's GitHub OIDC subject.

The workflow assumes the GitHub repository is `kavinperiyasamy1296-droid/multi-tenant-healthcare`
and the deployment branch is `main`. Update the workflow if your repository or branch differs.

The workflow builds both images and pushes immutable commit-SHA tags. It does not deploy to EC2 yet.
Deployment will be added after the infrastructure and application have been tested.

## Terraform

See `terraform/README.md`. Review all values and run `terraform fmt`, `terraform validate`,
and `terraform plan` before applying. Set your own allowed web CIDR; never use the example
documentation address as a real IP.

## Multi-tenancy note

The API currently demonstrates a tenant identifier using the `X-Tenant-ID` request header.
This is only a teaching example. Real multi-tenant healthcare systems need authentication,
authorization, tenant isolation, audit logging, encryption, backups, and security review.
