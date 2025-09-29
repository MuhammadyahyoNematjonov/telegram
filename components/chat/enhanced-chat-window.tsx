"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, Paperclip, Smile, Mic, Phone, Video, MoreVertical } from "lucide-react"
import { cn } from "@/lib/utils"
import { useRealtime } from "@/hooks/use-realtime"
import { useTypingIndicator } from "@/hooks/use-typing-indicator"
import { TypingIndicator } from "@/components/realtime/typing-indicator"
import { OnlineStatus } from "@/components/realtime/online-status"
import { MessageStatus } from "@/components/realtime/message-status"
import { NotificationService } from "@/components/realtime/notification-manager"

interface EnhancedChatWindowProps {
  chatId: string
  onShowProfile: () => void
}

export function EnhancedChatWindow({ chatId, onShowProfile }: EnhancedChatWindowProps) {
  const [message, setMessage] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const currentUserId = "me"

  const { isConnected, messages, typingUsers, sendMessage, startTyping, stopTyping } = useRealtime()

  const { handleTyping, stopTypingManually } = useTypingIndicator(startTyping, stopTyping, currentUserId, chatId)

  const chatMessages = messages[chatId] || []
  const chatTypingUsers = typingUsers[chatId] || []

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [chatMessages, chatTypingUsers])

  useEffect(() => {
    const latestMessage = chatMessages[chatMessages.length - 1]
    if (latestMessage && latestMessage.sender !== currentUserId) {
      NotificationService.showMessage("Akmal Karimov", latestMessage.text, "/uzbek-man.jpg", () => {
        // Focus on chat
      })
    }
  }, [chatMessages, currentUserId])

  const handleSendMessage = () => {
    if (!message.trim()) return

    sendMessage(chatId, message, currentUserId)
    setMessage("")
    stopTypingManually()
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(e.target.value)
    handleTyping()
  }

  // Mock user names for typing indicator
  const userNames = {
    other: "Akmal Karimov",
    me: "Siz",
  }

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-card">
        <div className="flex items-center gap-3 cursor-pointer" onClick={onShowProfile}>
          <div className="relative">
            <Avatar className="h-10 w-10">
              <AvatarImage src="/uzbek-man.jpg" />
              <AvatarFallback>AK</AvatarFallback>
            </Avatar>
            <OnlineStatus isOnline={true} className="absolute -bottom-1 -right-1" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">Akmal Karimov</h2>
            <OnlineStatus isOnline={true} lastSeen={new Date(Date.now() - 5 * 60 * 1000)} showText />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className={cn("h-2 w-2 rounded-full", isConnected ? "bg-primary" : "bg-destructive")} />
          <Button variant="ghost" size="sm">
            <Phone className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Video className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatMessages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} currentUserId={currentUserId} />
        ))}

        <TypingIndicator typingUsers={chatTypingUsers.filter((id) => id !== currentUserId)} userNames={userNames} />

        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-border bg-card">
        <div className="flex items-end gap-2">
          <Button variant="ghost" size="sm">
            <Paperclip className="h-4 w-4" />
          </Button>

          <div className="flex-1 relative">
            <Input
              value={message}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              placeholder="Xabar yozing..."
              className="pr-10 bg-input border-border"
            />
            <Button variant="ghost" size="sm" className="absolute right-2 top-1/2 transform -translate-y-1/2">
              <Smile className="h-4 w-4" />
            </Button>
          </div>

          {message.trim() ? (
            <Button onClick={handleSendMessage} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Send className="h-4 w-4" />
            </Button>
          ) : (
            <Button variant="ghost" size="sm">
              <Mic className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

interface MessageBubbleProps {
  message: any
  currentUserId: string
}

function MessageBubble({ message, currentUserId }: MessageBubbleProps) {
  const isMe = message.sender === currentUserId

  return (
    <div className={cn("flex", isMe ? "justify-end" : "justify-start")}>
      <div className={cn("flex gap-2 max-w-[70%]", isMe && "flex-row-reverse")}>
        {!isMe && (
          <Avatar className="h-8 w-8">
            <AvatarImage src="/uzbek-man.jpg" />
            <AvatarFallback>AK</AvatarFallback>
          </Avatar>
        )}

        <div
          className={cn(
            "rounded-2xl px-4 py-2 max-w-full break-words",
            isMe ? "bg-primary text-primary-foreground rounded-br-md" : "bg-muted text-foreground rounded-bl-md",
          )}
        >
          <p className="text-sm">{message.text}</p>
          <div
            className={cn(
              "flex items-center gap-1 mt-1 text-xs",
              isMe ? "text-primary-foreground/70 justify-end" : "text-muted-foreground",
            )}
          >
            <span>
              {message.timestamp.toLocaleTimeString("uz-UZ", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
            {isMe && <MessageStatus status={message.status} />}
          </div>
        </div>
      </div>
    </div>
  )
}
