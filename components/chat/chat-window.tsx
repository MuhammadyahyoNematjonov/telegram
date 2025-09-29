"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, Paperclip, Smile, Mic, Phone, Video, MoreVertical } from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  text: string
  sender: "me" | "other"
  time: string
  status: "sending" | "sent" | "delivered" | "read"
  type: "text" | "image" | "file" | "voice"
  replyTo?: string
}

const mockMessages: Message[] = [
  {
    id: "1",
    text: "Salom! Qalaysiz?",
    sender: "other",
    time: "14:25",
    status: "read",
    type: "text",
  },
  {
    id: "2",
    text: "Salom! Yaxshi, rahmat. Siz-chi?",
    sender: "me",
    time: "14:26",
    status: "read",
    type: "text",
  },
  {
    id: "3",
    text: "Men ham yaxshi. Bugun loyiha ustida ishlayapmiz",
    sender: "other",
    time: "14:27",
    status: "read",
    type: "text",
  },
  {
    id: "4",
    text: "Ajoyib! Qanday loyiha?",
    sender: "me",
    time: "14:28",
    status: "delivered",
    type: "text",
  },
  {
    id: "5",
    text: "Telegram kabi messaging ilovasi yaratyapmiz",
    sender: "other",
    time: "14:30",
    status: "sent",
    type: "text",
  },
]

interface ChatWindowProps {
  chatId: string
  onShowProfile: () => void
}

export function ChatWindow({ chatId, onShowProfile }: ChatWindowProps) {
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState(mockMessages)
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!message.trim()) return

    const newMessage: Message = {
      id: Date.now().toString(),
      text: message,
      sender: "me",
      time: new Date().toLocaleTimeString("uz-UZ", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "sending",
      type: "text",
    }

    setMessages((prev) => [...prev, newMessage])
    setMessage("")

    // Simulate message status updates
    setTimeout(() => {
      setMessages((prev) => prev.map((msg) => (msg.id === newMessage.id ? { ...msg, status: "sent" as const } : msg)))
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-card">
        <div className="flex items-center gap-3 cursor-pointer" onClick={onShowProfile}>
          <Avatar className="h-10 w-10">
            <AvatarImage src="/uzbek-man.jpg" />
            <AvatarFallback>AK</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-semibold text-foreground">Akmal Karimov</h2>
            <p className="text-sm text-muted-foreground">{isTyping ? "yozmoqda..." : "oxirgi marta 5 daqiqa oldin"}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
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
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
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
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Xabar yozing..."
              className="pr-10 bg-input border-border"
              multiline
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
  message: Message
}

function MessageBubble({ message }: MessageBubbleProps) {
  const isMe = message.sender === "me"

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
              isMe ? "text-primary-foreground/70" : "text-muted-foreground",
            )}
          >
            <span>{message.time}</span>
            {isMe && (
              <div className="flex">
                {message.status === "sending" && "⏳"}
                {message.status === "sent" && "✓"}
                {message.status === "delivered" && "✓✓"}
                {message.status === "read" && "✓✓"}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
