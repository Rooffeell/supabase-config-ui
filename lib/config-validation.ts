import { SupabaseConfig } from "./toml-utils"

export interface ValidationError {
  path: string
  message: string
  severity: 'error' | 'warning'
}

export function validateConfig(config: SupabaseConfig): ValidationError[] {
  const errors: ValidationError[] = []

  // Project ID validation
  if (!config.project_id || config.project_id.trim() === '') {
    errors.push({
      path: 'project_id',
      message: 'Project ID is required',
      severity: 'error'
    })
  }

  // Port validation
  if (config.api.port < 1024 || config.api.port > 65535) {
    errors.push({
      path: 'api.port',
      message: 'API port must be between 1024 and 65535',
      severity: 'error'
    })
  }

  if (config.db.port < 1024 || config.db.port > 65535) {
    errors.push({
      path: 'db.port',
      message: 'Database port must be between 1024 and 65535',
      severity: 'error'
    })
  }

  if (config.studio.port < 1024 || config.studio.port > 65535) {
    errors.push({
      path: 'studio.port',
      message: 'Studio port must be between 1024 and 65535',
      severity: 'error'
    })
  }

  // Port conflicts
  const ports = [
    { name: 'API', port: config.api.port },
    { name: 'Database', port: config.db.port },
    { name: 'Studio', port: config.studio.port },
    { name: 'Inbucket', port: config.inbucket.port },
    { name: 'Analytics', port: config.analytics.port }
  ]

  if (config.db.pooler.enabled) {
    ports.push({ name: 'DB Pooler', port: config.db.pooler.port })
  }

  const portMap = new Map<number, string[]>()
  ports.forEach(({ name, port }) => {
    if (!portMap.has(port)) {
      portMap.set(port, [])
    }
    portMap.get(port)!.push(name)
  })

  portMap.forEach((services, port) => {
    if (services.length > 1) {
      errors.push({
        path: 'ports',
        message: `Port ${port} is used by multiple services: ${services.join(', ')}`,
        severity: 'error'
      })
    }
  })

  // URL validation
  try {
    new URL(config.auth.site_url)
  } catch {
    errors.push({
      path: 'auth.site_url',
      message: 'Site URL must be a valid URL',
      severity: 'error'
    })
  }

  config.auth.additional_redirect_urls.forEach((url, index) => {
    try {
      new URL(url)
    } catch {
      errors.push({
        path: `auth.additional_redirect_urls[${index}]`,
        message: `Redirect URL "${url}" is not a valid URL`,
        severity: 'error'
      })
    }
  })

  // Password validation
  if (config.auth.minimum_password_length < 6) {
    errors.push({
      path: 'auth.minimum_password_length',
      message: 'Minimum password length should be at least 6 characters',
      severity: 'warning'
    })
  }

  // Password requirements validation
  const validPasswordRequirements = ['none', 'letters_digits', 'lower_upper_letters_digits', 'lower_upper_letters_digits_symbols']
  if (!validPasswordRequirements.includes(config.auth.password_requirements)) {
    errors.push({
      path: 'auth.password_requirements',
      message: 'Invalid password requirements value',
      severity: 'error'
    })
  }

  // JWT expiry validation
  if (config.auth.jwt_expiry > 604800) { // 1 week
    errors.push({
      path: 'auth.jwt_expiry',
      message: 'JWT expiry cannot exceed 604,800 seconds (1 week)',
      severity: 'error'
    })
  }

  if (config.auth.jwt_expiry < 300) { // 5 minutes
    errors.push({
      path: 'auth.jwt_expiry',
      message: 'JWT expiry should be at least 300 seconds (5 minutes)',
      severity: 'warning'
    })
  }

  // File size validation
  const fileSizeRegex = /^\d+(\.\d+)?(B|KB|MB|GB|TB|KiB|MiB|GiB|TiB)$/i
  if (!fileSizeRegex.test(config.storage.file_size_limit)) {
    errors.push({
      path: 'storage.file_size_limit',
      message: 'File size limit must be in format like "50MB", "1GB", etc.',
      severity: 'error'
    })
  }

  // Environment variable validation
  const envVarFields = [
    { path: 'studio.openai_api_key', value: config.studio.openai_api_key },
    { path: 'experimental.s3_host', value: config.experimental.s3_host },
    { path: 'experimental.s3_region', value: config.experimental.s3_region },
    { path: 'experimental.s3_access_key', value: config.experimental.s3_access_key },
    { path: 'experimental.s3_secret_key', value: config.experimental.s3_secret_key }
  ]

  envVarFields.forEach(({ path, value }) => {
    if (value && !value.startsWith('env(') && !value.endsWith(')')) {
      errors.push({
        path,
        message: 'Consider using environment variables for sensitive values (e.g., env(VAR_NAME))',
        severity: 'warning'
      })
    }
  })

  return errors
}

export function getValidationSummary(errors: ValidationError[]) {
  const errorCount = errors.filter(e => e.severity === 'error').length
  const warningCount = errors.filter(e => e.severity === 'warning').length
  
  return {
    hasErrors: errorCount > 0,
    hasWarnings: warningCount > 0,
    errorCount,
    warningCount,
    isValid: errorCount === 0
  }
}