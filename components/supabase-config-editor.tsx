"use client"

import { useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  SaveIcon, 
  DownloadIcon, 
  RefreshCwIcon,
  DatabaseIcon,
  ServerIcon,
  ShieldIcon,
  MailIcon,
  SmartphoneIcon,
  HardDriveIcon,
  BarChart3Icon,
  SettingsIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  FileTextIcon
} from "lucide-react"
import { AuthTab } from "@/components/config-tabs/auth-tab"
import { EmailTab } from "@/components/config-tabs/email-tab"
import { SmsTab } from "@/components/config-tabs/sms-tab"
import { StorageTab } from "@/components/config-tabs/storage-tab"
import { AnalyticsTab } from "@/components/config-tabs/analytics-tab"
import { FileUpload } from "@/components/file-upload"
import { ValidationPanel } from "@/components/validation-panel"
import { ConfigExportModal } from "@/components/config-export-modal"
import { useConfigStore } from "@/lib/config-store"

export function SupabaseConfigEditor() {
  // Get state and actions from the store
  const {
    config,
    activeSection,
    isDirty,
    saveStatus,
    loadStatus,
    isExportModalOpen,
    validationErrors,
    lastError,
    updateConfig,
    updateArrayItem,
    addArrayItem,
    removeArrayItem,
    setActiveSection,
    setExportModalOpen,
    clearError,
    saveConfig,
    loadConfig,
    resetConfig,
    importConfig,
    generateTOML
  } = useConfigStore()

  // Load configuration on component mount
  useEffect(() => {
    loadConfig()
  }, [loadConfig])

  // Render active section content
  const renderActiveSection = () => {
    switch (activeSection) {
      case 'general':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Project Settings</CardTitle>
                <CardDescription>
                  Basic project configuration and identification
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="project_id">Project ID</FieldLabel>
                    <Input
                      id="project_id"
                      value={config.project_id}
                      onChange={(e) => updateConfig('project_id', e.target.value)}
                      placeholder="Enter project ID"
                    />
                  </Field>
                </FieldGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Studio Configuration</CardTitle>
                <CardDescription>
                  Supabase Studio settings for local development
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="studio_enabled">Enable Studio</FieldLabel>
                    <Switch
                      id="studio_enabled"
                      checked={config.studio.enabled}
                      onCheckedChange={(checked) => updateConfig('studio.enabled', checked)}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="studio_port">Studio Port</FieldLabel>
                    <Input
                      id="studio_port"
                      type="number"
                      value={config.studio.port}
                      onChange={(e) => updateConfig('studio.port', parseInt(e.target.value))}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="studio_api_url">API URL</FieldLabel>
                    <Input
                      id="studio_api_url"
                      value={config.studio.api_url}
                      onChange={(e) => updateConfig('studio.api_url', e.target.value)}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="studio_openai_key">OpenAI API Key</FieldLabel>
                    <Input
                      id="studio_openai_key"
                      value={config.studio.openai_api_key}
                      onChange={(e) => updateConfig('studio.openai_api_key', e.target.value)}
                      placeholder="env(OPENAI_API_KEY)"
                    />
                  </Field>
                </FieldGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Realtime Configuration</CardTitle>
                <CardDescription>
                  Real-time functionality settings and network options
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="realtime_enabled">Enable Realtime</FieldLabel>
                    <Switch
                      id="realtime_enabled"
                      checked={config.realtime.enabled}
                      onCheckedChange={(checked) => updateConfig('realtime.enabled', checked)}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="realtime_ip_version">IP Version</FieldLabel>
                    <Select
                      value={config.realtime.ip_version || 'IPv4'}
                      onValueChange={(value) => updateConfig('realtime.ip_version', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="IPv4">IPv4</SelectItem>
                        <SelectItem value="IPv6">IPv6</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="realtime_max_header_length">Max Header Length (bytes)</FieldLabel>
                    <Input
                      id="realtime_max_header_length"
                      type="number"
                      value={config.realtime.max_header_length || 4096}
                      onChange={(e) => updateConfig('realtime.max_header_length', parseInt(e.target.value))}
                      placeholder="4096"
                    />
                  </Field>
                </FieldGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Database Vault</CardTitle>
                <CardDescription>
                  Database vault configuration for sensitive data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="db_vault_secret_key">Vault Secret Key</FieldLabel>
                    <Input
                      id="db_vault_secret_key"
                      value={config.db.vault?.secret_key || ''}
                      onChange={(e) => updateConfig('db.vault.secret_key', e.target.value)}
                      placeholder="env(DB_VAULT_SECRET_KEY)"
                    />
                  </Field>
                </FieldGroup>
              </CardContent>
            </Card>
          </div>
        )
      case 'database':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Database Configuration</CardTitle>
                <CardDescription>
                  PostgreSQL database settings and connection details
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <div className="grid grid-cols-2 gap-4">
                    <Field>
                      <FieldLabel htmlFor="db_port">Database Port</FieldLabel>
                      <Input
                        id="db_port"
                        type="number"
                        value={config.db.port}
                        onChange={(e) => updateConfig('db.port', parseInt(e.target.value))}
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="db_shadow_port">Shadow Port</FieldLabel>
                      <Input
                        id="db_shadow_port"
                        type="number"
                        value={config.db.shadow_port}
                        onChange={(e) => updateConfig('db.shadow_port', parseInt(e.target.value))}
                      />
                    </Field>
                  </div>
                  <Field>
                    <FieldLabel htmlFor="db_major_version">PostgreSQL Major Version</FieldLabel>
                    <Select
                      value={config.db.major_version.toString()}
                      onValueChange={(value) => updateConfig('db.major_version', parseInt(value))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">PostgreSQL 15</SelectItem>
                        <SelectItem value="16">PostgreSQL 16</SelectItem>
                        <SelectItem value="17">PostgreSQL 17</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                </FieldGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Connection Pooler</CardTitle>
                <CardDescription>
                  Database connection pooling configuration
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="pooler_enabled">Enable Pooler</FieldLabel>
                    <Switch
                      id="pooler_enabled"
                      checked={config.db.pooler.enabled}
                      onCheckedChange={(checked) => updateConfig('db.pooler.enabled', checked)}
                    />
                  </Field>
                  {config.db.pooler.enabled && (
                    <>
                      <Field>
                        <FieldLabel htmlFor="pooler_port">Pooler Port</FieldLabel>
                        <Input
                          id="pooler_port"
                          type="number"
                          value={config.db.pooler.port}
                          onChange={(e) => updateConfig('db.pooler.port', parseInt(e.target.value))}
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="pool_mode">Pool Mode</FieldLabel>
                        <Select
                          value={config.db.pooler.pool_mode}
                          onValueChange={(value) => updateConfig('db.pooler.pool_mode', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="transaction">Transaction</SelectItem>
                            <SelectItem value="session">Session</SelectItem>
                          </SelectContent>
                        </Select>
                      </Field>
                      <div className="grid grid-cols-2 gap-4">
                        <Field>
                          <FieldLabel htmlFor="default_pool_size">Default Pool Size</FieldLabel>
                          <Input
                            id="default_pool_size"
                            type="number"
                            value={config.db.pooler.default_pool_size}
                            onChange={(e) => updateConfig('db.pooler.default_pool_size', parseInt(e.target.value))}
                          />
                        </Field>
                        <Field>
                          <FieldLabel htmlFor="max_client_conn">Max Client Connections</FieldLabel>
                          <Input
                            id="max_client_conn"
                            type="number"
                            value={config.db.pooler.max_client_conn}
                            onChange={(e) => updateConfig('db.pooler.max_client_conn', parseInt(e.target.value))}
                          />
                        </Field>
                      </div>
                    </>
                  )}
                </FieldGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Migrations & Seeds</CardTitle>
                <CardDescription>
                  Database migration and seeding configuration
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="migrations_enabled">Enable Migrations</FieldLabel>
                    <Switch
                      id="migrations_enabled"
                      checked={config.db.migrations.enabled}
                      onCheckedChange={(checked) => updateConfig('db.migrations.enabled', checked)}
                    />
                  </Field>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="seed_enabled">Enable Seeding</FieldLabel>
                    <Switch
                      id="seed_enabled"
                      checked={config.db.seed.enabled}
                      onCheckedChange={(checked) => updateConfig('db.seed.enabled', checked)}
                    />
                  </Field>
                  
                  <div className="space-y-4">
                    <div>
                      <FieldLabel>Seed SQL Paths</FieldLabel>
                      <div className="space-y-2 mt-2">
                        {config.db.seed.sql_paths.map((path, index) => (
                          <div key={index} className="flex gap-2">
                            <Input
                              value={path}
                              onChange={(e) => updateArrayItem('db.seed.sql_paths', index, e.target.value)}
                              placeholder="./seed.sql"
                            />
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => removeArrayItem('db.seed.sql_paths', index)}
                            >
                              Remove
                            </Button>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => addArrayItem('db.seed.sql_paths', './seed.sql')}
                        >
                          Add Path
                        </Button>
                      </div>
                    </div>
                  </div>
                </FieldGroup>
              </CardContent>
            </Card>
          </div>
        )
      case 'api':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>API Configuration</CardTitle>
                <CardDescription>
                  REST API and GraphQL endpoint settings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="api_enabled">Enable API</FieldLabel>
                    <Switch
                      id="api_enabled"
                      checked={config.api.enabled}
                      onCheckedChange={(checked) => updateConfig('api.enabled', checked)}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="api_port">API Port</FieldLabel>
                    <Input
                      id="api_port"
                      type="number"
                      value={config.api.port}
                      onChange={(e) => updateConfig('api.port', parseInt(e.target.value))}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="max_rows">Max Rows</FieldLabel>
                    <Input
                      id="max_rows"
                      type="number"
                      value={config.api.max_rows}
                      onChange={(e) => updateConfig('api.max_rows', parseInt(e.target.value))}
                    />
                  </Field>
                  
                  <div className="space-y-4">
                    <div>
                      <FieldLabel>API Schemas</FieldLabel>
                      <div className="space-y-2 mt-2">
                        {config.api.schemas.map((schema, index) => (
                          <div key={index} className="flex gap-2">
                            <Input
                              value={schema}
                              onChange={(e) => updateArrayItem('api.schemas', index, e.target.value)}
                              placeholder="public"
                            />
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => removeArrayItem('api.schemas', index)}
                            >
                              Remove
                            </Button>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => addArrayItem('api.schemas', 'public')}
                        >
                          Add Schema
                        </Button>
                      </div>
                    </div>

                    <div>
                      <FieldLabel>Extra Search Path</FieldLabel>
                      <div className="space-y-2 mt-2">
                        {config.api.extra_search_path.map((path, index) => (
                          <div key={index} className="flex gap-2">
                            <Input
                              value={path}
                              onChange={(e) => updateArrayItem('api.extra_search_path', index, e.target.value)}
                              placeholder="public"
                            />
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => removeArrayItem('api.extra_search_path', index)}
                            >
                              Remove
                            </Button>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => addArrayItem('api.extra_search_path', 'public')}
                        >
                          Add Path
                        </Button>
                      </div>
                    </div>
                  </div>
                </FieldGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>TLS Configuration</CardTitle>
                <CardDescription>
                  HTTPS/TLS settings for secure connections
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="tls_enabled">Enable TLS</FieldLabel>
                    <Switch
                      id="tls_enabled"
                      checked={config.api.tls.enabled}
                      onCheckedChange={(checked) => updateConfig('api.tls.enabled', checked)}
                    />
                  </Field>
                  {config.api.tls.enabled && (
                    <>
                      <Field>
                        <FieldLabel htmlFor="cert_path">Certificate Path</FieldLabel>
                        <Input
                          id="cert_path"
                          value={config.api.tls.cert_path || ''}
                          onChange={(e) => updateConfig('api.tls.cert_path', e.target.value)}
                          placeholder="../certs/my-cert.pem"
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="key_path">Key Path</FieldLabel>
                        <Input
                          id="key_path"
                          value={config.api.tls.key_path || ''}
                          onChange={(e) => updateConfig('api.tls.key_path', e.target.value)}
                          placeholder="../certs/my-key.pem"
                        />
                      </Field>
                    </>
                  )}
                </FieldGroup>
              </CardContent>
            </Card>
          </div>
        )
      case 'auth':
        return <AuthTab />
      case 'email':
        return <EmailTab />
      case 'sms':
        return <SmsTab />
      case 'storage':
        return <StorageTab />
      case 'analytics':
        return <AnalyticsTab />
      default:
        return null
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-64 border-r bg-muted/10 p-4 shrink-0 overflow-hidden">
        <div className="space-y-2">
            <button
              onClick={() => setActiveSection('general')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-lg transition-colors btn-gradient ${
                activeSection === 'general' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'hover:bg-muted'
              }`}
            >
              <SettingsIcon className="h-4 w-4" />
              General
            </button>
            <button
              onClick={() => setActiveSection('database')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-lg transition-colors btn-gradient ${
                activeSection === 'database' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'hover:bg-muted'
              }`}
            >
              <DatabaseIcon className="h-4 w-4" />
              Database
            </button>
            <button
              onClick={() => setActiveSection('api')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-lg transition-colors btn-gradient ${
                activeSection === 'api' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'hover:bg-muted'
              }`}
            >
              <ServerIcon className="h-4 w-4" />
              API
            </button>
            <button
              onClick={() => setActiveSection('auth')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-lg transition-colors btn-gradient ${
                activeSection === 'auth' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'hover:bg-muted'
              }`}
            >
              <ShieldIcon className="h-4 w-4" />
              Authentication
            </button>
            <button
              onClick={() => setActiveSection('email')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-lg transition-colors btn-gradient ${
                activeSection === 'email' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'hover:bg-muted'
              }`}
            >
              <MailIcon className="h-4 w-4" />
              Email
            </button>
            <button
              onClick={() => setActiveSection('sms')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-lg transition-colors btn-gradient ${
                activeSection === 'sms' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'hover:bg-muted'
              }`}
            >
              <SmartphoneIcon className="h-4 w-4" />
              SMS
            </button>
            <button
              onClick={() => setActiveSection('storage')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-lg transition-colors btn-gradient ${
                activeSection === 'storage' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'hover:bg-muted'
              }`}
            >
              <HardDriveIcon className="h-4 w-4" />
              Storage
            </button>
            <button
              onClick={() => setActiveSection('analytics')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-lg transition-colors btn-gradient ${
                activeSection === 'analytics' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'hover:bg-muted'
              }`}
            >
              <BarChart3Icon className="h-4 w-4" />
              Analytics
            </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold">Supabase Configuration Editor</h1>
                <p className="text-muted-foreground mt-2">
                  Configure your Supabase local development environment
                </p>
              </div>
              <div className="flex items-center gap-2">
                {isDirty && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <AlertTriangleIcon className="h-3 w-3" />
                    Unsaved changes
                  </Badge>
                )}
                {saveStatus === 'saved' && (
                  <Badge variant="default" className="flex items-center gap-1">
                    <CheckCircleIcon className="h-3 w-3" />
                    Saved
                  </Badge>
                )}
                <FileUpload onFileLoad={importConfig} />
                <Button 
                  onClick={() => setExportModalOpen(true)}
                  variant="outline"
                  size="sm"
                  className="btn-outline-gradient"
                >
                  <FileTextIcon className="h-4 w-4 mr-2" />
                  Export Config
                </Button>
                <Button 
                  onClick={resetConfig}
                  variant="outline"
                  size="sm"
                  className="btn-secondary-gradient"
                >
                  <RefreshCwIcon className="h-4 w-4 mr-2" />
                  Reset
                </Button>
                <Button 
                  onClick={saveConfig}
                  disabled={!isDirty || saveStatus === 'saving'}
                  size="sm"
                  className="btn-primary-gradient"
                >
                  {saveStatus === 'saving' ? (
                    <RefreshCwIcon className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <SaveIcon className="h-4 w-4 mr-2" />
                  )}
                  Save Config
                </Button>
              </div>
            </div>

            <ValidationPanel errors={validationErrors} className="mb-6" />

            {lastError && (
              <Alert variant="destructive" className="mb-6">
                <AlertTriangleIcon className="h-4 w-4" />
                <AlertDescription className="flex items-center justify-between">
                  <span>{lastError}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearError}
                    className="h-auto p-1 text-destructive-foreground hover:text-destructive-foreground"
                  >
                    ×
                  </Button>
                </AlertDescription>
              </Alert>
            )}

            <div className="space-y-6">
              {renderActiveSection()}
            </div>
          </div>
        </div>
      </div>

      {/* Export Modal */}
      <ConfigExportModal
        isOpen={isExportModalOpen}
        onClose={() => setExportModalOpen(false)}
        configContent={generateTOML()}
      />
    </div>
  )
}