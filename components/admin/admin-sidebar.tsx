"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { LayoutDashboard, Users, Shield, BarChart3, Settings, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"

type AdminTab = "dashboard" | "users" | "moderation" | "analytics" | "settings"

interface AdminSidebarProps {
  activeTab: AdminTab
  onTabChange: (tab: AdminTab) => void
}

const adminItems = [
  {
    id: "dashboard" as const,
    label: "Boshqaruv paneli",
    icon: LayoutDashboard,
    description: "Umumiy ko'rinish",
  },
  {
    id: "users" as const,
    label: "Foydalanuvchilar",
    icon: Users,
    description: "Foydalanuvchilarni boshqarish",
    badge: "1,234",
  },
  {
    id: "moderation" as const,
    label: "Moderatsiya",
    icon: Shield,
    description: "Chat va xabar nazorati",
    badge: "12",
  },
  {
    id: "analytics" as const,
    label: "Statistika",
    icon: BarChart3,
    description: "Hisobotlar va tahlil",
  },
  {
    id: "settings" as const,
    label: "Tizim sozlamalari",
    icon: Settings,
    description: "Umumiy sozlamalar",
  },
]

export function AdminSidebar({ activeTab, onTabChange }: AdminSidebarProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">A</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Admin Panel</h1>
            <p className="text-xs text-muted-foreground">TelegramUZ</p>
          </div>
        </div>

        {/* Admin User */}
        <div className="flex items-center gap-3 p-3 rounded-lg bg-accent">
          <Avatar className="h-10 w-10">
            <AvatarImage src="/uzbek-man.jpg" />
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="font-medium text-foreground">Admin</h3>
            <p className="text-sm text-muted-foreground">Super Administrator</p>
          </div>
          <Badge variant="secondary" className="text-xs">
            Admin
          </Badge>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-2">
        {adminItems.map((item) => {
          const Icon = item.icon
          return (
            <Button
              key={item.id}
              variant="ghost"
              className={cn(
                "w-full justify-start h-auto p-3 mb-1",
                activeTab === item.id && "bg-accent text-accent-foreground",
              )}
              onClick={() => onTabChange(item.id)}
            >
              <Icon className="h-5 w-5 mr-3 text-muted-foreground" />
              <div className="text-left flex-1">
                <div className="font-medium text-foreground">{item.label}</div>
                <div className="text-xs text-muted-foreground">{item.description}</div>
              </div>
              {item.badge && (
                <Badge variant="secondary" className="ml-2">
                  {item.badge}
                </Badge>
              )}
            </Button>
          )
        })}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <Button variant="ghost" className="w-full justify-start text-destructive">
          <LogOut className="h-4 w-4 mr-2" />
          Chiqish
        </Button>
      </div>
    </div>
  )
}
