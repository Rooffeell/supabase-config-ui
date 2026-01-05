import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { SupabaseConfig, generateTOML, loadConfigFromFile, saveConfigToFile } from './toml-utils'
import { validateConfig, ValidationError } from './config-validation'

// Default configuration with comprehensive test data
const defaultConfig: SupabaseConfig = {
  project_id: "Supabase-config-ui-test",
  api: {
    enabled: true,
    port: 54321,
    schemas: ["public", "graphql_public", "auth", "storage"],
    extra_search_path: ["public", "extensions", "auth"],
    max_rows: 1000,
    tls: {
      enabled: false,
      cert_path: "../certs/test-cert.pem",
      key_path: "../certs/test-key.pem"
    }
  },
  db: {
    port: 54322,
    shadow_port: 54320,
    major_version: 17,
    vault: {
      secret_key: "env(DB_VAULT_SECRET_KEY)"
    },
    pooler: {
      enabled: true,
      port: 54329,
      pool_mode: "transaction",
      default_pool_size: 25,
      max_client_conn: 150
    },
    migrations: {
      enabled: true,
      schema_paths: ["./migrations/*.sql", "./schemas/auth.sql"]
    },
    seed: {
      enabled: true,
      sql_paths: ["./seed.sql", "./test-data.sql"]
    },
    network_restrictions: {
      enabled: false,
      allowed_cidrs: ["0.0.0.0/0", "192.168.1.0/24"],
      allowed_cidrs_v6: ["::/0", "2001:db8::/32"]
    }
  },
  realtime: {
    enabled: true,
    ip_version: "IPv4",
    max_header_length: 4096
  },
  studio: {
    enabled: true,
    port: 54323,
    api_url: "http://127.0.0.1",
    openai_api_key: "env(OPENAI_API_KEY)"
  },
  inbucket: {
    enabled: true,
    port: 54324,
    smtp_port: 54325,
    pop3_port: 54326,
    admin_email: "admin@test.com",
    sender_name: "Test Admin"
  },
  storage: {
    enabled: true,
    file_size_limit: "50MiB",
    buckets: {
      images: {
        public: false,
        file_size_limit: "10MiB",
        allowed_mime_types: ["image/png", "image/jpeg", "image/webp"],
        objects_path: "./storage/images"
      },
      documents: {
        public: true,
        file_size_limit: "25MiB",
        allowed_mime_types: ["application/pdf", "text/plain"],
        objects_path: "./storage/docs"
      }
    },
    s3_protocol: {
      enabled: true
    },
    image_transformation: {
      enabled: true
    },
    analytics: {
      enabled: false,
      max_namespaces: 5,
      max_tables: 10,
      max_catalogs: 2,
      buckets: {
        "analytics-warehouse": {}
      }
    },
    vector: {
      enabled: false,
      max_buckets: 10,
      max_indexes: 5,
      buckets: {
        "documents-openai": {}
      }
    }
  },
  auth: {
    enabled: true,
    site_url: "http://127.0.0.1:3000",
    additional_redirect_urls: ["https://127.0.0.1:3000", "http://localhost:3000", "https://test.example.com"],
    jwt_expiry: 3600,
    jwt_issuer: "http://127.0.0.1:54321/auth/v1",
    signing_keys_path: "./auth/signing_keys.json",
    enable_refresh_token_rotation: true,
    refresh_token_reuse_interval: 10,
    enable_signup: true,
    enable_anonymous_sign_ins: false,
    enable_manual_linking: false,
    minimum_password_length: 8,
    password_requirements: "lower_upper_letters_digits",
    rate_limit: {
      email_sent: 5,
      sms_sent: 30,
      anonymous_users: 30,
      token_refresh: 150,
      sign_in_sign_ups: 30,
      token_verifications: 30,
      web3: 30
    },
    captcha: {
      enabled: false,
      provider: "hcaptcha",
      secret: "env(HCAPTCHA_SECRET)"
    },
    email: {
      enable_signup: true,
      double_confirm_changes: true,
      enable_confirmations: false,
      secure_password_change: false,
      max_frequency: "1s",
      otp_length: 6,
      otp_expiry: 3600,
      smtp: {
        enabled: false,
        host: "smtp.sendgrid.net",
        port: 587,
        user: "apikey",
        pass: "env(SENDGRID_API_KEY)",
        admin_email: "admin@test.com",
        sender_name: "Test App"
      },
      template: {
        invite: {
          subject: "You have been invited to Test App",
          content_path: "./templates/invite.html"
        }
      },
      notification: {
        password_changed: {
          enabled: true,
          subject: "Your password has been changed",
          content_path: "./templates/password_changed.html"
        }
      }
    },
    sms: {
      enable_signup: false,
      enable_confirmations: false,
      template: "Your verification code is {{ .Code }}",
      max_frequency: "5s",
      test_otp: {
        "+1234567890": "123456",
        "+0987654321": "654321"
      }
    },
    sessions: {
      timebox: "24h",
      inactivity_timeout: "8h"
    },
    hook: {
      before_user_created: {
        enabled: false,
        uri: "pg-functions://postgres/auth/before-user-created-hook"
      },
      custom_access_token: {
        enabled: false,
        uri: "pg-functions://postgres/auth/custom-access-token-hook"
      }
    },
    mfa: {
      max_enrolled_factors: 10,
      totp: {
        enroll_enabled: false,
        verify_enabled: false
      },
      phone: {
        enroll_enabled: false,
        verify_enabled: false,
        otp_length: 6,
        template: "Your MFA code is {{ .Code }}",
        max_frequency: "5s"
      },
      web_authn: {
        enroll_enabled: false,
        verify_enabled: false
      }
    },
    external: {
      apple: {
        enabled: false,
        client_id: "com.test.app",
        secret: "env(SUPABASE_AUTH_EXTERNAL_APPLE_SECRET)",
        redirect_uri: "",
        url: "",
        skip_nonce_check: false,
        email_optional: false
      },
      github: {
        enabled: true,
        client_id: "test_github_client_id",
        secret: "env(GITHUB_CLIENT_SECRET)",
        redirect_uri: "",
        url: "",
        skip_nonce_check: false,
        email_optional: false
      },
      google: {
        enabled: true,
        client_id: "test_google_client_id.apps.googleusercontent.com",
        secret: "env(GOOGLE_CLIENT_SECRET)",
        redirect_uri: "",
        url: "",
        skip_nonce_check: true,
        email_optional: false
      },
      discord: {
        enabled: false,
        client_id: "test_discord_client_id",
        secret: "env(DISCORD_CLIENT_SECRET)",
        redirect_uri: "",
        url: "",
        skip_nonce_check: false,
        email_optional: false
      },
      facebook: {
        enabled: false,
        client_id: "test_facebook_app_id",
        secret: "env(FACEBOOK_CLIENT_SECRET)",
        redirect_uri: "",
        url: "",
        skip_nonce_check: false,
        email_optional: false
      },
      twitter: {
        enabled: false,
        client_id: "test_twitter_client_id",
        secret: "env(TWITTER_CLIENT_SECRET)",
        redirect_uri: "",
        url: "",
        skip_nonce_check: false,
        email_optional: false
      },
      linkedin_oidc: {
        enabled: false,
        client_id: "test_linkedin_client_id",
        secret: "env(LINKEDIN_CLIENT_SECRET)",
        redirect_uri: "",
        url: "",
        skip_nonce_check: false,
        email_optional: false
      },
      spotify: {
        enabled: false,
        client_id: "test_spotify_client_id",
        secret: "env(SPOTIFY_CLIENT_SECRET)",
        redirect_uri: "",
        url: "",
        skip_nonce_check: false,
        email_optional: false
      },
      slack: {
        enabled: false,
        client_id: "test_slack_client_id",
        secret: "env(SLACK_CLIENT_SECRET)",
        redirect_uri: "",
        url: "",
        skip_nonce_check: false,
        email_optional: false
      }
    },
    web3: {
      solana: {
        enabled: false
      }
    },
    third_party: {
      firebase: {
        enabled: false,
        project_id: "test-firebase-project"
      },
      auth0: {
        enabled: false,
        tenant: "test-auth0-tenant",
        tenant_region: "us"
      },
      aws_cognito: {
        enabled: false,
        user_pool_id: "us-east-1_TestPool",
        user_pool_region: "us-east-1"
      },
      clerk: {
        enabled: false,
        domain: "test.clerk.accounts.dev"
      }
    },
    oauth_server: {
      enabled: false,
      authorization_url_path: "/oauth/consent",
      allow_dynamic_registration: false
    },
    sms_twilio: {
      enabled: false,
      account_sid: "ACtest123456789",
      message_service_sid: "MGtest123456789",
      auth_token: "env(SUPABASE_AUTH_SMS_TWILIO_AUTH_TOKEN)"
    },
    sms_messagebird: {
      enabled: false,
      access_key: "env(MESSAGEBIRD_ACCESS_KEY)",
      originator: "TestApp"
    },
    sms_textlocal: {
      enabled: false,
      api_key: "env(TEXTLOCAL_API_KEY)",
      sender: "TestApp"
    },
    sms_vonage: {
      enabled: false,
      api_key: "env(VONAGE_API_KEY)",
      api_secret: "env(VONAGE_API_SECRET)",
      from: "TestApp"
    },
    sms_twilio_verify: {
      enabled: false,
      account_sid: "ACtest123456789",
      auth_token: "env(TWILIO_VERIFY_AUTH_TOKEN)",
      service_sid: "VAtest123456789"
    }
  },
  edge_runtime: {
    enabled: true,
    policy: "per_worker",
    inspector_port: 8083,
    deno_version: 2,
    secrets: {
      "SECRET_KEY": "env(EDGE_SECRET_KEY)",
      "API_KEY": "env(EDGE_API_KEY)"
    }
  },
  analytics: {
    enabled: true,
    port: 54327,
    backend: "postgres"
  },
  experimental: {
    orioledb_version: "beta-1.0",
    s3_host: "env(S3_HOST)",
    s3_region: "env(S3_REGION)",
    s3_access_key: "env(S3_ACCESS_KEY)",
    s3_secret_key: "env(S3_SECRET_KEY)"
  }
}

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error'
export type LoadStatus = 'idle' | 'loading' | 'loaded' | 'error'

interface ConfigState {
  // Configuration data
  config: SupabaseConfig
  originalConfig: SupabaseConfig
  
  // UI state
  activeSection: string
  isDirty: boolean
  saveStatus: SaveStatus
  loadStatus: LoadStatus
  isExportModalOpen: boolean
  
  // Validation
  validationErrors: ValidationError[]
  
  // Error handling
  lastError: string | null
  
  // Actions
  updateConfig: (path: string, value: any) => void
  updateArrayItem: (path: string, index: number, value: string) => void
  addArrayItem: (path: string, value?: string) => void
  removeArrayItem: (path: string, index: number) => void
  
  // UI actions
  setActiveSection: (section: string) => void
  setExportModalOpen: (open: boolean) => void
  clearError: () => void
  
  // File operations
  saveConfig: () => Promise<void>
  loadConfig: () => Promise<void>
  resetConfig: () => void
  importConfig: (content: string) => void
  
  // Utility
  generateTOML: () => string
  validateCurrentConfig: () => void
}

// Helper function to get nested value
const getNestedValue = (obj: any, path: string): any => {
  return path.split('.').reduce((current, key) => current?.[key], obj)
}

// Helper function to set nested value
const setNestedValue = (obj: any, path: string, value: any): any => {
  const keys = path.split('.')
  const newObj = JSON.parse(JSON.stringify(obj)) // Deep clone
  let current = newObj
  
  for (let i = 0; i < keys.length - 1; i++) {
    if (!current[keys[i]]) {
      current[keys[i]] = {}
    }
    current = current[keys[i]]
  }
  
  current[keys[keys.length - 1]] = value
  return newObj
}

export const useConfigStore = create<ConfigState>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        config: defaultConfig,
        originalConfig: defaultConfig,
        activeSection: 'general',
        isDirty: false,
        saveStatus: 'idle',
        loadStatus: 'idle',
        isExportModalOpen: false,
        validationErrors: validateConfig(defaultConfig),
        lastError: null,
        
        // Configuration updates
        updateConfig: (path: string, value: any) => {
          const currentConfig = get().config
          const newConfig = setNestedValue(currentConfig, path, value)
          const validationErrors = validateConfig(newConfig)
          
          set({
            config: newConfig,
            validationErrors,
            isDirty: JSON.stringify(newConfig) !== JSON.stringify(get().originalConfig)
          })
        },
        
        updateArrayItem: (path: string, index: number, value: string) => {
          const currentConfig = get().config
          const currentArray = getNestedValue(currentConfig, path) || []
          const newArray = [...currentArray]
          newArray[index] = value
          
          const newConfig = setNestedValue(currentConfig, path, newArray)
          const validationErrors = validateConfig(newConfig)
          
          set({
            config: newConfig,
            validationErrors,
            isDirty: JSON.stringify(newConfig) !== JSON.stringify(get().originalConfig)
          })
        },
        
        addArrayItem: (path: string, value: string = "") => {
          const currentConfig = get().config
          const currentArray = getNestedValue(currentConfig, path) || []
          const newArray = [...currentArray, value]
          
          const newConfig = setNestedValue(currentConfig, path, newArray)
          const validationErrors = validateConfig(newConfig)
          
          set({
            config: newConfig,
            validationErrors,
            isDirty: JSON.stringify(newConfig) !== JSON.stringify(get().originalConfig)
          })
        },
        
        removeArrayItem: (path: string, index: number) => {
          const currentConfig = get().config
          const currentArray = getNestedValue(currentConfig, path) || []
          const newArray = currentArray.filter((_: any, i: number) => i !== index)
          
          const newConfig = setNestedValue(currentConfig, path, newArray)
          const validationErrors = validateConfig(newConfig)
          
          set({
            config: newConfig,
            validationErrors,
            isDirty: JSON.stringify(newConfig) !== JSON.stringify(get().originalConfig)
          })
        },
        
        // UI actions
        setActiveSection: (section: string) => {
          set({ activeSection: section })
        },
        
        setExportModalOpen: (open: boolean) => {
          set({ isExportModalOpen: open })
        },
        
        clearError: () => {
          set({ lastError: null })
        },
        
        // File operations
        saveConfig: async () => {
          set({ saveStatus: 'saving', lastError: null })
          try {
            const { config } = get()
            const success = await saveConfigToFile(config)
            if (success) {
              set({ 
                saveStatus: 'saved',
                isDirty: false,
                originalConfig: JSON.parse(JSON.stringify(config))
              })
            } else {
              set({ 
                saveStatus: 'error',
                lastError: 'Failed to save configuration file'
              })
            }
            setTimeout(() => set({ saveStatus: 'idle' }), 2000)
          } catch (error) {
            console.error('Error saving config:', error)
            set({ 
              saveStatus: 'error',
              lastError: error instanceof Error ? error.message : 'Failed to save configuration'
            })
            setTimeout(() => set({ saveStatus: 'idle' }), 2000)
          }
        },
        
        loadConfig: async () => {
          set({ loadStatus: 'loading', lastError: null })
          try {
            const loadedConfig = await loadConfigFromFile()
            if (loadedConfig) {
              const validationErrors = validateConfig(loadedConfig)
              set({
                config: loadedConfig,
                originalConfig: JSON.parse(JSON.stringify(loadedConfig)),
                validationErrors,
                isDirty: false,
                loadStatus: 'loaded'
              })
            } else {
              set({ loadStatus: 'idle' })
            }
          } catch (error) {
            console.error('Error loading config:', error)
            set({ 
              loadStatus: 'error',
              lastError: error instanceof Error ? error.message : 'Failed to load configuration'
            })
          }
        },
        
        resetConfig: () => {
          const validationErrors = validateConfig(defaultConfig)
          set({
            config: JSON.parse(JSON.stringify(defaultConfig)),
            originalConfig: JSON.parse(JSON.stringify(defaultConfig)),
            validationErrors,
            isDirty: false,
            saveStatus: 'idle'
          })
        },
        
        importConfig: (content: string) => {
          try {
            // In a real implementation, you'd parse the TOML content
            // For now, we'll just show a success message
            console.log('Imported TOML content:', content)
            set({ saveStatus: 'saved' })
            setTimeout(() => set({ saveStatus: 'idle' }), 2000)
          } catch (error) {
            console.error('Error importing file:', error)
            set({ saveStatus: 'error' })
            setTimeout(() => set({ saveStatus: 'idle' }), 2000)
          }
        },
        
        // Utility functions
        generateTOML: () => {
          return generateTOML(get().config)
        },
        
        validateCurrentConfig: () => {
          const validationErrors = validateConfig(get().config)
          set({ validationErrors })
        }
      }),
      {
        name: 'supabase-config-storage',
        partialize: (state) => ({
          config: state.config,
          activeSection: state.activeSection
        }),
        version: 1,
        migrate: (persistedState: any, version: number) => {
          // Handle migration if needed
          if (version === 0) {
            // Reset to default if coming from old version
            return {
              config: defaultConfig,
              activeSection: 'general'
            }
          }
          return persistedState
        }
      }
    ),
    {
      name: 'supabase-config-store'
    }
  )
)