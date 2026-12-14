output "table_name" {
  description = "Nombre físico de la tabla de órdenes creada por el módulo."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN de la tabla de órdenes, útil para integraciones IAM y observabilidad."
  value       = aws_dynamodb_table.orders.arn
}

output "created_at_index_name" {
  description = "Nombre del índice secundario que ordena las órdenes por entityType y createdAt."
  value       = local.created_at_index_name
}

output "access_policy_arn" {
  description = "ARN de la política IAM asociable al rol de ejecución del backend."
  value       = aws_iam_policy.orders_table_access.arn
}

output "access_policy_name" {
  description = "Nombre de la política IAM de acceso a la tabla de órdenes."
  value       = aws_iam_policy.orders_table_access.name
}

output "access_policy_json" {
  description = "Documento JSON de la política, expuesto para auditoría y pruebas de mínimo privilegio."
  value       = data.aws_iam_policy_document.orders_table_access.json
}

output "orders_table_name" {
  description = "Alias orientado a la variable de entorno ORDERS_TABLE_NAME del servicio de órdenes."
  value       = aws_dynamodb_table.orders.name
}

output "orders_created_at_index" {
  description = "Alias orientado a la variable de entorno ORDERS_CREATED_AT_INDEX del servicio de órdenes."
  value       = local.created_at_index_name
}

output "orders_access_policy_arn" {
  description = "Alias de la política IAM que debe asociarse al rol del servicio, nunca mediante access keys."
  value       = aws_iam_policy.orders_table_access.arn
}