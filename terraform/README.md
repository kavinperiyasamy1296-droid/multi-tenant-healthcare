# Healthcare POC - Terraform

This Terraform configuration creates a small AWS POC foundation in `ap-south-1`:

- VPC, one public subnet, two private subnets, Internet Gateway and public route
- One public Amazon Linux 2023 EC2 application host
- Private PostgreSQL RDS instance with an RDS-managed master password in Secrets Manager
- Two ECR repositories (frontend and backend)
- EC2 IAM role for Systems Manager, ECR image pulls and reading the RDS secret

## Important design and cost notes

- This is a learning/POC setup, not production-ready or highly available.
- There is no NAT Gateway, load balancer, autoscaling or multi-AZ database.
- RDS is private. Only the EC2 security group can reach PostgreSQL on port 5432.
- The EC2 security group allows HTTP/HTTPS only from `allowed_ingress_cidr`; SSH is not opened.
- The example CIDR is `127.0.0.1/32`, which is intentionally restrictive. Replace it with your own public IPv4 address followed by `/32` before applying, otherwise you will not be able to reach the app over the internet.
- EC2, RDS, EBS, RDS storage, Secrets Manager and ECR may incur charges. Check current pricing and your AWS Free Tier eligibility. Review `terraform plan` carefully.
- `skip_final_snapshot = true` is for a disposable POC only. Destroying the RDS instance this way deletes its data.
- The RDS master password is managed by RDS in Secrets Manager; Terraform does not ask you to type a database password.
- Terraform state is stored locally by default. Do not commit state files or your real `terraform.tfvars` to Git.

## Setup

1. Copy `terraform.tfvars.example` to `terraform.tfvars`.
2. Edit `allowed_ingress_cidr` to your current public IPv4 address in `/32` notation.
3. Configure AWS CLI credentials locally using an appropriately restricted IAM identity.
4. From this directory run:

```powershell
terraform init
terraform fmt
terraform validate
terraform plan
```

5. Inspect the plan and estimated AWS costs. Only if you approve the resources, run:

```powershell
terraform apply
```

Type `yes` only after reviewing the plan.

## Verify identity first

```powershell
aws sts get-caller-identity
```

## Remove the POC

When you no longer need the resources, run:

```powershell
terraform destroy
```

Review the destroy plan before confirming. This deletes the resources managed by this configuration, including the RDS database and its data.
