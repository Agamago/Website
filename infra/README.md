# Infrastructure

Terraform for hosting joeysheridan.com on AWS:

- **S3**: private bucket holding the built site, readable only by CloudFront (Origin Access Control)
- **CloudFront**: CDN and HTTPS, `www` redirected to the apex, `/path` routed to `/path/index.html`
- **ACM**: certificate for the apex and `www`, validated through Route 53
- **Route 53**: A/AAAA alias records in the existing hosted zone
- **IAM**: a role GitHub Actions assumes over OIDC to deploy, limited to this bucket and distribution and to pushes on `main`

Expected cost at personal-site traffic: about $1/month, mostly the hosted zone.

## Current state

The stack is live in account 247874092204. It was first created through the AWS API on 2026-12-01 with the same settings as these files, and `imports.tf` lets Terraform adopt it.

The deploy workflow has the resource IDs built in, so deploys need no GitHub setup. The one optional setting is the repository variable `PUBLIC_CONTACT_EMAIL` (**Settings > Secrets and variables > Actions > Variables**), which shows the Email link on the site.

## Bringing it under Terraform

Needs Terraform 1.6+ and AWS credentials for the account.

```sh
cd infra
terraform init
terraform plan      # should show ~20 imports and few or no changes
terraform apply
```

After that apply succeeds, `imports.tf` can be deleted.

## State

State is local (`infra/terraform.tfstate`, git-ignored). To share it across machines, create an S3 bucket for state and uncomment the `backend "s3"` block in `versions.tf`, then run `terraform init -migrate-state`.
