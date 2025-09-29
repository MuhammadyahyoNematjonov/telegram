"use client"

import { Check, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

interface MessageStatusProps {
  status: "sending" | "sent" | "delivered" | "read"
  className?: string
}

export function MessageStatus({ status, className }: MessageStatusProps) {
  const getStatusIcon = () => {
    switch (status) {
      case "sending":
        return <Clock className="h-3 w-3 text-muted-foreground animate-pulse" />
      case "sent":
        return <Check className="h-3 w-3 text-muted-foreground" />
      case "delivered":
        return (
          <div className="flex">
            <Check className="h-3 w-3 text-muted-foreground -mr-1" />
            <Check className="h-3 w-3 text-muted-foreground" />
          </div>
        )
      case "read":
        return (
          <div className="flex">
            <Check className="h-3 w-3 text-primary -mr-1" />
            <Check className="h-3 w-3 text-primary" />
          </div>
        )
      default:
        return null
    }
  }

  return <div className={cn("flex items-center", className)}>{getStatusIcon()}</div>
}
