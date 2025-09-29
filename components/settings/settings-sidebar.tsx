"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowLeft, User, Shield, Bell, Palette, Globe, Lock } from "lucide-react"
import { cn } from "@/lib/utils"

type SettingsTab = "profile" | "privacy" | "notifications" | "appearance" | "language" | "security"

interface SettingsSidebarProps {
  activeTab: SettingsTab
  onTabChange: (tab: SettingsTab) => void
}

const settingsItems = [
  {
    id: "profile" as const,
    label: "Profil",
    icon: User,
    description: "Ism, rasm va bio",
  },
  {
    id: "privacy" as const,
    label: "Maxfiylik",
    icon: Shield,
    description: "Kim sizni ko'ra oladi",
  },
  {
    id: "notifications" as const,
    label: "Bildirishnomalar",
    icon: Bell,
    description: "Ovozli va push xabarlar",
  },
  {
    id: "appearance" as const,
    label: "Ko'rinish",
    icon: Palette,
    description: "Tema va interfeys",
  },
  {
    id: "language" as const,
    label: "Til",
    icon: Globe,
    description: "Interfeys tili",
  },
  {
    id: "security" as const,
    label: "Xavfsizlik",
    icon: Lock,
    description: "2FA va sessiyalar",
  },
]

export function SettingsSidebar({ activeTab, onTabChange }: SettingsSidebarProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3 mb-4">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-xl font-semibold text-foreground">Sozlamalar</h1>
        </div>

        {/* Current User */}
        <div className="flex items-center gap-3 p-3 rounded-lg bg-accent">
          <Avatar className="h-12 w-12">
            <AvatarImage src="/uzbek-man.jpg" />
            <AvatarFallback>MK</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-medium text-foreground">Murod Karimov</h3>
            <p className="text-sm text-muted-foreground">@murod_dev</p>
          </div>
        </div>
      </div>

      {/* Settings Menu */}
      <div className="flex-1 p-2">
        {settingsItems.map((item) => {
          const Icon = item.icon
          return (
            <Button
              key={item.id}
              variant="ghost"
              className={cn("w-full justify-start h-auto p-3 mb-1", activeTab === item.id && "bg-accent")}
              onClick={() => onTabChange(item.id)}
            >
              <Icon className="h-5 w-5 mr-3 text-muted-foreground" />
              <div className="text-left">
                <div className="font-medium text-foreground">{item.label}</div>
                <div className="text-xs text-muted-foreground">{item.description}</div>
              </div>
            </Button>
          )
        })}
      </div>
    </div>
  )
}
