"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { CopyIcon, DownloadIcon, CheckIcon } from "lucide-react"

interface ConfigExportModalProps {
  isOpen: boolean
  onClose: () => void
  configContent: string
}

export function ConfigExportModal({ isOpen, onClose, configContent }: ConfigExportModalProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(configContent)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy to clipboard:', error)
    }
  }

  const handleDownload = () => {
    const blob = new Blob([configContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'config.toml'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Export Configuration</DialogTitle>
          <DialogDescription>
            Copy the configuration to your clipboard or download it as a TOML file.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 min-h-0 flex flex-col gap-4">
          <Textarea
            value={configContent}
            readOnly
            className="flex-1 min-h-[400px] font-mono text-sm resize-none"
            placeholder="Configuration will appear here..."
          />
          
          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              onClick={handleCopy}
              className="flex items-center gap-2 btn-outline-gradient"
            >
              {copied ? (
                <>
                  <CheckIcon className="h-4 w-4" />
                  Copied!
                </>
              ) : (
                <>
                  <CopyIcon className="h-4 w-4" />
                  Copy to Clipboard
                </>
              )}
            </Button>
            <Button
              onClick={handleDownload}
              className="flex items-center gap-2 btn-primary-gradient"
            >
              <DownloadIcon className="h-4 w-4" />
              Download TOML
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}