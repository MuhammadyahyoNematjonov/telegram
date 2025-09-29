"use client"

import { useState } from "react"
import { ChatSidebar } from "./chat-sidebar"
import { EnhancedChatWindow } from "./enhanced-chat-window"
import { UserProfile } from "./user-profile"
import { NotificationManager } from "@/components/realtime/notification-manager"

export function EnhancedChatLayout() {
  const [selectedChat, setSelectedChat] = useState<string | null>("1")
  const [showProfile, setShowProfile] = useState(false)

  return (
    <>
      <div className="flex h-screen bg-background">
        {/* Chat Sidebar */}
        <div className="w-80 border-r border-border bg-card">
          <ChatSidebar selectedChat={selectedChat} onSelectChat={setSelectedChat} />
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedChat ? (
            <EnhancedChatWindow chatId={selectedChat} onShowProfile={() => setShowProfile(true)} />
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-foreground mb-2">TelegramUZ ga xush kelibsiz</h2>
                <p className="text-muted-foreground">Suhbatni boshlash uchun chap tarafdan chat tanlang</p>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Panel */}
        {showProfile && (
          <div className="w-80 border-l border-border bg-card">
            <UserProfile onClose={() => setShowProfile(false)} />
          </div>
        )}
      </div>

      <NotificationManager />
    </>
  )
}
