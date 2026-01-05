"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"

import { useConfigStore } from "@/lib/config-store"

export function StorageTab() {
  const { config, updateConfig } = useConfigStore()
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Storage Configuration</CardTitle>
          <CardDescription>
            Configure file storage settings and limits
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="storage_enabled">Enable Storage</FieldLabel>
              <Switch
                id="storage_enabled"
                checked={config.storage.enabled}
                onCheckedChange={(checked) => updateConfig('storage.enabled', checked)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="storage_file_size_limit">File Size Limit</FieldLabel>
              <Input
                id="storage_file_size_limit"
                value={config.storage.file_size_limit}
                onChange={(e) => updateConfig('storage.file_size_limit', e.target.value)}
                placeholder="50MiB"
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Storage Buckets</CardTitle>
          <CardDescription>
            Configure local storage buckets with specific settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="space-y-4">
              <div>
                <FieldLabel>Storage Buckets</FieldLabel>
                <div className="space-y-4 mt-2">
                  {config.storage.buckets && Object.entries(config.storage.buckets).map(([bucketName, bucket], index) => {
                    const bucketConfig = bucket as {
                      public: boolean
                      file_size_limit: string
                      allowed_mime_types: string[]
                      objects_path: string
                    }
                    return (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium">{bucketName}</h5>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            const newBuckets = { ...config.storage.buckets }
                            delete newBuckets[bucketName]
                            updateConfig('storage.buckets', newBuckets)
                          }}
                        >
                          Remove
                        </Button>
                      </div>
                      <div className="space-y-2">
                        <Field orientation="horizontal">
                          <FieldLabel htmlFor={`bucket_${bucketName}_public`}>Public Access</FieldLabel>
                          <Switch
                            id={`bucket_${bucketName}_public`}
                            checked={bucketConfig.public}
                            onCheckedChange={(checked) => {
                              const newBuckets = { ...config.storage.buckets }
                              newBuckets[bucketName] = { ...bucketConfig, public: checked }
                              updateConfig('storage.buckets', newBuckets)
                            }}
                          />
                        </Field>
                        <Field>
                          <FieldLabel htmlFor={`bucket_${bucketName}_size_limit`}>File Size Limit</FieldLabel>
                          <Input
                            id={`bucket_${bucketName}_size_limit`}
                            value={bucketConfig.file_size_limit}
                            onChange={(e) => {
                              const newBuckets = { ...config.storage.buckets }
                              newBuckets[bucketName] = { ...bucketConfig, file_size_limit: e.target.value }
                              updateConfig('storage.buckets', newBuckets)
                            }}
                            placeholder="10MiB"
                          />
                        </Field>
                        <Field>
                          <FieldLabel htmlFor={`bucket_${bucketName}_objects_path`}>Objects Path</FieldLabel>
                          <Input
                            id={`bucket_${bucketName}_objects_path`}
                            value={bucketConfig.objects_path}
                            onChange={(e) => {
                              const newBuckets = { ...config.storage.buckets }
                              newBuckets[bucketName] = { ...bucketConfig, objects_path: e.target.value }
                              updateConfig('storage.buckets', newBuckets)
                            }}
                            placeholder="./storage/bucket-name"
                          />
                        </Field>
                        <div>
                          <FieldLabel>Allowed MIME Types</FieldLabel>
                          <div className="space-y-2 mt-1">
                            {bucketConfig.allowed_mime_types.map((mimeType: string, mimeIndex: number) => (
                              <div key={mimeIndex} className="flex gap-2">
                                <Input
                                  value={mimeType}
                                  onChange={(e) => {
                                    const newBuckets = { ...config.storage.buckets }
                                    const newMimeTypes = [...bucketConfig.allowed_mime_types]
                                    newMimeTypes[mimeIndex] = e.target.value
                                    newBuckets[bucketName] = { ...bucketConfig, allowed_mime_types: newMimeTypes }
                                    updateConfig('storage.buckets', newBuckets)
                                  }}
                                  placeholder="image/png"
                                />
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => {
                                    const newBuckets = { ...config.storage.buckets }
                                    const newMimeTypes = [...bucketConfig.allowed_mime_types]
                                    newMimeTypes.splice(mimeIndex, 1)
                                    newBuckets[bucketName] = { ...bucketConfig, allowed_mime_types: newMimeTypes }
                                    updateConfig('storage.buckets', newBuckets)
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
                                const newBuckets = { ...config.storage.buckets }
                                const newMimeTypes = [...bucketConfig.allowed_mime_types, 'image/png']
                                newBuckets[bucketName] = { ...bucketConfig, allowed_mime_types: newMimeTypes }
                                updateConfig('storage.buckets', newBuckets)
                              }}
                            >
                              Add MIME Type
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                    )
                  })}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const bucketName = `bucket-${Date.now()}`
                      const newBuckets = {
                        ...config.storage.buckets,
                        [bucketName]: {
                          public: false,
                          file_size_limit: '10MiB',
                          allowed_mime_types: ['image/png', 'image/jpeg'],
                          objects_path: `./storage/${bucketName}`
                        }
                      }
                      updateConfig('storage.buckets', newBuckets)
                    }}
                  >
                    Add Storage Bucket
                  </Button>
                </div>
              </div>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Image Transformation</CardTitle>
          <CardDescription>
            Image transformation API (Pro plan feature)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="image_transformation_enabled">Enable Image Transformation</FieldLabel>
              <Switch
                id="image_transformation_enabled"
                checked={config.storage.image_transformation?.enabled || false}
                onCheckedChange={(checked) => updateConfig('storage.image_transformation.enabled', checked)}
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>S3 Protocol</CardTitle>
          <CardDescription>
            S3-compatible API configuration
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="s3_protocol_enabled">Enable S3 Protocol</FieldLabel>
              <Switch
                id="s3_protocol_enabled"
                checked={config.storage.s3_protocol.enabled}
                onCheckedChange={(checked) => updateConfig('storage.s3_protocol.enabled', checked)}
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Storage Analytics</CardTitle>
          <CardDescription>
            Analytics data storage configuration (Pro plan feature)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="storage_analytics_enabled">Enable Storage Analytics</FieldLabel>
              <Switch
                id="storage_analytics_enabled"
                checked={config.storage.analytics.enabled}
                onCheckedChange={(checked) => updateConfig('storage.analytics.enabled', checked)}
              />
            </Field>
            {config.storage.analytics.enabled && (
              <>
                <Field>
                  <FieldLabel htmlFor="storage_analytics_max_namespaces">Max Namespaces</FieldLabel>
                  <Input
                    id="storage_analytics_max_namespaces"
                    type="number"
                    value={config.storage.analytics.max_namespaces}
                    onChange={(e) => updateConfig('storage.analytics.max_namespaces', parseInt(e.target.value))}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="storage_analytics_max_tables">Max Tables</FieldLabel>
                  <Input
                    id="storage_analytics_max_tables"
                    type="number"
                    value={config.storage.analytics.max_tables}
                    onChange={(e) => updateConfig('storage.analytics.max_tables', parseInt(e.target.value))}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="storage_analytics_max_catalogs">Max Catalogs</FieldLabel>
                  <Input
                    id="storage_analytics_max_catalogs"
                    type="number"
                    value={config.storage.analytics.max_catalogs}
                    onChange={(e) => updateConfig('storage.analytics.max_catalogs', parseInt(e.target.value))}
                  />
                </Field>
              </>
            )}
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Vector Storage</CardTitle>
          <CardDescription>
            Vector embeddings storage configuration (Pro plan feature)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="storage_vector_enabled">Enable Vector Storage</FieldLabel>
              <Switch
                id="storage_vector_enabled"
                checked={config.storage.vector.enabled}
                onCheckedChange={(checked) => updateConfig('storage.vector.enabled', checked)}
              />
            </Field>
            {config.storage.vector.enabled && (
              <>
                <Field>
                  <FieldLabel htmlFor="storage_vector_max_buckets">Max Buckets</FieldLabel>
                  <Input
                    id="storage_vector_max_buckets"
                    type="number"
                    value={config.storage.vector.max_buckets}
                    onChange={(e) => updateConfig('storage.vector.max_buckets', parseInt(e.target.value))}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="storage_vector_max_indexes">Max Indexes</FieldLabel>
                  <Input
                    id="storage_vector_max_indexes"
                    type="number"
                    value={config.storage.vector.max_indexes}
                    onChange={(e) => updateConfig('storage.vector.max_indexes', parseInt(e.target.value))}
                  />
                </Field>
              </>
            )}
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Experimental S3 Settings</CardTitle>
          <CardDescription>
            Experimental S3 configuration for OrioleDB
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="s3_host">S3 Host</FieldLabel>
              <Input
                id="s3_host"
                value={config.experimental.s3_host}
                onChange={(e) => updateConfig('experimental.s3_host', e.target.value)}
                placeholder="env(S3_HOST)"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="s3_region">S3 Region</FieldLabel>
              <Input
                id="s3_region"
                value={config.experimental.s3_region}
                onChange={(e) => updateConfig('experimental.s3_region', e.target.value)}
                placeholder="env(S3_REGION)"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="s3_access_key">S3 Access Key</FieldLabel>
              <Input
                id="s3_access_key"
                value={config.experimental.s3_access_key}
                onChange={(e) => updateConfig('experimental.s3_access_key', e.target.value)}
                placeholder="env(S3_ACCESS_KEY)"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="s3_secret_key">S3 Secret Key</FieldLabel>
              <Input
                id="s3_secret_key"
                type="password"
                value={config.experimental.s3_secret_key}
                onChange={(e) => updateConfig('experimental.s3_secret_key', e.target.value)}
                placeholder="env(S3_SECRET_KEY)"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="orioledb_version">OrioleDB Version</FieldLabel>
              <Input
                id="orioledb_version"
                value={config.experimental.orioledb_version}
                onChange={(e) => updateConfig('experimental.orioledb_version', e.target.value)}
                placeholder="Leave empty to disable"
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>
    </div>
  )
}