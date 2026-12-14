variable "project_name" {
  description = "Nombre lógico del proyecto; se usa en las etiquetas obligatorias y en el nombre de la política IAM."
  type        = string

  validation {
    condition     = length(trimspace(var.project_name)) >= 3
    error_message = "project_name debe tener al menos tres caracteres no vacíos."
  }
}

variable "environment" {
  description = "Entorno de despliegue de la tabla, por ejemplo dev, staging o prod."
  type        = string

  validation {
    condition     = contains(["dev", "test", "staging", "prod"], var.environment)
    error_message = "environment debe ser uno de: dev, test, staging o prod."
  }
}

variable "table_name" {
  description = "Nombre físico de la tabla de órdenes. Debe ser único dentro de la cuenta y región de AWS."
  type        = string

  validation {
    condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name solo admite letras, números, guiones, guiones bajos y puntos, con longitud entre 3 y 255."
  }
}

variable "enable_deletion_protection" {
  description = "Protege la tabla contra borrados accidentales. Se recomienda true fuera del entorno de desarrollo."
  type        = bool
  default     = false
}

variable "enable_point_in_time_recovery" {
  description = "Habilita la recuperación a un punto en el tiempo para restaurar la tabla ante escrituras erróneas."
  type        = bool
  default     = true
}

variable "kms_key_arn" {
  description = "ARN opcional de una clave KMS administrada por el cliente. Si es null, DynamoDB usa el cifrado administrado por AWS."
  type        = string
  default     = null

  validation {
    condition     = var.kms_key_arn == null ? true : can(regex("^arn:aws[a-zA-Z-]*:kms:[a-z0-9-]+:[0-9]{12}:key/.+", var.kms_key_arn))
    error_message = "kms_key_arn debe ser null o un ARN válido de una clave KMS."
  }
}

variable "tags" {
  description = "Etiquetas adicionales que se combinan con Project, Environment, ManagedBy y Component."
  type        = map(string)
  default     = {}
}