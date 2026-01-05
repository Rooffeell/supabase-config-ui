"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { useConfigStore } from "@/lib/config-store"

export function AnalyticsTab() {
  const { config, updateConfig } = useConfigStore()
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Analytics Configuration</CardTitle>
          <CardDescription>
            Configure analytics and monitoring settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="analytics_enabled">Enable Analytics</FieldLabel>
              <Switch
                id="analytics_enabled"
                checked={config.analytics.enabled}
                onCheckedChange={(checked) => updateConfig('analytics.enabled', checked)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="analytics_port">Analytics Port</FieldLabel>
              <Input
                id="analytics_port"
                type="number"
                value={config.analytics.port}
                onChange={(e) => updateConfig('analytics.port', parseInt(e.target.value))}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="analytics_backend">Analytics Backend</FieldLabel>
              <Select
                value={config.analytics.backend}
                onValueChange={(value) => updateConfig('analytics.backend', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="postgres">PostgreSQL</SelectItem>
                  <SelectItem value="bigquery">BigQuery</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Edge Runtime</CardTitle>
          <CardDescription>
            Configure Edge Functions runtime settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="edge_runtime_enabled">Enable Edge Runtime</FieldLabel>
              <Switch
                id="edge_runtime_enabled"
                checked={config.edge_runtime.enabled}
                onCheckedChange={(checked) => updateConfig('edge_runtime.enabled', checked)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="edge_runtime_policy">Request Policy</FieldLabel>
              <Select
                value={config.edge_runtime.policy}
                onValueChange={(value) => updateConfig('edge_runtime.policy', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="per_worker">Per Worker (Hot Reload)</SelectItem>
                  <SelectItem value="oneshot">Oneshot (Fallback)</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="edge_runtime_inspector_port">Inspector Port</FieldLabel>
              <Input
                id="edge_runtime_inspector_port"
                type="number"
                value={config.edge_runtime.inspector_port}
                onChange={(e) => updateConfig('edge_runtime.inspector_port', parseInt(e.target.value))}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="edge_runtime_deno_version">Deno Version</FieldLabel>
              <Select
                value={config.edge_runtime.deno_version.toString()}
                onValueChange={(value) => updateConfig('edge_runtime.deno_version', parseInt(value))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Deno 1.x</SelectItem>
                  <SelectItem value="2">Deno 2.x</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Edge Runtime Secrets</CardTitle>
          <CardDescription>
            Configure environment secrets for Edge Functions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="space-y-4">
              <div>
                <FieldLabel>Runtime Secrets</FieldLabel>
                <div className="space-y-2 mt-2">
                  {config.edge_runtime.secrets && Object.entries(config.edge_runtime.secrets).map(([key, value], index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={key}
                        onChange={(e) => {
                          const newSecrets = { ...config.edge_runtime.secrets }
                          delete newSecrets[key]
                          newSecrets[e.target.value] = value
                          updateConfig('edge_runtime.secrets', newSecrets)
                        }}
                        placeholder="SECRET_KEY"
                        className="flex-1"
                      />
                      <Input
                        value={value as string}
                        onChange={(e) => {
                          const newSecrets = { ...config.edge_runtime.secrets }
                          newSecrets[key] = e.target.value
                          updateConfig('edge_runtime.secrets', newSecrets)
                        }}
                        placeholder="env(SECRET_VALUE)"
                        className="flex-1"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const newSecrets = { ...config.edge_runtime.secrets }
                          delete newSecrets[key]
                          updateConfig('edge_runtime.secrets', newSecrets)
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const newSecrets = { ...config.edge_runtime.secrets, 'NEW_SECRET': 'env(NEW_SECRET_VALUE)' }
                      updateConfig('edge_runtime.secrets', newSecrets)
                    }}
                  >
                    Add Secret
                  </Button>
                </div>
              </div>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>
    </div>
  )
}