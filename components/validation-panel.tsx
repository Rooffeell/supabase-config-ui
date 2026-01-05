"use client"

import * as React from "react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { AlertTriangleIcon, XCircleIcon, ChevronDownIcon, ChevronRightIcon } from "lucide-react"
import { ValidationError, getValidationSummary } from "@/lib/config-validation"

interface ValidationPanelProps {
  errors: ValidationError[]
  className?: string
}

export function ValidationPanel({ errors, className }: ValidationPanelProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const summary = getValidationSummary(errors)

  if (errors.length === 0) {
    return null
  }

  const errorsBySeverity = {
    error: errors.filter(e => e.severity === 'error'),
    warning: errors.filter(e => e.severity === 'warning')
  }

  return (
    <Card className={className}>
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {isOpen ? (
                    <ChevronDownIcon className="h-4 w-4" />
                  ) : (
                    <ChevronRightIcon className="h-4 w-4" />
                  )}
                  <CardTitle className="text-base">Configuration Validation</CardTitle>
                </div>
                <div className="flex items-center gap-2">
                  {summary.errorCount > 0 && (
                    <Badge variant="destructive" className="flex items-center gap-1">
                      <XCircleIcon className="h-3 w-3" />
                      {summary.errorCount} error{summary.errorCount !== 1 ? 's' : ''}
                    </Badge>
                  )}
                  {summary.warningCount > 0 && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <AlertTriangleIcon className="h-3 w-3" />
                      {summary.warningCount} warning{summary.warningCount !== 1 ? 's' : ''}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <CardDescription>
              {summary.isValid 
                ? "Configuration has warnings but no critical errors"
                : "Configuration has issues that need to be addressed"
              }
            </CardDescription>
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="space-y-4">
            {errorsBySeverity.error.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-medium text-destructive flex items-center gap-2">
                  <XCircleIcon className="h-4 w-4" />
                  Errors ({errorsBySeverity.error.length})
                </h4>
                <div className="space-y-2">
                  {errorsBySeverity.error.map((error, index) => (
                    <Alert key={index} variant="destructive">
                      <AlertDescription>
                        <div className="flex flex-col gap-1">
                          <span className="font-medium">{error.path}</span>
                          <span>{error.message}</span>
                        </div>
                      </AlertDescription>
                    </Alert>
                  ))}
                </div>
              </div>
            )}

            {errorsBySeverity.warning.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-medium text-yellow-600 flex items-center gap-2">
                  <AlertTriangleIcon className="h-4 w-4" />
                  Warnings ({errorsBySeverity.warning.length})
                </h4>
                <div className="space-y-2">
                  {errorsBySeverity.warning.map((error, index) => (
                    <Alert key={index}>
                      <AlertTriangleIcon className="h-4 w-4" />
                      <AlertDescription>
                        <div className="flex flex-col gap-1">
                          <span className="font-medium">{error.path}</span>
                          <span>{error.message}</span>
                        </div>
                      </AlertDescription>
                    </Alert>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  )
}