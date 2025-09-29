"use client"

import { useEffect, useState } from "react"

interface TypingIndicatorProps {
  typingUsers: string[]
  userNames: { [key: string]: string }
}

export function TypingIndicator({ typingUsers, userNames }: TypingIndicatorProps) {
  const [dots, setDots] = useState("...")

  useEffect(() => {
    if (typingUsers.length === 0) return

    const interval = setInterval(() => {
      setDots((prev) => {
        if (prev === "...") return "."
        if (prev === ".") return ".."
        return "..."
      })
    }, 500)

    return () => clearInterval(interval)
  }, [typingUsers.length])

  if (typingUsers.length === 0) return null

  const getTypingText = () => {
    if (typingUsers.length === 1) {
      const userName = userNames[typingUsers[0]] || "Foydalanuvchi"
      return `${userName} yozmoqda${dots}`
    } else if (typingUsers.length === 2) {
      const user1 = userNames[typingUsers[0]] || "Foydalanuvchi"
      const user2 = userNames[typingUsers[1]] || "Foydalanuvchi"
      return `${user1} va ${user2} yozmoqda${dots}`
    } else {
      return `${typingUsers.length} kishi yozmoqda${dots}`
    }
  }

  return <div className="px-4 py-2 text-sm text-muted-foreground italic">{getTypingText()}</div>
}
