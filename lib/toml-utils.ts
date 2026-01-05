// TOML utility functions for parsing and generating TOML content
// This is a simplified implementation - in production you'd want to use a proper TOML library

export interface SupabaseConfig {
  project_id: string
  api: {
    enabled: boolean
    port: number
    schemas: string[]
    extra_search_path: string[]
    max_rows: number
    tls: {
      enabled: boolean
      cert_path?: string
      key_path?: string
    }
  }
  db: {
    port: number
    shadow_port: number
    major_version: number
    vault?: {
      secret_key: string
    }
    pooler: {
      enabled: boolean
      port: number
      pool_mode: string
      default_pool_size: number
      max_client_conn: number
    }
    migrations: {
      enabled: boolean
      schema_paths: string[]
    }
    seed: {
      enabled: boolean
      sql_paths: string[]
    }
    network_restrictions: {
      enabled: boolean
      allowed_cidrs: string[]
      allowed_cidrs_v6: string[]
    }
  }
  realtime: {
    enabled: boolean
    ip_version?: string
    max_header_length?: number
  }
  studio: {
    enabled: boolean
    port: number
    api_url: string
    openai_api_key: string
  }
  inbucket: {
    enabled: boolean
    port: number
    smtp_port?: number
    pop3_port?: number
    admin_email?: string
    sender_name?: string
  }
  storage: {
    enabled: boolean
    file_size_limit: string
    buckets?: {
      [key: string]: {
        public: boolean
        file_size_limit: string
        allowed_mime_types: string[]
        objects_path: string
      }
    }
    s3_protocol: {
      enabled: boolean
    }
    image_transformation?: {
      enabled: boolean
    }
    analytics: {
      enabled: boolean
      max_namespaces: number
      max_tables: number
      max_catalogs: number
      buckets?: {
        [key: string]: any
      }
    }
    vector: {
      enabled: boolean
      max_buckets: number
      max_indexes: number
      buckets?: {
        [key: string]: any
      }
    }
  }
  auth: {
    enabled: boolean
    site_url: string
    additional_redirect_urls: string[]
    jwt_expiry: number
    jwt_issuer?: string
    signing_keys_path?: string
    enable_refresh_token_rotation: boolean
    refresh_token_reuse_interval: number
    enable_signup: boolean
    enable_anonymous_sign_ins: boolean
    enable_manual_linking: boolean
    minimum_password_length: number
    password_requirements: string
    rate_limit: {
      email_sent: number
      sms_sent: number
      anonymous_users: number
      token_refresh: number
      sign_in_sign_ups: number
      token_verifications: number
      web3: number
    }
    captcha?: {
      enabled: boolean
      provider: string
      secret: string
    }
    email: {
      enable_signup: boolean
      double_confirm_changes: boolean
      enable_confirmations: boolean
      secure_password_change: boolean
      max_frequency: string
      otp_length: number
      otp_expiry: number
      smtp?: {
        enabled: boolean
        host: string
        port: number
        user: string
        pass: string
        admin_email: string
        sender_name: string
      }
      template?: {
        invite?: {
          subject: string
          content_path: string
        }
      }
      notification?: {
        password_changed?: {
          enabled: boolean
          subject: string
          content_path: string
        }
      }
    }
    sms: {
      enable_signup: boolean
      enable_confirmations: boolean
      template: string
      max_frequency: string
      test_otp?: {
        [phone: string]: string
      }
    }
    sessions?: {
      timebox?: string
      inactivity_timeout?: string
    }
    hook?: {
      before_user_created?: {
        enabled: boolean
        uri: string
      }
      custom_access_token?: {
        enabled: boolean
        uri: string
      }
    }
    mfa: {
      max_enrolled_factors: number
      totp: {
        enroll_enabled: boolean
        verify_enabled: boolean
      }
      phone: {
        enroll_enabled: boolean
        verify_enabled: boolean
        otp_length: number
        template: string
        max_frequency: string
      }
      web_authn?: {
        enroll_enabled: boolean
        verify_enabled: boolean
      }
    }
    external: {
      apple: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      azure?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      bitbucket?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      discord?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      facebook?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      github?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      gitlab?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      google?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      keycloak?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      linkedin_oidc?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      notion?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      slack?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      spotify?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      twitch?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      twitter?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      workos?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
      zoom?: {
        enabled: boolean
        client_id: string
        secret: string
        redirect_uri: string
        url: string
        skip_nonce_check: boolean
        email_optional: boolean
      }
    }
    web3: {
      solana: {
        enabled: boolean
      }
    }
    third_party: {
      firebase: {
        enabled: boolean
        project_id?: string
      }
      auth0: {
        enabled: boolean
        tenant?: string
        tenant_region?: string
      }
      aws_cognito: {
        enabled: boolean
        user_pool_id?: string
        user_pool_region?: string
      }
      clerk: {
        enabled: boolean
        domain?: string
      }
    }
    oauth_server: {
      enabled: boolean
      authorization_url_path: string
      allow_dynamic_registration: boolean
    }
    sms_twilio: {
      enabled: boolean
      account_sid: string
      message_service_sid: string
      auth_token: string
    }
    sms_messagebird?: {
      enabled: boolean
      access_key: string
      originator: string
    }
    sms_textlocal?: {
      enabled: boolean
      api_key: string
      sender: string
    }
    sms_vonage?: {
      enabled: boolean
      api_key: string
      api_secret: string
      from: string
    }
    sms_twilio_verify?: {
      enabled: boolean
      account_sid: string
      auth_token: string
      service_sid: string
    }
  }
  edge_runtime: {
    enabled: boolean
    policy: string
    inspector_port: number
    deno_version: number
    secrets?: {
      [key: string]: string
    }
  }
  analytics: {
    enabled: boolean
    port: number
    backend: string
  }
  experimental: {
    orioledb_version: string
    s3_host: string
    s3_region: string
    s3_access_key: string
    s3_secret_key: string
  }
}

export function generateTOML(config: SupabaseConfig): string {
  const lines: string[] = []
  
  // Add header comment
  lines.push('# For detailed configuration reference documentation, visit:')
  lines.push('# https://supabase.com/docs/guides/local-development/cli/config')
  lines.push('# A string used to distinguish different Supabase projects on the same host. Defaults to the')
  lines.push('# working directory name when running `supabase init`.')
  lines.push(`project_id = "${config.project_id}"`)
  lines.push('')

  // API section
  lines.push('[api]')
  lines.push(`enabled = ${config.api.enabled}`)
  lines.push(`# Port to use for the API URL.`)
  lines.push(`port = ${config.api.port}`)
  lines.push(`# Schemas to expose in your API. Tables, views and stored procedures in this schema will get API`)
  lines.push(`# endpoints. \`public\` and \`graphql_public\` schemas are included by default.`)
  lines.push(`schemas = ${JSON.stringify(config.api.schemas)}`)
  lines.push(`# Extra schemas to add to the search_path of every request.`)
  lines.push(`extra_search_path = ${JSON.stringify(config.api.extra_search_path)}`)
  lines.push(`# The maximum number of rows returns from a view, table, or stored procedure. Limits payload size`)
  lines.push(`# for accidental or malicious requests.`)
  lines.push(`max_rows = ${config.api.max_rows}`)
  lines.push('')

  // API TLS section
  lines.push('[api.tls]')
  lines.push(`# Enable HTTPS endpoints locally using a self-signed certificate.`)
  lines.push(`enabled = ${config.api.tls.enabled}`)
  if (config.api.tls.cert_path) {
    lines.push(`# Paths to self-signed certificate pair.`)
    lines.push(`cert_path = "${config.api.tls.cert_path}"`)
  } else {
    lines.push(`# cert_path = "../certs/my-cert.pem"`)
  }
  if (config.api.tls.key_path) {
    lines.push(`key_path = "${config.api.tls.key_path}"`)
  } else {
    lines.push(`# key_path = "../certs/my-key.pem"`)
  }
  lines.push('')

  // Database section
  lines.push('[db]')
  lines.push(`# Port to use for the local database URL.`)
  lines.push(`port = ${config.db.port}`)
  lines.push(`# Port used by db diff command to initialize the shadow database.`)
  lines.push(`shadow_port = ${config.db.shadow_port}`)
  lines.push(`# The database major version to use. This has to be the same as your remote database's. Run \`SHOW`)
  lines.push(`# server_version;\` on the remote database to check.`)
  lines.push(`major_version = ${config.db.major_version}`)
  lines.push('')

  // Database pooler section
  lines.push('[db.pooler]')
  lines.push(`enabled = ${config.db.pooler.enabled}`)
  lines.push(`# Port to use for the local connection pooler.`)
  lines.push(`port = ${config.db.pooler.port}`)
  lines.push(`# Specifies when a server connection can be reused by other clients.`)
  lines.push(`# Configure one of the supported pooler modes: \`transaction\`, \`session\`.`)
  lines.push(`pool_mode = "${config.db.pooler.pool_mode}"`)
  lines.push(`# How many server connections to allow per user/database pair.`)
  lines.push(`default_pool_size = ${config.db.pooler.default_pool_size}`)
  lines.push(`# Maximum number of client connections allowed.`)
  lines.push(`max_client_conn = ${config.db.pooler.max_client_conn}`)
  lines.push('')

  // Database migrations section
  lines.push('[db.migrations]')
  lines.push(`# If disabled, migrations will be skipped during a db push or reset.`)
  lines.push(`enabled = ${config.db.migrations.enabled}`)
  lines.push(`# Specifies an ordered list of schema files that describe your database.`)
  lines.push(`# Supports glob patterns relative to supabase directory: "./schemas/*.sql"`)
  lines.push(`schema_paths = ${JSON.stringify(config.db.migrations.schema_paths)}`)
  lines.push('')

  // Database seed section
  lines.push('[db.seed]')
  lines.push(`# If enabled, seeds the database after migrations during a db reset.`)
  lines.push(`enabled = ${config.db.seed.enabled}`)
  lines.push(`# Specifies an ordered list of seed files to load during db reset.`)
  lines.push(`# Supports glob patterns relative to supabase directory: "./seeds/*.sql"`)
  lines.push(`sql_paths = ${JSON.stringify(config.db.seed.sql_paths)}`)
  lines.push('')

  // Database network restrictions section
  lines.push('[db.network_restrictions]')
  lines.push(`# Enable management of network restrictions.`)
  lines.push(`enabled = ${config.db.network_restrictions.enabled}`)
  lines.push(`# List of IPv4 CIDR blocks allowed to connect to the database.`)
  lines.push(`# Defaults to allow all IPv4 connections. Set empty array to block all IPs.`)
  lines.push(`allowed_cidrs = ${JSON.stringify(config.db.network_restrictions.allowed_cidrs)}`)
  lines.push(`# List of IPv6 CIDR blocks allowed to connect to the database.`)
  lines.push(`# Defaults to allow all IPv6 connections. Set empty array to block all IPs.`)
  lines.push(`allowed_cidrs_v6 = ${JSON.stringify(config.db.network_restrictions.allowed_cidrs_v6)}`)
  lines.push('')

  // Realtime section
  lines.push('[realtime]')
  lines.push(`enabled = ${config.realtime.enabled}`)
  lines.push(`# Bind realtime via either IPv4 or IPv6. (default: IPv4)`)
  lines.push(`# ip_version = "IPv6"`)
  lines.push(`# The maximum length in bytes of HTTP request headers. (default: 4096)`)
  lines.push(`# max_header_length = 4096`)
  lines.push('')

  // Studio section
  lines.push('[studio]')
  lines.push(`enabled = ${config.studio.enabled}`)
  lines.push(`# Port to use for Supabase Studio.`)
  lines.push(`port = ${config.studio.port}`)
  lines.push(`# External URL of the API server that frontend connects to.`)
  lines.push(`api_url = "${config.studio.api_url}"`)
  lines.push(`# OpenAI API Key to use for Supabase AI in the Supabase Studio.`)
  lines.push(`openai_api_key = "${config.studio.openai_api_key}"`)
  lines.push('')

  // Inbucket section
  lines.push('# Email testing server. Emails sent with the local dev setup are not actually sent - rather, they')
  lines.push('# are monitored, and you can view the emails that would have been sent from the web interface.')
  lines.push('[inbucket]')
  lines.push(`enabled = ${config.inbucket.enabled}`)
  lines.push(`# Port to use for the email testing server web interface.`)
  lines.push(`port = ${config.inbucket.port}`)
  lines.push(`# Uncomment to expose additional ports for testing user applications that send emails.`)
  lines.push(`# smtp_port = 54325`)
  lines.push(`# pop3_port = 54326`)
  lines.push(`# admin_email = "admin@email.com"`)
  lines.push(`# sender_name = "Admin"`)
  lines.push('')

  // Storage section
  lines.push('[storage]')
  lines.push(`enabled = ${config.storage.enabled}`)
  lines.push(`# The maximum file size allowed (e.g. "5MB", "500KB").`)
  lines.push(`file_size_limit = "${config.storage.file_size_limit}"`)
  lines.push('')

  // Storage S3 protocol section
  lines.push('# Allow connections via S3 compatible clients')
  lines.push('[storage.s3_protocol]')
  lines.push(`enabled = ${config.storage.s3_protocol.enabled}`)
  lines.push('')

  // Storage analytics section
  lines.push('# Store analytical data in S3 for running ETL jobs over Iceberg Catalog')
  lines.push('# This feature is only available on the hosted platform.')
  lines.push('[storage.analytics]')
  lines.push(`enabled = ${config.storage.analytics.enabled}`)
  lines.push(`max_namespaces = ${config.storage.analytics.max_namespaces}`)
  lines.push(`max_tables = ${config.storage.analytics.max_tables}`)
  lines.push(`max_catalogs = ${config.storage.analytics.max_catalogs}`)
  lines.push('')

  // Storage vector section
  lines.push('# Store vector embeddings in S3 for large and durable datasets')
  lines.push('# This feature is only available on the hosted platform.')
  lines.push('[storage.vector]')
  lines.push(`enabled = ${config.storage.vector.enabled}`)
  lines.push(`max_buckets = ${config.storage.vector.max_buckets}`)
  lines.push(`max_indexes = ${config.storage.vector.max_indexes}`)
  lines.push('')

  // Auth section
  lines.push('[auth]')
  lines.push(`enabled = ${config.auth.enabled}`)
  lines.push(`# The base URL of your website. Used as an allow-list for redirects and for constructing URLs used`)
  lines.push(`# in emails.`)
  lines.push(`site_url = "${config.auth.site_url}"`)
  lines.push(`# A list of *exact* URLs that auth providers are permitted to redirect to post authentication.`)
  lines.push(`additional_redirect_urls = ${JSON.stringify(config.auth.additional_redirect_urls)}`)
  lines.push(`# How long tokens are valid for, in seconds. Defaults to 3600 (1 hour), maximum 604,800 (1 week).`)
  lines.push(`jwt_expiry = ${config.auth.jwt_expiry}`)
  lines.push(`# If disabled, the refresh token will never expire.`)
  lines.push(`enable_refresh_token_rotation = ${config.auth.enable_refresh_token_rotation}`)
  lines.push(`# Allows refresh tokens to be reused after expiry, up to the specified interval in seconds.`)
  lines.push(`# Requires enable_refresh_token_rotation = true.`)
  lines.push(`refresh_token_reuse_interval = ${config.auth.refresh_token_reuse_interval}`)
  lines.push(`# Allow/disallow new user signups to your project.`)
  lines.push(`enable_signup = ${config.auth.enable_signup}`)
  lines.push(`# Allow/disallow anonymous sign-ins to your project.`)
  lines.push(`enable_anonymous_sign_ins = ${config.auth.enable_anonymous_sign_ins}`)
  lines.push(`# Allow/disallow testing manual linking of accounts`)
  lines.push(`enable_manual_linking = ${config.auth.enable_manual_linking}`)
  lines.push(`# Passwords shorter than this value will be rejected as weak. Minimum 6, recommended 8 or more.`)
  lines.push(`minimum_password_length = ${config.auth.minimum_password_length}`)
  lines.push(`# Passwords that do not meet the following requirements will be rejected as weak. Supported values`)
  lines.push(`# are: \`letters_digits\`, \`lower_upper_letters_digits\`, \`lower_upper_letters_digits_symbols\``)
  lines.push(`password_requirements = "${config.auth.password_requirements === 'none' ? '' : config.auth.password_requirements}"`)
  lines.push('')

  // Auth rate limit section
  lines.push('[auth.rate_limit]')
  lines.push(`# Number of emails that can be sent per hour. Requires auth.email.smtp to be enabled.`)
  lines.push(`email_sent = ${config.auth.rate_limit.email_sent}`)
  lines.push(`# Number of SMS messages that can be sent per hour. Requires auth.sms to be enabled.`)
  lines.push(`sms_sent = ${config.auth.rate_limit.sms_sent}`)
  lines.push(`# Number of anonymous sign-ins that can be made per hour per IP address. Requires enable_anonymous_sign_ins = true.`)
  lines.push(`anonymous_users = ${config.auth.rate_limit.anonymous_users}`)
  lines.push(`# Number of sessions that can be refreshed in a 5 minute interval per IP address.`)
  lines.push(`token_refresh = ${config.auth.rate_limit.token_refresh}`)
  lines.push(`# Number of sign up and sign-in requests that can be made in a 5 minute interval per IP address (excludes anonymous users).`)
  lines.push(`sign_in_sign_ups = ${config.auth.rate_limit.sign_in_sign_ups}`)
  lines.push(`# Number of OTP / Magic link verifications that can be made in a 5 minute interval per IP address.`)
  lines.push(`token_verifications = ${config.auth.rate_limit.token_verifications}`)
  lines.push(`# Number of Web3 logins that can be made in a 5 minute interval per IP address.`)
  lines.push(`web3 = ${config.auth.rate_limit.web3}`)
  lines.push('')

  // Database vault section (optional)
  if (config.db.vault?.secret_key) {
    lines.push('[db.vault]')
    lines.push(`secret_key = "${config.db.vault.secret_key}"`)
    lines.push('')
  }

  // Auth email section
  lines.push('[auth.email]')
  lines.push(`# Allow/disallow new user signups via email to your project.`)
  lines.push(`enable_signup = ${config.auth.email.enable_signup}`)
  lines.push(`# If enabled, a user will be required to confirm any email change on both the old, and new email`)
  lines.push(`# addresses. If disabled, only the new email is required to confirm.`)
  lines.push(`double_confirm_changes = ${config.auth.email.double_confirm_changes}`)
  lines.push(`# If enabled, users need to confirm their email address before signing in.`)
  lines.push(`enable_confirmations = ${config.auth.email.enable_confirmations}`)
  lines.push(`# If enabled, users will need to reauthenticate or have logged in recently to change their password.`)
  lines.push(`secure_password_change = ${config.auth.email.secure_password_change}`)
  lines.push(`# Controls the minimum amount of time that must pass before sending another signup confirmation or password reset email.`)
  lines.push(`max_frequency = "${config.auth.email.max_frequency}"`)
  lines.push(`# Number of characters used in the email OTP.`)
  lines.push(`otp_length = ${config.auth.email.otp_length}`)
  lines.push(`# Number of seconds before the email OTP expires (defaults to 1 hour).`)
  lines.push(`otp_expiry = ${config.auth.email.otp_expiry}`)
  lines.push('')

  // Auth SMS section
  lines.push('[auth.sms]')
  lines.push(`# Allow/disallow new user signups via SMS to your project.`)
  lines.push(`enable_signup = ${config.auth.sms.enable_signup}`)
  lines.push(`# If enabled, users need to confirm their phone number before signing in.`)
  lines.push(`enable_confirmations = ${config.auth.sms.enable_confirmations}`)
  lines.push(`# Template for sending OTP to users`)
  lines.push(`template = "${config.auth.sms.template}"`)
  lines.push(`# Controls the minimum amount of time that must pass before sending another sms otp.`)
  lines.push(`max_frequency = "${config.auth.sms.max_frequency}"`)
  lines.push('')

  // Auth MFA section
  lines.push('[auth.mfa]')
  lines.push(`# Control how many MFA factors can be enrolled at once per user.`)
  lines.push(`max_enrolled_factors = ${config.auth.mfa.max_enrolled_factors}`)
  lines.push('')

  lines.push('[auth.mfa.totp]')
  lines.push(`enroll_enabled = ${config.auth.mfa.totp.enroll_enabled}`)
  lines.push(`verify_enabled = ${config.auth.mfa.totp.verify_enabled}`)
  lines.push('')

  lines.push('[auth.mfa.phone]')
  lines.push(`enroll_enabled = ${config.auth.mfa.phone.enroll_enabled}`)
  lines.push(`verify_enabled = ${config.auth.mfa.phone.verify_enabled}`)
  lines.push(`otp_length = ${config.auth.mfa.phone.otp_length}`)
  lines.push(`template = "${config.auth.mfa.phone.template}"`)
  lines.push(`max_frequency = "${config.auth.mfa.phone.max_frequency}"`)
  lines.push('')

  // Edge runtime section
  lines.push('[edge_runtime]')
  lines.push(`enabled = ${config.edge_runtime.enabled}`)
  lines.push(`# Supported request policies: \`oneshot\`, \`per_worker\`.`)
  lines.push(`# \`per_worker\` (default) — enables hot reload during local development.`)
  lines.push(`# \`oneshot\` — fallback mode if hot reload causes issues (e.g. in large repos or with symlinks).`)
  lines.push(`policy = "${config.edge_runtime.policy}"`)
  lines.push(`# Port to attach the Chrome inspector for debugging edge functions.`)
  lines.push(`inspector_port = ${config.edge_runtime.inspector_port}`)
  lines.push(`# The Deno major version to use.`)
  lines.push(`deno_version = ${config.edge_runtime.deno_version}`)
  lines.push('')

  // Analytics section
  lines.push('[analytics]')
  lines.push(`enabled = ${config.analytics.enabled}`)
  lines.push(`port = ${config.analytics.port}`)
  lines.push(`# Configure one of the supported backends: \`postgres\`, \`bigquery\`.`)
  lines.push(`backend = "${config.analytics.backend}"`)
  lines.push('')

  // Experimental section
  lines.push('# Experimental features may be deprecated any time')
  lines.push('[experimental]')
  lines.push(`# Configures Postgres storage engine to use OrioleDB (S3)`)
  lines.push(`orioledb_version = "${config.experimental.orioledb_version}"`)
  lines.push(`# Configures S3 bucket URL, eg. <bucket_name>.s3-<region>.amazonaws.com`)
  lines.push(`s3_host = "${config.experimental.s3_host}"`)
  lines.push(`# Configures S3 bucket region, eg. us-east-1`)
  lines.push(`s3_region = "${config.experimental.s3_region}"`)
  lines.push(`# Configures AWS_ACCESS_KEY_ID for S3 bucket`)
  lines.push(`s3_access_key = "${config.experimental.s3_access_key}"`)
  lines.push(`# Configures AWS_SECRET_ACCESS_KEY for S3 bucket`)
  lines.push(`s3_secret_key = "${config.experimental.s3_secret_key}"`)

  return lines.join('\n')
}

export async function loadConfigFromFile(): Promise<SupabaseConfig | null> {
  try {
    // In a real implementation, you'd read the actual TOML file
    // For now, we'll return null to use the default config
    return null
  } catch (error) {
    console.error('Error loading config file:', error)
    return null
  }
}

export async function saveConfigToFile(config: SupabaseConfig): Promise<boolean> {
  try {
    const tomlContent = generateTOML(config)
    
    // In a real implementation, you'd save to the actual file system
    // For now, we'll just trigger a download
    const blob = new Blob([tomlContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'config.toml'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    return true
  } catch (error) {
    console.error('Error saving config file:', error)
    return false
  }
}