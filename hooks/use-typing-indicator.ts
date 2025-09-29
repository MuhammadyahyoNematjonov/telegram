"use client"

import { useState, useEffect, useCallback } from "react"

export function useTypingIndicator(
  onStartTyping: (userId: string, chatId: string) => void,
  onStopTyping: (userId: string, chatId: string) => void,
  userId: string,
  chatId: string,
) {
  const [isTyping, setIsTyping] = useState(false)
  const [typingTimeout, setTypingTimeout] = useState<NodeJS.Timeout | null>(null)

  const handleTyping = useCallback(() => {
    if (!isTyping) {
      setIsTyping(true)
      onStartTyping(userId, chatId)
    }

    // Clear existing timeout
    if (typingTimeout) {
      clearTimeout(typingTimeout)
    }

    // Set new timeout to stop typing after 3 seconds of inactivity
    const timeout = setTimeout(() => {
      setIsTyping(false)
      onStopTyping(userId, chatId)
    }, 3000)

    setTypingTimeout(timeout)
  }, [isTyping, typingTimeout, onStartTyping, onStopTyping, userId, chatId])

  const stopTypingManually = useCallback(() => {
    if (isTyping) {
      setIsTyping(false)
      onStopTyping(userId, chatId)
      if (typingTimeout) {
        clearTimeout(typingTimeout)
        setTypingTimeout(null)
      }
    }
  }, [isTyping, typingTimeout, onStopTyping, userId, chatId])

  useEffect(() => {
    return () => {
      if (typingTimeout) {
        clearTimeout(typingTimeout)
      }
    }
  }, [typingTimeout])

  return {
    handleTyping,
    stopTypingManually,
    isTyping,
  }
}
