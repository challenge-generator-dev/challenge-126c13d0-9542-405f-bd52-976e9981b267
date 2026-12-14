locals {
  created_at_index_name = "entityType-createdAt-index"

  resource_tags = merge(
    var.tags,
    {
      Project     = var.project_name
      Environment = var.environment
      ManagedBy   = "terraform"
      Component   = "orders-table"
    }
  )
}

resource "aws_dynamodb_table" "orders" {
  name                        = var.table_name
  billing_mode                = "PAY_PER_REQUEST"
  hash_key                    = "orderId"
  table_class                 = "STANDARD"
  deletion_protection_enabled = var.enable_deletion_protection

  attribute {
    name = "orderId"
    type = "S"
  }

  attribute {
    name = "entityType"
    type = "S"
  }

  attribute {
    name = "createdAt"
    type = "S"
  }

  global_secondary_index {
    name            = local.created_at_index_name
    hash_key        = "entityType"
    range_key       = "createdAt"
    projection_type = "ALL"
  }

  point_in_time_recovery {
    enabled = var.enable_point_in_time_recovery
  }

  server_side_encryption {
    enabled     = true
    kms_key_arn = var.kms_key_arn
  }

  tags = local.resource_tags
}