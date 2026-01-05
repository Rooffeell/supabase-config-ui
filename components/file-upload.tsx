"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { UploadIcon } from "lucide-react"

interface FileUploadProps {
  onFileLoad: (content: string) => void
  accept?: string
  className?: string
}

export function FileUpload({ onFileLoad, accept = ".toml", className }: FileUploadProps) {
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const content = e.target?.result as string
        onFileLoad(content)
      }
      reader.readAsText(file)
    }
  }

  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <>
      <Input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />
      <Button
        variant="outline"
        size="sm"
        onClick={handleButtonClick}
        className={className}
      >
        <UploadIcon className="h-4 w-4 mr-2" />
        Import TOML
      </Button>
    </>
  )
}