"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"

import { useConfigStore } from "@/lib/config-store"

export function SmsTab() {
  const { config, updateConfig } = useConfigStore()
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>SMS Authentication</CardTitle>
          <CardDescription>
            Configure SMS-based authentication settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="sms_enable_signup">Enable SMS Signup</FieldLabel>
              <Switch
                id="sms_enable_signup"
                checked={config.auth.sms.enable_signup}
                onCheckedChange={(checked) => updateConfig('auth.sms.enable_signup', checked)}
              />
            </Field>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="sms_enable_confirmations">Enable SMS Confirmations</FieldLabel>
              <Switch
                id="sms_enable_confirmations"
                checked={config.auth.sms.enable_confirmations}
                onCheckedChange={(checked) => updateConfig('auth.sms.enable_confirmations', checked)}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="sms_template">SMS Template</FieldLabel>
              <Textarea
                id="sms_template"
                value={config.auth.sms.template}
                onChange={(e) => updateConfig('auth.sms.template', e.target.value)}
                placeholder="Your code is {{ .Code }}"
                rows={3}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="sms_max_frequency">Max Frequency</FieldLabel>
              <Input
                id="sms_max_frequency"
                value={config.auth.sms.max_frequency}
                onChange={(e) => updateConfig('auth.sms.max_frequency', e.target.value)}
                placeholder="5s"
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Twilio Configuration</CardTitle>
          <CardDescription>
            Configure Twilio SMS provider settings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="twilio_enabled">Enable Twilio</FieldLabel>
              <Switch
                id="twilio_enabled"
                checked={config.auth.sms_twilio.enabled}
                onCheckedChange={(checked) => updateConfig('auth.sms_twilio.enabled', checked)}
              />
            </Field>
            {config.auth.sms_twilio.enabled && (
              <>
                <Field>
                  <FieldLabel htmlFor="twilio_account_sid">Account SID</FieldLabel>
                  <Input
                    id="twilio_account_sid"
                    value={config.auth.sms_twilio.account_sid}
                    onChange={(e) => updateConfig('auth.sms_twilio.account_sid', e.target.value)}
                    placeholder="Your Twilio Account SID"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="twilio_message_service_sid">Message Service SID</FieldLabel>
                  <Input
                    id="twilio_message_service_sid"
                    value={config.auth.sms_twilio.message_service_sid}
                    onChange={(e) => updateConfig('auth.sms_twilio.message_service_sid', e.target.value)}
                    placeholder="Your Twilio Message Service SID"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="twilio_auth_token">Auth Token</FieldLabel>
                  <Input
                    id="twilio_auth_token"
                    type="password"
                    value={config.auth.sms_twilio.auth_token}
                    onChange={(e) => updateConfig('auth.sms_twilio.auth_token', e.target.value)}
                    placeholder="env(SUPABASE_AUTH_SMS_TWILIO_AUTH_TOKEN)"
                  />
                </Field>
              </>
            )}
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>SMS Test Configuration</CardTitle>
          <CardDescription>
            Configure test phone numbers and OTP codes for development
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="space-y-4">
              <div>
                <FieldLabel>Test OTP Numbers</FieldLabel>
                <div className="space-y-2 mt-2">
                  {config.auth.sms.test_otp && Object.entries(config.auth.sms.test_otp).map(([phone, otp], index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={phone}
                        onChange={(e) => {
                          const newTestOtp = { ...config.auth.sms.test_otp }
                          delete newTestOtp[phone]
                          newTestOtp[e.target.value] = otp
                          updateConfig('auth.sms.test_otp', newTestOtp)
                        }}
                        placeholder="+1234567890"
                        className="flex-1"
                      />
                      <Input
                        value={otp as string}
                        onChange={(e) => {
                          const newTestOtp = { ...config.auth.sms.test_otp }
                          newTestOtp[phone] = e.target.value
                          updateConfig('auth.sms.test_otp', newTestOtp)
                        }}
                        placeholder="123456"
                        className="w-24"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const newTestOtp = { ...config.auth.sms.test_otp }
                          delete newTestOtp[phone]
                          updateConfig('auth.sms.test_otp', newTestOtp)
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
                      const newTestOtp = { ...config.auth.sms.test_otp, '+1234567890': '123456' }
                      updateConfig('auth.sms.test_otp', newTestOtp)
                    }}
                  >
                    Add Test Number
                  </Button>
                </div>
              </div>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Additional SMS Providers</CardTitle>
          <CardDescription>
            Configure alternative SMS providers beyond Twilio
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="space-y-6">
              {/* MessageBird */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-medium">MessageBird</h5>
                  <Switch
                    checked={config.auth.sms_messagebird?.enabled || false}
                    onCheckedChange={(checked) => updateConfig('auth.sms_messagebird.enabled', checked)}
                  />
                </div>
                {config.auth.sms_messagebird?.enabled && (
                  <div className="space-y-2">
                    <Field>
                      <FieldLabel htmlFor="messagebird_access_key">Access Key</FieldLabel>
                      <Input
                        id="messagebird_access_key"
                        value={config.auth.sms_messagebird.access_key}
                        onChange={(e) => updateConfig('auth.sms_messagebird.access_key', e.target.value)}
                        placeholder="env(MESSAGEBIRD_ACCESS_KEY)"
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="messagebird_originator">Originator</FieldLabel>
                      <Input
                        id="messagebird_originator"
                        value={config.auth.sms_messagebird.originator}
                        onChange={(e) => updateConfig('auth.sms_messagebird.originator', e.target.value)}
                        placeholder="YourApp"
                      />
                    </Field>
                  </div>
                )}
              </div>

              {/* TextLocal */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-medium">TextLocal</h5>
                  <Switch
                    checked={config.auth.sms_textlocal?.enabled || false}
                    onCheckedChange={(checked) => updateConfig('auth.sms_textlocal.enabled', checked)}
                  />
                </div>
                {config.auth.sms_textlocal?.enabled && (
                  <div className="space-y-2">
                    <Field>
                      <FieldLabel htmlFor="textlocal_api_key">API Key</FieldLabel>
                      <Input
                        id="textlocal_api_key"
                        value={config.auth.sms_textlocal.api_key}
                        onChange={(e) => updateConfig('auth.sms_textlocal.api_key', e.target.value)}
                        placeholder="env(TEXTLOCAL_API_KEY)"
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="textlocal_sender">Sender</FieldLabel>
                      <Input
                        id="textlocal_sender"
                        value={config.auth.sms_textlocal.sender}
                        onChange={(e) => updateConfig('auth.sms_textlocal.sender', e.target.value)}
                        placeholder="YourApp"
                      />
                    </Field>
                  </div>
                )}
              </div>

              {/* Vonage */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-medium">Vonage (Nexmo)</h5>
                  <Switch
                    checked={config.auth.sms_vonage?.enabled || false}
                    onCheckedChange={(checked) => updateConfig('auth.sms_vonage.enabled', checked)}
                  />
                </div>
                {config.auth.sms_vonage?.enabled && (
                  <div className="space-y-2">
                    <Field>
                      <FieldLabel htmlFor="vonage_api_key">API Key</FieldLabel>
                      <Input
                        id="vonage_api_key"
                        value={config.auth.sms_vonage.api_key}
                        onChange={(e) => updateConfig('auth.sms_vonage.api_key', e.target.value)}
                        placeholder="env(VONAGE_API_KEY)"
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="vonage_api_secret">API Secret</FieldLabel>
                      <Input
                        id="vonage_api_secret"
                        value={config.auth.sms_vonage.api_secret}
                        onChange={(e) => updateConfig('auth.sms_vonage.api_secret', e.target.value)}
                        placeholder="env(VONAGE_API_SECRET)"
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="vonage_from">From Number</FieldLabel>
                      <Input
                        id="vonage_from"
                        value={config.auth.sms_vonage.from}
                        onChange={(e) => updateConfig('auth.sms_vonage.from', e.target.value)}
                        placeholder="YourApp"
                      />
                    </Field>
                  </div>
                )}
              </div>

              {/* Twilio Verify */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-medium">Twilio Verify</h5>
                  <Switch
                    checked={config.auth.sms_twilio_verify?.enabled || false}
                    onCheckedChange={(checked) => updateConfig('auth.sms_twilio_verify.enabled', checked)}
                  />
                </div>
                {config.auth.sms_twilio_verify?.enabled && (
                  <div className="space-y-2">
                    <Field>
                      <FieldLabel htmlFor="twilio_verify_account_sid">Account SID</FieldLabel>
                      <Input
                        id="twilio_verify_account_sid"
                        value={config.auth.sms_twilio_verify.account_sid}
                        onChange={(e) => updateConfig('auth.sms_twilio_verify.account_sid', e.target.value)}
                        placeholder="ACtest123456789"
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="twilio_verify_auth_token">Auth Token</FieldLabel>
                      <Input
                        id="twilio_verify_auth_token"
                        value={config.auth.sms_twilio_verify.auth_token}
                        onChange={(e) => updateConfig('auth.sms_twilio_verify.auth_token', e.target.value)}
                        placeholder="env(TWILIO_VERIFY_AUTH_TOKEN)"
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="twilio_verify_service_sid">Service SID</FieldLabel>
                      <Input
                        id="twilio_verify_service_sid"
                        value={config.auth.sms_twilio_verify.service_sid}
                        onChange={(e) => updateConfig('auth.sms_twilio_verify.service_sid', e.target.value)}
                        placeholder="VAtest123456789"
                      />
                    </Field>
                  </div>
                )}
              </div>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>
    </div>
  )
}