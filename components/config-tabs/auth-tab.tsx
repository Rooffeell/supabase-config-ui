"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  AppleIcon, 
  GoogleIcon, 
  GitHubIcon, 
  DiscordIcon, 
  FacebookIcon, 
  TwitterIcon
} from "@/components/brand-icons"

import { useConfigStore } from "@/lib/config-store"

export function AuthTab() {
  const { config, updateConfig, updateArrayItem, addArrayItem, removeArrayItem } = useConfigStore()
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Authentication Settings</CardTitle>
          <CardDescription>
            Core authentication configuration and security settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="auth_enabled">Enable Authentication</FieldLabel>
              <Switch
                id="auth_enabled"
                checked={config.auth.enabled}
                onCheckedChange={(checked) => updateConfig('auth.enabled', checked)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="site_url">Site URL</FieldLabel>
              <Input
                id="site_url"
                value={config.auth.site_url}
                onChange={(e) => updateConfig('auth.site_url', e.target.value)}
                placeholder="http://127.0.0.1:3000"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="jwt_expiry">JWT Expiry (seconds)</FieldLabel>
              <Input
                id="jwt_expiry"
                type="number"
                value={config.auth.jwt_expiry}
                onChange={(e) => updateConfig('auth.jwt_expiry', parseInt(e.target.value))}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="minimum_password_length">Minimum Password Length</FieldLabel>
              <Input
                id="minimum_password_length"
                type="number"
                value={config.auth.minimum_password_length}
                onChange={(e) => updateConfig('auth.minimum_password_length', parseInt(e.target.value))}
                min="6"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="password_requirements">Password Requirements</FieldLabel>
              <Select
                value={config.auth.password_requirements}
                onValueChange={(value) => updateConfig('auth.password_requirements', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select password requirements" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="letters_digits">Letters and Digits</SelectItem>
                  <SelectItem value="lower_upper_letters_digits">Lower/Upper Letters and Digits</SelectItem>
                  <SelectItem value="lower_upper_letters_digits_symbols">Letters, Digits, and Symbols</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>User Registration</CardTitle>
          <CardDescription>
            Control user signup and registration options
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="enable_signup">Enable User Signup</FieldLabel>
              <Switch
                id="enable_signup"
                checked={config.auth.enable_signup}
                onCheckedChange={(checked) => updateConfig('auth.enable_signup', checked)}
              />
            </Field>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="enable_anonymous_sign_ins">Enable Anonymous Sign-ins</FieldLabel>
              <Switch
                id="enable_anonymous_sign_ins"
                checked={config.auth.enable_anonymous_sign_ins}
                onCheckedChange={(checked) => updateConfig('auth.enable_anonymous_sign_ins', checked)}
              />
            </Field>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="enable_manual_linking">Enable Manual Account Linking</FieldLabel>
              <Switch
                id="enable_manual_linking"
                checked={config.auth.enable_manual_linking}
                onCheckedChange={(checked) => updateConfig('auth.enable_manual_linking', checked)}
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Token Management</CardTitle>
          <CardDescription>
            JWT and refresh token configuration
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="enable_refresh_token_rotation">Enable Refresh Token Rotation</FieldLabel>
              <Switch
                id="enable_refresh_token_rotation"
                checked={config.auth.enable_refresh_token_rotation}
                onCheckedChange={(checked) => updateConfig('auth.enable_refresh_token_rotation', checked)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="refresh_token_reuse_interval">Refresh Token Reuse Interval (seconds)</FieldLabel>
              <Input
                id="refresh_token_reuse_interval"
                type="number"
                value={config.auth.refresh_token_reuse_interval}
                onChange={(e) => updateConfig('auth.refresh_token_reuse_interval', parseInt(e.target.value))}
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Rate Limiting</CardTitle>
          <CardDescription>
            Configure rate limits for various authentication operations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="rate_limit_email_sent">Email Sent (per hour)</FieldLabel>
                <Input
                  id="rate_limit_email_sent"
                  type="number"
                  value={config.auth.rate_limit.email_sent}
                  onChange={(e) => updateConfig('auth.rate_limit.email_sent', parseInt(e.target.value))}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="rate_limit_sms_sent">SMS Sent (per hour)</FieldLabel>
                <Input
                  id="rate_limit_sms_sent"
                  type="number"
                  value={config.auth.rate_limit.sms_sent}
                  onChange={(e) => updateConfig('auth.rate_limit.sms_sent', parseInt(e.target.value))}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="rate_limit_anonymous_users">Anonymous Users (per hour)</FieldLabel>
                <Input
                  id="rate_limit_anonymous_users"
                  type="number"
                  value={config.auth.rate_limit.anonymous_users}
                  onChange={(e) => updateConfig('auth.rate_limit.anonymous_users', parseInt(e.target.value))}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="rate_limit_token_refresh">Token Refresh (per 5 min)</FieldLabel>
                <Input
                  id="rate_limit_token_refresh"
                  type="number"
                  value={config.auth.rate_limit.token_refresh}
                  onChange={(e) => updateConfig('auth.rate_limit.token_refresh', parseInt(e.target.value))}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="rate_limit_sign_in_sign_ups">Sign In/Up (per 5 min)</FieldLabel>
                <Input
                  id="rate_limit_sign_in_sign_ups"
                  type="number"
                  value={config.auth.rate_limit.sign_in_sign_ups}
                  onChange={(e) => updateConfig('auth.rate_limit.sign_in_sign_ups', parseInt(e.target.value))}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="rate_limit_token_verifications">Token Verifications (per 5 min)</FieldLabel>
                <Input
                  id="rate_limit_token_verifications"
                  type="number"
                  value={config.auth.rate_limit.token_verifications}
                  onChange={(e) => updateConfig('auth.rate_limit.token_verifications', parseInt(e.target.value))}
                />
              </Field>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Redirect URLs</CardTitle>
          <CardDescription>
            Configure allowed redirect URLs for authentication flows
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <FieldLabel>Additional Redirect URLs</FieldLabel>
              <div className="space-y-2 mt-2">
                {config.auth.additional_redirect_urls.map((url: string, index: number) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={url}
                      onChange={(e) => updateArrayItem('auth.additional_redirect_urls', index, e.target.value)}
                      placeholder="https://127.0.0.1:3000"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      className="btn-outline-gradient"
                      onClick={() => removeArrayItem('auth.additional_redirect_urls', index)}
                    >
                      Remove
                    </Button>
                  </div>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  className="btn-primary-gradient"
                  onClick={() => addArrayItem('auth.additional_redirect_urls', 'https://127.0.0.1:3000')}
                >
                  Add URL
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Multi-Factor Authentication</CardTitle>
          <CardDescription>
            Configure MFA options and settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="mfa_max_enrolled_factors">Max Enrolled Factors</FieldLabel>
              <Input
                id="mfa_max_enrolled_factors"
                type="number"
                value={config.auth.mfa.max_enrolled_factors}
                onChange={(e) => updateConfig('auth.mfa.max_enrolled_factors', parseInt(e.target.value))}
              />
            </Field>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">TOTP (Time-based OTP)</h4>
                <div className="space-y-2">
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="mfa_totp_enroll">Enable TOTP Enrollment</FieldLabel>
                    <Switch
                      id="mfa_totp_enroll"
                      checked={config.auth.mfa.totp.enroll_enabled}
                      onCheckedChange={(checked) => updateConfig('auth.mfa.totp.enroll_enabled', checked)}
                    />
                  </Field>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="mfa_totp_verify">Enable TOTP Verification</FieldLabel>
                    <Switch
                      id="mfa_totp_verify"
                      checked={config.auth.mfa.totp.verify_enabled}
                      onCheckedChange={(checked) => updateConfig('auth.mfa.totp.verify_enabled', checked)}
                    />
                  </Field>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Phone MFA</h4>
                <div className="space-y-2">
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="mfa_phone_enroll">Enable Phone Enrollment</FieldLabel>
                    <Switch
                      id="mfa_phone_enroll"
                      checked={config.auth.mfa.phone.enroll_enabled}
                      onCheckedChange={(checked) => updateConfig('auth.mfa.phone.enroll_enabled', checked)}
                    />
                  </Field>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="mfa_phone_verify">Enable Phone Verification</FieldLabel>
                    <Switch
                      id="mfa_phone_verify"
                      checked={config.auth.mfa.phone.verify_enabled}
                      onCheckedChange={(checked) => updateConfig('auth.mfa.phone.verify_enabled', checked)}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="mfa_phone_otp_length">OTP Length</FieldLabel>
                    <Input
                      id="mfa_phone_otp_length"
                      type="number"
                      value={config.auth.mfa.phone.otp_length}
                      onChange={(e) => updateConfig('auth.mfa.phone.otp_length', parseInt(e.target.value))}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="mfa_phone_template">SMS Template</FieldLabel>
                    <Input
                      id="mfa_phone_template"
                      value={config.auth.mfa.phone.template}
                      onChange={(e) => updateConfig('auth.mfa.phone.template', e.target.value)}
                      placeholder="Your code is {{ .Code }}"
                    />
                  </Field>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">WebAuthn MFA</h4>
                <div className="space-y-2">
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="mfa_webauthn_enroll">Enable WebAuthn Enrollment</FieldLabel>
                    <Switch
                      id="mfa_webauthn_enroll"
                      checked={config.auth.mfa.web_authn?.enroll_enabled || false}
                      onCheckedChange={(checked) => updateConfig('auth.mfa.web_authn.enroll_enabled', checked)}
                    />
                  </Field>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="mfa_webauthn_verify">Enable WebAuthn Verification</FieldLabel>
                    <Switch
                      id="mfa_webauthn_verify"
                      checked={config.auth.mfa.web_authn?.verify_enabled || false}
                      onCheckedChange={(checked) => updateConfig('auth.mfa.web_authn.verify_enabled', checked)}
                    />
                  </Field>
                </div>
              </div>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Advanced Authentication Settings</CardTitle>
          <CardDescription>
            JWT issuer, signing keys, and session management
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="jwt_issuer">JWT Issuer URL</FieldLabel>
              <Input
                id="jwt_issuer"
                value={config.auth.jwt_issuer || ''}
                onChange={(e) => updateConfig('auth.jwt_issuer', e.target.value)}
                placeholder="http://127.0.0.1:54321/auth/v1"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="signing_keys_path">Signing Keys Path</FieldLabel>
              <Input
                id="signing_keys_path"
                value={config.auth.signing_keys_path || ''}
                onChange={(e) => updateConfig('auth.signing_keys_path', e.target.value)}
                placeholder="./signing_keys.json"
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Session Management</CardTitle>
          <CardDescription>
            Configure session timeouts and user activity limits
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="session_timebox">Session Timebox</FieldLabel>
              <Input
                id="session_timebox"
                value={config.auth.sessions?.timebox || ''}
                onChange={(e) => updateConfig('auth.sessions.timebox', e.target.value)}
                placeholder="24h"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="session_inactivity_timeout">Inactivity Timeout</FieldLabel>
              <Input
                id="session_inactivity_timeout"
                value={config.auth.sessions?.inactivity_timeout || ''}
                onChange={(e) => updateConfig('auth.sessions.inactivity_timeout', e.target.value)}
                placeholder="8h"
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>CAPTCHA Protection</CardTitle>
          <CardDescription>
            Configure CAPTCHA providers for additional security
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="captcha_enabled">Enable CAPTCHA</FieldLabel>
              <Switch
                id="captcha_enabled"
                checked={config.auth.captcha?.enabled || false}
                onCheckedChange={(checked) => updateConfig('auth.captcha.enabled', checked)}
              />
            </Field>
            {config.auth.captcha?.enabled && (
              <>
                <Field>
                  <FieldLabel htmlFor="captcha_provider">CAPTCHA Provider</FieldLabel>
                  <Select
                    value={config.auth.captcha.provider}
                    onValueChange={(value) => updateConfig('auth.captcha.provider', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hcaptcha">hCaptcha</SelectItem>
                      <SelectItem value="turnstile">Cloudflare Turnstile</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="captcha_secret">CAPTCHA Secret</FieldLabel>
                  <Input
                    id="captcha_secret"
                    value={config.auth.captcha.secret}
                    onChange={(e) => updateConfig('auth.captcha.secret', e.target.value)}
                    placeholder="env(HCAPTCHA_SECRET)"
                  />
                </Field>
              </>
            )}
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Authentication Hooks</CardTitle>
          <CardDescription>
            Configure custom authentication hooks and triggers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Before User Created Hook</h4>
                <div className="space-y-2">
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="hook_before_user_created_enabled">Enable Hook</FieldLabel>
                    <Switch
                      id="hook_before_user_created_enabled"
                      checked={config.auth.hook?.before_user_created?.enabled || false}
                      onCheckedChange={(checked) => updateConfig('auth.hook.before_user_created.enabled', checked)}
                    />
                  </Field>
                  {config.auth.hook?.before_user_created?.enabled && (
                    <Field>
                      <FieldLabel htmlFor="hook_before_user_created_uri">Hook URI</FieldLabel>
                      <Input
                        id="hook_before_user_created_uri"
                        value={config.auth.hook.before_user_created.uri}
                        onChange={(e) => updateConfig('auth.hook.before_user_created.uri', e.target.value)}
                        placeholder="pg-functions://postgres/auth/before-user-created-hook"
                      />
                    </Field>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Custom Access Token Hook</h4>
                <div className="space-y-2">
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="hook_custom_access_token_enabled">Enable Hook</FieldLabel>
                    <Switch
                      id="hook_custom_access_token_enabled"
                      checked={config.auth.hook?.custom_access_token?.enabled || false}
                      onCheckedChange={(checked) => updateConfig('auth.hook.custom_access_token.enabled', checked)}
                    />
                  </Field>
                  {config.auth.hook?.custom_access_token?.enabled && (
                    <Field>
                      <FieldLabel htmlFor="hook_custom_access_token_uri">Hook URI</FieldLabel>
                      <Input
                        id="hook_custom_access_token_uri"
                        value={config.auth.hook.custom_access_token.uri}
                        onChange={(e) => updateConfig('auth.hook.custom_access_token.uri', e.target.value)}
                        placeholder="pg-functions://postgres/auth/custom-access-token-hook"
                      />
                    </Field>
                  )}
                </div>
              </div>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>External Providers</CardTitle>
          <CardDescription>
            Configure OAuth and external authentication providers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">OAuth Providers</h4>
                <div className="space-y-4">
                  {/* Apple OAuth */}
                  <div className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <AppleIcon className="h-5 w-5" />
                        <h5 className="font-medium">Apple</h5>
                      </div>
                      <Switch
                        checked={config.auth.external.apple.enabled}
                        onCheckedChange={(checked) => updateConfig('auth.external.apple.enabled', checked)}
                      />
                    </div>
                    {config.auth.external.apple.enabled && (
                      <div className="space-y-2">
                        <Field>
                          <FieldLabel htmlFor="apple_client_id">Client ID</FieldLabel>
                          <Input
                            id="apple_client_id"
                            value={config.auth.external.apple.client_id}
                            onChange={(e) => updateConfig('auth.external.apple.client_id', e.target.value)}
                          />
                        </Field>
                        <Field>
                          <FieldLabel htmlFor="apple_secret">Secret</FieldLabel>
                          <Input
                            id="apple_secret"
                            value={config.auth.external.apple.secret}
                            onChange={(e) => updateConfig('auth.external.apple.secret', e.target.value)}
                            placeholder="env(SUPABASE_AUTH_EXTERNAL_APPLE_SECRET)"
                          />
                        </Field>
                        <div className="grid grid-cols-2 gap-2">
                          <Field orientation="horizontal">
                            <FieldLabel htmlFor="apple_skip_nonce_check">Skip Nonce Check</FieldLabel>
                            <Switch
                              id="apple_skip_nonce_check"
                              checked={config.auth.external.apple.skip_nonce_check}
                              onCheckedChange={(checked) => updateConfig('auth.external.apple.skip_nonce_check', checked)}
                            />
                          </Field>
                          <Field orientation="horizontal">
                            <FieldLabel htmlFor="apple_email_optional">Email Optional</FieldLabel>
                            <Switch
                              id="apple_email_optional"
                              checked={config.auth.external.apple.email_optional}
                              onCheckedChange={(checked) => updateConfig('auth.external.apple.email_optional', checked)}
                            />
                          </Field>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* GitHub OAuth */}
                  {config.auth.external.github && (
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <GitHubIcon className="h-5 w-5" />
                          <h5 className="font-medium">GitHub</h5>
                        </div>
                        <Switch
                          checked={config.auth.external.github.enabled}
                          onCheckedChange={(checked) => updateConfig('auth.external.github.enabled', checked)}
                        />
                      </div>
                      {config.auth.external.github.enabled && (
                        <div className="space-y-2">
                          <Field>
                            <FieldLabel htmlFor="github_client_id">Client ID</FieldLabel>
                            <Input
                              id="github_client_id"
                              value={config.auth.external.github.client_id}
                              onChange={(e) => updateConfig('auth.external.github.client_id', e.target.value)}
                            />
                          </Field>
                          <Field>
                            <FieldLabel htmlFor="github_secret">Secret</FieldLabel>
                            <Input
                              id="github_secret"
                              value={config.auth.external.github.secret}
                              onChange={(e) => updateConfig('auth.external.github.secret', e.target.value)}
                              placeholder="env(GITHUB_CLIENT_SECRET)"
                            />
                          </Field>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Google OAuth */}
                  {config.auth.external.google && (
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <GoogleIcon className="h-5 w-5" />
                          <h5 className="font-medium">Google</h5>
                        </div>
                        <Switch
                          checked={config.auth.external.google.enabled}
                          onCheckedChange={(checked) => updateConfig('auth.external.google.enabled', checked)}
                        />
                      </div>
                      {config.auth.external.google.enabled && (
                        <div className="space-y-2">
                          <Field>
                            <FieldLabel htmlFor="google_client_id">Client ID</FieldLabel>
                            <Input
                              id="google_client_id"
                              value={config.auth.external.google.client_id}
                              onChange={(e) => updateConfig('auth.external.google.client_id', e.target.value)}
                            />
                          </Field>
                          <Field>
                            <FieldLabel htmlFor="google_secret">Secret</FieldLabel>
                            <Input
                              id="google_secret"
                              value={config.auth.external.google.secret}
                              onChange={(e) => updateConfig('auth.external.google.secret', e.target.value)}
                              placeholder="env(GOOGLE_CLIENT_SECRET)"
                            />
                          </Field>
                          <Field orientation="horizontal">
                            <FieldLabel htmlFor="google_skip_nonce_check">Skip Nonce Check (for local dev)</FieldLabel>
                            <Switch
                              id="google_skip_nonce_check"
                              checked={config.auth.external.google.skip_nonce_check}
                              onCheckedChange={(checked) => updateConfig('auth.external.google.skip_nonce_check', checked)}
                            />
                          </Field>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Discord OAuth */}
                  {config.auth.external.discord && (
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <DiscordIcon className="h-5 w-5 text-[#5865F2]" />
                          <h5 className="font-medium">Discord</h5>
                        </div>
                        <Switch
                          checked={config.auth.external.discord.enabled}
                          onCheckedChange={(checked) => updateConfig('auth.external.discord.enabled', checked)}
                        />
                      </div>
                      {config.auth.external.discord.enabled && (
                        <div className="space-y-2">
                          <Field>
                            <FieldLabel htmlFor="discord_client_id">Client ID</FieldLabel>
                            <Input
                              id="discord_client_id"
                              value={config.auth.external.discord.client_id}
                              onChange={(e) => updateConfig('auth.external.discord.client_id', e.target.value)}
                            />
                          </Field>
                          <Field>
                            <FieldLabel htmlFor="discord_secret">Secret</FieldLabel>
                            <Input
                              id="discord_secret"
                              value={config.auth.external.discord.secret}
                              onChange={(e) => updateConfig('auth.external.discord.secret', e.target.value)}
                              placeholder="env(DISCORD_CLIENT_SECRET)"
                            />
                          </Field>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Facebook OAuth */}
                  {config.auth.external.facebook && (
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <FacebookIcon className="h-5 w-5 text-[#1877F2]" />
                          <h5 className="font-medium">Facebook</h5>
                        </div>
                        <Switch
                          checked={config.auth.external.facebook.enabled}
                          onCheckedChange={(checked) => updateConfig('auth.external.facebook.enabled', checked)}
                        />
                      </div>
                      {config.auth.external.facebook.enabled && (
                        <div className="space-y-2">
                          <Field>
                            <FieldLabel htmlFor="facebook_client_id">App ID</FieldLabel>
                            <Input
                              id="facebook_client_id"
                              value={config.auth.external.facebook.client_id}
                              onChange={(e) => updateConfig('auth.external.facebook.client_id', e.target.value)}
                            />
                          </Field>
                          <Field>
                            <FieldLabel htmlFor="facebook_secret">App Secret</FieldLabel>
                            <Input
                              id="facebook_secret"
                              value={config.auth.external.facebook.secret}
                              onChange={(e) => updateConfig('auth.external.facebook.secret', e.target.value)}
                              placeholder="env(FACEBOOK_CLIENT_SECRET)"
                            />
                          </Field>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Twitter OAuth */}
                  {config.auth.external.twitter && (
                    <div className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <TwitterIcon className="h-5 w-5" />
                          <h5 className="font-medium">Twitter / X</h5>
                        </div>
                        <Switch
                          checked={config.auth.external.twitter.enabled}
                          onCheckedChange={(checked) => updateConfig('auth.external.twitter.enabled', checked)}
                        />
                      </div>
                      {config.auth.external.twitter.enabled && (
                        <div className="space-y-2">
                          <Field>
                            <FieldLabel htmlFor="twitter_client_id">Client ID</FieldLabel>
                            <Input
                              id="twitter_client_id"
                              value={config.auth.external.twitter.client_id}
                              onChange={(e) => updateConfig('auth.external.twitter.client_id', e.target.value)}
                            />
                          </Field>
                          <Field>
                            <FieldLabel htmlFor="twitter_secret">Client Secret</FieldLabel>
                            <Input
                              id="twitter_secret"
                              value={config.auth.external.twitter.secret}
                              onChange={(e) => updateConfig('auth.external.twitter.secret', e.target.value)}
                              placeholder="env(TWITTER_CLIENT_SECRET)"
                            />
                          </Field>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Web3 Authentication</h4>
                <div className="space-y-2">
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="solana_enabled">Enable Solana Wallet</FieldLabel>
                    <Switch
                      id="solana_enabled"
                      checked={config.auth.web3.solana.enabled}
                      onCheckedChange={(checked) => updateConfig('auth.web3.solana.enabled', checked)}
                    />
                  </Field>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Third-Party Providers</h4>
                <div className="space-y-2">
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="firebase_enabled">Firebase Auth</FieldLabel>
                    <Switch
                      id="firebase_enabled"
                      checked={config.auth.third_party.firebase.enabled}
                      onCheckedChange={(checked) => updateConfig('auth.third_party.firebase.enabled', checked)}
                    />
                  </Field>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="auth0_enabled">Auth0</FieldLabel>
                    <Switch
                      id="auth0_enabled"
                      checked={config.auth.third_party.auth0.enabled}
                      onCheckedChange={(checked) => updateConfig('auth.third_party.auth0.enabled', checked)}
                    />
                  </Field>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="aws_cognito_enabled">AWS Cognito</FieldLabel>
                    <Switch
                      id="aws_cognito_enabled"
                      checked={config.auth.third_party.aws_cognito.enabled}
                      onCheckedChange={(checked) => updateConfig('auth.third_party.aws_cognito.enabled', checked)}
                    />
                  </Field>
                  <Field orientation="horizontal">
                    <FieldLabel htmlFor="clerk_enabled">Clerk</FieldLabel>
                    <Switch
                      id="clerk_enabled"
                      checked={config.auth.third_party.clerk.enabled}
                      onCheckedChange={(checked) => updateConfig('auth.third_party.clerk.enabled', checked)}
                    />
                  </Field>
                </div>
              </div>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>
    </div>
  )
}