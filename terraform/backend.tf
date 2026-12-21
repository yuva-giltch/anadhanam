terraform {
  backend "s3" {
    bucket       = "anadhanam-terraform-state-318463846291-us-east-2"
    key          = "anadhanam/terraform.tfstate"
    region       = "us-east-2"
    encrypt      = true
    use_lockfile = true
  }
}
