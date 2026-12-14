data "aws_iam_policy_document" "orders_table_access" {
  statement {
    sid    = "OrdersTableCrud"
    effect = "Allow"

    actions = [
      "dynamodb:BatchGetItem",
      "dynamodb:BatchWriteItem",
      "dynamodb:ConditionCheckItem",
      "dynamodb:DeleteItem",
      "dynamodb:GetItem",
      "dynamodb:PutItem",
      "dynamodb:Query",
      "dynamodb:Scan",
      "dynamodb:UpdateItem"
    ]

    resources = [aws_dynamodb_table.orders.arn]
  }

  statement {
    sid    = "OrdersCreatedAtIndexQuery"
    effect = "Allow"

    actions = [
      "dynamodb:Query"
    ]

    resources = [
      "${aws_dynamodb_table.orders.arn}/index/${local.created_at_index_name}"
    ]
  }

  statement {
    sid    = "OrdersTableMetadata"
    effect = "Allow"

    actions = [
      "dynamodb:DescribeContinuousBackups",
      "dynamodb:DescribeTable",
      "dynamodb:DescribeTimeToLive"
    ]

    resources = [aws_dynamodb_table.orders.arn]
  }

  dynamic "statement" {
    for_each = var.kms_key_arn == null ? [] : [var.kms_key_arn]

    content {
      sid    = "OrdersTableKmsAccess"
      effect = "Allow"

      actions = [
        "kms:Decrypt",
        "kms:DescribeKey",
        "kms:Encrypt",
        "kms:GenerateDataKey"
      ]

      resources = [statement.value]
    }
  }
}

resource "aws_iam_policy" "orders_table_access" {
  name        = "${var.project_name}-${var.environment}-orders-table-access"
  path        = "/service/"
  description = "Acceso de mínimo privilegio para operaciones CRUD sobre la tabla de órdenes y su índice por fecha de creación."
  policy      = data.aws_iam_policy_document.orders_table_access.json

  tags = local.resource_tags
}