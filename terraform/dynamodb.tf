resource "aws_dynamodb_table" "anadhanam_users" {
  name         = "AnadhanamUsers"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "email"

  attribute {
    name = "email"
    type = "S"
  }

  deletion_protection_enabled = false
}

resource "aws_dynamodb_table" "anadhanam_donations" {
  name         = "AnadhanamDonations"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "donationId"

  attribute {
    name = "donationId"
    type = "S"
  }

  deletion_protection_enabled = false
}
