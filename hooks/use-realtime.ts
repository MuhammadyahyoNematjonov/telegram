"use client"

import { useState, useEffect, useCallback } from "react"

export interface User {
  id: string
  name: string
  avatar: string
  isOnline: boolean
  lastSeen: Date
  isTyping: boolean
}

export interface Message {
  id: string
  text: string
  sender: string
  chatId: string
  timestamp: Date
  status: "sending" | "sent" | "delivered" | "read"
  type: "text" | "image" | "file" | "voice"
}

export interface TypingIndicator {
  userId: string
  chatId: string
  isTyping: boolean
}

// Simulate WebSocket connection
class MockWebSocket {
  private listeners: { [key: string]: Function[] } = {}
  private isConnected = false

  connect() {
    this.isConnected = true
    setTimeout(() => {
      this.emit("connected", {})
    }, 100)
  }

  disconnect() {
    this.isConnected = false
    this.emit("disconnected", {})
  }

  on(event: string, callback: Function) {
    if (!this.listeners[event]) {
      this.listeners[event] = []
    }
    this.listeners[event].push(callback)
  }

  off(event: string, callback: Function) {
    if (this.listeners[event]) {
      this.listeners[event] = this.listeners[event].filter((cb) => cb !== callback)
    }
  }

  emit(event: string, data: any) {
    if (this.listeners[event]) {
      this.listeners[event].forEach((callback) => callback(data))
    }
  }

  send(event: string, data: any) {
    if (!this.isConnected) return

    // Simulate server responses
    setTimeout(() => {
      switch (event) {
        case "typing_start":
          this.emit("user_typing", { userId: data.userId, chatId: data.chatId, isTyping: true })
          break
        case "typing_stop":
          this.emit("user_typing", { userId: data.userId, chatId: data.chatId, isTyping: false })
          break
        case "send_message":
          this.emit("message_sent", { ...data, status: "sent" })
          setTimeout(() => {
            this.emit("message_delivered", { messageId: data.id, status: "delivered" })
          }, 1000)
          setTimeout(() => {
            this.emit("message_read", { messageId: data.id, status: "read" })
          }, 2000)
          break
        case "user_online":
          this.emit("user_status", { userId: data.userId, isOnline: true, lastSeen: new Date() })
          break
        case "user_offline":
          this.emit("user_status", { userId: data.userId, isOnline: false, lastSeen: new Date() })
          break
      }
    }, 100)
  }
}

const mockWs = new MockWebSocket()

export function useRealtime() {
  const [isConnected, setIsConnected] = useState(false)
  const [users, setUsers] = useState<{ [key: string]: User }>({})
  const [messages, setMessages] = useState<{ [key: string]: Message[] }>({})
  const [typingUsers, setTypingUsers] = useState<{ [key: string]: string[] }>({})

  useEffect(() => {
    mockWs.connect()

    const handleConnected = () => {
      setIsConnected(true)
    }

    const handleDisconnected = () => {
      setIsConnected(false)
    }

    const handleUserTyping = (data: { userId: string; chatId: string; isTyping: boolean }) => {
      setTypingUsers((prev) => {
        const chatTyping = prev[data.chatId] || []
        if (data.isTyping) {
          return {
            ...prev,
            [data.chatId]: [...chatTyping.filter((id) => id !== data.userId), data.userId],
          }
        } else {
          return {
            ...prev,
            [data.chatId]: chatTyping.filter((id) => id !== data.userId),
          }
        }
      })
    }

    const handleUserStatus = (data: { userId: string; isOnline: boolean; lastSeen: Date }) => {
      setUsers((prev) => ({
        ...prev,
        [data.userId]: {
          ...prev[data.userId],
          isOnline: data.isOnline,
          lastSeen: data.lastSeen,
        },
      }))
    }

    const handleMessageSent = (message: Message) => {
      setMessages((prev) => ({
        ...prev,
        [message.chatId]: [...(prev[message.chatId] || []), message],
      }))
    }

    const handleMessageDelivered = (data: { messageId: string; status: string }) => {
      setMessages((prev) => {
        const updated = { ...prev }
        Object.keys(updated).forEach((chatId) => {
          updated[chatId] = updated[chatId].map((msg) =>
            msg.id === data.messageId ? { ...msg, status: data.status as any } : msg,
          )
        })
        return updated
      })
    }

    const handleMessageRead = (data: { messageId: string; status: string }) => {
      setMessages((prev) => {
        const updated = { ...prev }
        Object.keys(updated).forEach((chatId) => {
          updated[chatId] = updated[chatId].map((msg) =>
            msg.id === data.messageId ? { ...msg, status: data.status as any } : msg,
          )
        })
        return updated
      })
    }

    mockWs.on("connected", handleConnected)
    mockWs.on("disconnected", handleDisconnected)
    mockWs.on("user_typing", handleUserTyping)
    mockWs.on("user_status", handleUserStatus)
    mockWs.on("message_sent", handleMessageSent)
    mockWs.on("message_delivered", handleMessageDelivered)
    mockWs.on("message_read", handleMessageRead)

    return () => {
      mockWs.off("connected", handleConnected)
      mockWs.off("disconnected", handleDisconnected)
      mockWs.off("user_typing", handleUserTyping)
      mockWs.off("user_status", handleUserStatus)
      mockWs.off("message_sent", handleMessageSent)
      mockWs.off("message_delivered", handleMessageDelivered)
      mockWs.off("message_read", handleMessageRead)
      mockWs.disconnect()
    }
  }, [])

  const sendMessage = useCallback((chatId: string, text: string, sender: string) => {
    const message: Message = {
      id: Date.now().toString(),
      text,
      sender,
      chatId,
      timestamp: new Date(),
      status: "sending",
      type: "text",
    }

    setMessages((prev) => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), message],
    }))

    mockWs.send("send_message", message)
    return message
  }, [])

  const startTyping = useCallback((userId: string, chatId: string) => {
    mockWs.send("typing_start", { userId, chatId })
  }, [])

  const stopTyping = useCallback((userId: string, chatId: string) => {
    mockWs.send("typing_stop", { userId, chatId })
  }, [])

  const setUserOnline = useCallback((userId: string) => {
    mockWs.send("user_online", { userId })
  }, [])

  const setUserOffline = useCallback((userId: string) => {
    mockWs.send("user_offline", { userId })
  }, [])

  return {
    isConnected,
    users,
    messages,
    typingUsers,
    sendMessage,
    startTyping,
    stopTyping,
    setUserOnline,
    setUserOffline,
  }
}
