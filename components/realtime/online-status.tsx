"use client"

import { cn } from "@/lib/utils"

interface OnlineStatusProps {
  isOnline: boolean
  lastSeen?: Date
  className?: string
  showText?: boolean
}

export function OnlineStatus({ isOnline, lastSeen, className, showText = false }: OnlineStatusProps) {
  const getLastSeenText = () => {
    if (isOnline) return "onlayn"
    if (!lastSeen) return "noma'lum"

    const now = new Date()
    const diff = now.getTime() - lastSeen.getTime()
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (minutes < 1) return "hozirgina"
    if (minutes < 60) return `${minutes} daqiqa oldin`
    if (hours < 24) return `${hours} soat oldin`
    return `${days} kun oldin`
  }

  if (showText) {
    return (
      <span className={cn("text-sm", isOnline ? "text-primary" : "text-muted-foreground", className)}>
        {getLastSeenText()}
      </span>
    )
  }

  return (
    <div
      className={cn(
        "h-3 w-3 rounded-full border-2 border-background",
        isOnline ? "bg-primary" : "bg-muted-foreground",
        className,
      )}
    />
  )
}
