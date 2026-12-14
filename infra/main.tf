# Configuración raíz del módulo de infraestructura de órdenes.
#
# Este archivo instancia el módulo reutilizable `modules/orders-table` y le
# entrega las variables del entorno. No se declaran credenciales: el provider
# fijo del proyecto usa la cadena estándar de resolución de AWS (variables de
# entorno, perfil compartido o rol de ejecución).

locals {
  # Prefijo lógico para nombrar recursos asociados al entorno. Se usa solo en
  # etiquetas y documentación; el nombre físico de la tabla lo controla
  # `orders_table_name` para evitar duplicar nombres manualmente.
  name_prefix = "${var.project_name}-${var.environment}"

  # Etiquetas obligatorias del chapter. `var.tags` puede agregar etiquetas del
  # equipo, pero no sobrescribe las de gobierno porque se fusiona primero.
  common_tags = merge(
    {
      Project     = var.project_name
      Environment = var.environment
      ManagedBy   = "Terraform"
      Component   = "orders-table"
      NamePrefix  = local.name_prefix
      AwsRegion   = var.aws_region
    },
    var.tags
  )
}

module "orders_table" {
  source = "./modules/orders-table"

  project_name                 = var.project_name
  environment                  = var.environment
  table_name                   = var.orders_table_name
  enable_deletion_protection   = var.enable_deletion_protection
  enable_point_in_time_recovery = var.enable_point_in_time_recovery
  kms_key_arn                  = var.kms_key_arn
  tags                         = local.common_tags
}