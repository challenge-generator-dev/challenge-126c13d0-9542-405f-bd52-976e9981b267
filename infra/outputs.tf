# Salidas de la configuración raíz.
#
# Se reexponen los resultados del módulo para que el pipeline de despliegue,
# las pruebas de infraestructura o el operador puedan configurar el backend
# sin copiar nombres a mano. Los valores de entorno usan los alias
# `orders_*` que el módulo publica con la misma semántica que
# ORDERS_TABLE_NAME y ORDERS_CREATED_AT_INDEX.

output "orders_table_name" {
  description = "Nombre físico de la tabla de órdenes para configurar ORDERS_TABLE_NAME."
  value       = module.orders_table.orders_table_name
}

output "orders_table_arn" {
  description = "ARN de la tabla de órdenes para integraciones IAM y observabilidad."
  value       = module.orders_table.table_arn
}

output "orders_created_at_index" {
  description = "Nombre del GSI para configurar ORDERS_CREATED_AT_INDEX."
  value       = module.orders_table.orders_created_at_index
}

output "orders_access_policy_arn" {
  description = "ARN de la política IAM de mínimo privilegio que debe asociarse al rol del servicio."
  value       = module.orders_table.orders_access_policy_arn
}

output "orders_access_policy_name" {
  description = "Nombre de la política IAM creada para la tabla de órdenes."
  value       = module.orders_table.access_policy_name
}

output "orders_access_policy_json" {
  description = "Documento JSON de la política para auditoría y pruebas de mínimo privilegio."
  value       = module.orders_table.access_policy_json
}

output "orders_service_environment" {
  description = "Mapa de variables de entorno no sensibles que el backend necesita para usar la tabla real de AWS."
  value = {
    ORDERS_TABLE_NAME         = module.orders_table.orders_table_name
    ORDERS_CREATED_AT_INDEX   = module.orders_table.orders_created_at_index
    ORDERS_ACCESS_POLICY_ARN  = module.orders_table.orders_access_policy_arn
    AWS_REGION                = var.aws_region
  }
}