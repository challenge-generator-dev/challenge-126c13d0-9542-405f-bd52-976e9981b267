# Valores del entorno de desarrollo para la tabla de órdenes.
# Se aplican desde infra/ con:
# terraform plan -var-file=environments/dev/terraform.tfvars

project_name = "orders-app"
environment  = "dev"
aws_region   = "us-east-1"

# Nombre físico de la tabla que el backend recibirá mediante ORDERS_TABLE_NAME.
orders_table_name = "orders-dev"

# En desarrollo se permite destruir el laboratorio sin pasos manuales adicionales.
# En staging y producción este valor debe cambiarse a true.
enable_deletion_protection = false

# Se mantiene la recuperación a un punto en el tiempo incluso en desarrollo
# para practicar restauraciones sin cambiar la configuración del módulo.
enable_point_in_time_recovery = true

# Sin clave administrada por el cliente: DynamoDB mantiene el cifrado en reposo
# con una clave administrada por AWS. Para auditoría avanzada se puede indicar
# el ARN de una clave KMS existente, sin escribir secretos en este archivo.
kms_key_arn = null

# Etiquetas adicionales de ownership y costo. El módulo agrega de forma
# obligatoria Project, Environment, ManagedBy y Component.
tags = {
  Owner              = "equipo-ordenes"
  CostCenter         = "CC-ORDENES-001"
  DataClassification = "internal"
  Purpose            = "laboratorio-crud-dynamodb"
}