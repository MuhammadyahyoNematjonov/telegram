"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Settings, Archive, Pin, Menu } from "lucide-react"
import { cn } from "@/lib/utils"

interface Chat {
  id: string
  name: string
  lastMessage: string
  time: string
  unread: number
  avatar: string
  online: boolean
  pinned: boolean
  type: "private" | "group" | "channel"
}

const mockChats: Chat[] = [
  {
    id: "1",
    name: "Akmal Karimov",
    lastMessage: "Salom, qalaysiz?",
    time: "14:30",
    unread: 2,
    avatar: "/uzbek-man.jpg",
    online: true,
    pinned: true,
    type: "private",
  },
  {
    id: "2",
    name: "IT Dasturchilar",
    lastMessage: "Yangi loyiha haqida gaplashamiz",
    time: "13:45",
    unread: 5,
    avatar: "/programming-group.jpg",
    online: false,
    pinned: true,
    type: "group",
  },
  {
    id: "3",
    name: "Uzbekiston Yangiliklari",
    lastMessage: "Bugungi eng muhim yangiliklar",
    time: "12:20",
    unread: 0,
    avatar: "/news-channel.png",
    online: false,
    pinned: false,
    type: "channel",
  },
  {
    id: "4",
    name: "Dilnoza Rahimova",
    lastMessage: "Rahmat, juda yaxshi bo'ldi!",
    time: "11:15",
    unread: 0,
    avatar: "/uzbek-woman.jpg",
    online: false,
    pinned: false,
    type: "private",
  },
]

interface ChatSidebarProps {
  selectedChat: string | null
  onSelectChat: (chatId: string) => void
}

export function ChatSidebar({ selectedChat, onSelectChat }: ChatSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState<"all" | "groups" | "channels">("all")

  const filteredChats = mockChats.filter((chat) => {
    const matchesSearch = chat.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "groups" && chat.type === "group") ||
      (activeTab === "channels" && chat.type === "channel")
    return matchesSearch && matchesTab
  })

  const pinnedChats = filteredChats.filter((chat) => chat.pinned)
  const regularChats = filteredChats.filter((chat) => !chat.pinned)

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
       <div className="flex items-center justify-between mb-4">
  <div className="flex items-center gap-2">
    <Menu className="h-5 w-5 cursor-pointer" />
    <h1 className="text-xl font-semibold text-foreground">Chatlar</h1>
  </div>
  <div className="flex gap-2">
    <Button variant="ghost" size="sm">
      <Archive className="h-4 w-4" />
    </Button>
  </div>
</div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-input border-border"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-1">
          <Button
            variant={activeTab === "all" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("all")}
            className="flex-1"
          >
            Barchasi
          </Button>
          <Button
            variant={activeTab === "groups" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("groups")}
            className="flex-1"
          >
            Guruhlar
          </Button>
          <Button
            variant={activeTab === "channels" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("channels")}
            className="flex-1"
          >
            Kanallar
          </Button>
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {/* Pinned Chats */}
        {pinnedChats.length > 0 && (
          <div className="p-2">
            <div className="flex items-center gap-2 px-2 py-1 text-xs font-medium text-muted-foreground">
              <Pin className="h-3 w-3" />
              Mahkamlangan
            </div>
            {pinnedChats.map((chat) => (
              <ChatItem
                key={chat.id}
                chat={chat}
                isSelected={selectedChat === chat.id}
                onClick={() => onSelectChat(chat.id)}
              />
            ))}
          </div>
        )}

        {/* Regular Chats */}
        <div className="p-2">
          {regularChats.map((chat) => (
            <ChatItem
              key={chat.id}
              chat={chat}
              isSelected={selectedChat === chat.id}
              onClick={() => onSelectChat(chat.id)}
            />
          ))}
        </div>
      </div>

      {/* New Chat Button */}
      <div className="p-4 border-t border-border">
        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="h-4 w-4 mr-2" />
          Yangi chat
        </Button>
      </div>
    </div>
  )
}

interface ChatItemProps {
  chat: Chat
  isSelected: boolean
  onClick: () => void
}

function ChatItem({ chat, isSelected, onClick }: ChatItemProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors hover:bg-accent",
        isSelected && "bg-accent",
      )}
      onClick={onClick}
    >
      <div className="relative">
        <Avatar className="h-12 w-12">
          <AvatarImage src={chat.avatar || "/placeholder.svg"} alt={chat.name} />
          <AvatarFallback>{chat.name.charAt(0)}</AvatarFallback>
        </Avatar>
        {chat.online && (
          <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-primary rounded-full border-2 border-background" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-medium text-foreground truncate">{chat.name}</h3>
          <span className="text-xs text-muted-foreground">{chat.time}</span>
        </div>
        <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
      </div>

      <div className="flex flex-col items-end gap-1">
        {chat.pinned && <Pin className="h-3 w-3 text-muted-foreground" />}
        {chat.unread > 0 && (
          <Badge variant="default" className="bg-primary text-primary-foreground">
            {chat.unread}
          </Badge>
        )}
      </div>
    </div>
  )
}
