"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"

import { useConfigStore } from "@/lib/config-store"

export function EmailTab() {
  const { config, updateConfig } = useConfigStore()
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Email Authentication</CardTitle>
          <CardDescription>
            Configure email-based authentication settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="email_enable_signup">Enable Email Signup</FieldLabel>
              <Switch
                id="email_enable_signup"
                checked={config.auth.email.enable_signup}
                onCheckedChange={(checked) => updateConfig('auth.email.enable_signup', checked)}
              />
            </Field>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="email_double_confirm_changes">Double Confirm Email Changes</FieldLabel>
              <Switch
                id="email_double_confirm_changes"
                checked={config.auth.email.double_confirm_changes}
                onCheckedChange={(checked) => updateConfig('auth.email.double_confirm_changes', checked)}
              />
            </Field>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="email_enable_confirmations">Enable Email Confirmations</FieldLabel>
              <Switch
                id="email_enable_confirmations"
                checked={config.auth.email.enable_confirmations}
                onCheckedChange={(checked) => updateConfig('auth.email.enable_confirmations', checked)}
              />
            </Field>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="email_secure_password_change">Secure Password Change</FieldLabel>
              <Switch
                id="email_secure_password_change"
                checked={config.auth.email.secure_password_change}
                onCheckedChange={(checked) => updateConfig('auth.email.secure_password_change', checked)}
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Email OTP Settings</CardTitle>
          <CardDescription>
            Configure one-time password settings for email authentication
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="email_max_frequency">Max Frequency</FieldLabel>
              <Input
                id="email_max_frequency"
                value={config.auth.email.max_frequency}
                onChange={(e) => updateConfig('auth.email.max_frequency', e.target.value)}
                placeholder="1s"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="email_otp_length">OTP Length</FieldLabel>
              <Input
                id="email_otp_length"
                type="number"
                value={config.auth.email.otp_length}
                onChange={(e) => updateConfig('auth.email.otp_length', parseInt(e.target.value))}
                min="4"
                max="10"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="email_otp_expiry">OTP Expiry (seconds)</FieldLabel>
              <Input
                id="email_otp_expiry"
                type="number"
                value={config.auth.email.otp_expiry}
                onChange={(e) => updateConfig('auth.email.otp_expiry', parseInt(e.target.value))}
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>SMTP Configuration</CardTitle>
          <CardDescription>
            Configure production SMTP server for email delivery
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="smtp_enabled">Enable SMTP</FieldLabel>
              <Switch
                id="smtp_enabled"
                checked={config.auth.email.smtp?.enabled || false}
                onCheckedChange={(checked) => updateConfig('auth.email.smtp.enabled', checked)}
              />
            </Field>
            {config.auth.email.smtp?.enabled && (
              <>
                <Field>
                  <FieldLabel htmlFor="smtp_host">SMTP Host</FieldLabel>
                  <Input
                    id="smtp_host"
                    value={config.auth.email.smtp.host}
                    onChange={(e) => updateConfig('auth.email.smtp.host', e.target.value)}
                    placeholder="smtp.sendgrid.net"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="smtp_port">SMTP Port</FieldLabel>
                  <Input
                    id="smtp_port"
                    type="number"
                    value={config.auth.email.smtp.port}
                    onChange={(e) => updateConfig('auth.email.smtp.port', parseInt(e.target.value))}
                    placeholder="587"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="smtp_user">SMTP User</FieldLabel>
                  <Input
                    id="smtp_user"
                    value={config.auth.email.smtp.user}
                    onChange={(e) => updateConfig('auth.email.smtp.user', e.target.value)}
                    placeholder="apikey"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="smtp_pass">SMTP Password</FieldLabel>
                  <Input
                    id="smtp_pass"
                    type="password"
                    value={config.auth.email.smtp.pass}
                    onChange={(e) => updateConfig('auth.email.smtp.pass', e.target.value)}
                    placeholder="env(SENDGRID_API_KEY)"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="smtp_admin_email">Admin Email</FieldLabel>
                  <Input
                    id="smtp_admin_email"
                    value={config.auth.email.smtp.admin_email}
                    onChange={(e) => updateConfig('auth.email.smtp.admin_email', e.target.value)}
                    placeholder="admin@example.com"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="smtp_sender_name">Sender Name</FieldLabel>
                  <Input
                    id="smtp_sender_name"
                    value={config.auth.email.smtp.sender_name}
                    onChange={(e) => updateConfig('auth.email.smtp.sender_name', e.target.value)}
                    placeholder="Your App Name"
                  />
                </Field>
              </>
            )}
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Email Templates</CardTitle>
          <CardDescription>
            Customize email templates and notifications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Invite Template</h4>
                <div className="space-y-2">
                  <Field>
                    <FieldLabel htmlFor="email_invite_subject">Subject</FieldLabel>
                    <Input
                      id="email_invite_subject"
                      value={config.auth.email.template?.invite?.subject || ''}
                      onChange={(e) => updateConfig('auth.email.template.invite.subject', e.target.value)}
                      placeholder="You have been invited"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="email_invite_content_path">Content Path</FieldLabel>
                    <Input
                      id="email_invite_content_path"
                      value={config.auth.email.template?.invite?.content_path || ''}
                      onChange={(e) => updateConfig('auth.email.template.invite.content_path', e.target.value)}
                      placeholder="./templates/invite.html"
                    />
                  </Field>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Password Changed Notification</h4>
                <div className="space-y-2">
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="email_password_changed_enabled">Enable Notification</FieldLabel>
                    <Switch
                      id="email_password_changed_enabled"
                      checked={config.auth.email.notification?.password_changed?.enabled || false}
                      onCheckedChange={(checked) => updateConfig('auth.email.notification.password_changed.enabled', checked)}
                    />
                  </Field>
                  {config.auth.email.notification?.password_changed?.enabled && (
                    <>
                      <Field>
                        <FieldLabel htmlFor="email_password_changed_subject">Subject</FieldLabel>
                        <Input
                          id="email_password_changed_subject"
                          value={config.auth.email.notification.password_changed.subject}
                          onChange={(e) => updateConfig('auth.email.notification.password_changed.subject', e.target.value)}
                          placeholder="Your password has been changed"
                        />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="email_password_changed_content_path">Content Path</FieldLabel>
                        <Input
                          id="email_password_changed_content_path"
                          value={config.auth.email.notification.password_changed.content_path}
                          onChange={(e) => updateConfig('auth.email.notification.password_changed.content_path', e.target.value)}
                          placeholder="./templates/password_changed.html"
                        />
                      </Field>
                    </>
                  )}
                </div>
              </div>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Email Testing (Inbucket)</CardTitle>
          <CardDescription>
            Local email testing server configuration with additional ports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="inbucket_enabled">Enable Inbucket</FieldLabel>
              <Switch
                id="inbucket_enabled"
                checked={config.inbucket.enabled}
                onCheckedChange={(checked) => updateConfig('inbucket.enabled', checked)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="inbucket_port">Web Interface Port</FieldLabel>
              <Input
                id="inbucket_port"
                type="number"
                value={config.inbucket.port}
                onChange={(e) => updateConfig('inbucket.port', parseInt(e.target.value))}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="inbucket_smtp_port">SMTP Port</FieldLabel>
              <Input
                id="inbucket_smtp_port"
                type="number"
                value={config.inbucket.smtp_port || ''}
                onChange={(e) => updateConfig('inbucket.smtp_port', parseInt(e.target.value))}
                placeholder="54325"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="inbucket_pop3_port">POP3 Port</FieldLabel>
              <Input
                id="inbucket_pop3_port"
                type="number"
                value={config.inbucket.pop3_port || ''}
                onChange={(e) => updateConfig('inbucket.pop3_port', parseInt(e.target.value))}
                placeholder="54326"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="inbucket_admin_email">Admin Email</FieldLabel>
              <Input
                id="inbucket_admin_email"
                value={config.inbucket.admin_email || ''}
                onChange={(e) => updateConfig('inbucket.admin_email', e.target.value)}
                placeholder="admin@email.com"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="inbucket_sender_name">Sender Name</FieldLabel>
              <Input
                id="inbucket_sender_name"
                value={config.inbucket.sender_name || ''}
                onChange={(e) => updateConfig('inbucket.sender_name', e.target.value)}
                placeholder="Admin"
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>
    </div>
  )
}