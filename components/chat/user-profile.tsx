"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { X, Phone, Video, MessageCircle, Bell, Blocks as Block, Flag, Share, Archive } from "lucide-react"

interface UserProfileProps {
  onClose: () => void
}

export function UserProfile({ onClose }: UserProfileProps) {
  return (
    <div className="flex flex-col h-full bg-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Profil</h2>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Profile Info */}
      <div className="p-6 text-center border-b border-border">
        <Avatar className="h-24 w-24 mx-auto mb-4">
          <AvatarImage src="/uzbek-man.jpg" />
          <AvatarFallback className="text-2xl">AK</AvatarFallback>
        </Avatar>

        <h3 className="text-xl font-semibold text-foreground mb-1">Akmal Karimov</h3>
        <p className="text-sm text-muted-foreground mb-2">@akmal_dev</p>
        <Badge variant="secondary" className="mb-4">
          Onlayn
        </Badge>

        <p className="text-sm text-muted-foreground">Full-stack dasturchi. React va Node.js bilan ishlayman.</p>
      </div>

      {/* Action Buttons */}
      <div className="p-4 space-y-2 border-b border-border">
        <Button variant="outline" className="w-full justify-start bg-transparent">
          <MessageCircle className="h-4 w-4 mr-3" />
          Xabar yuborish
        </Button>
        <Button variant="outline" className="w-full justify-start bg-transparent">
          <Phone className="h-4 w-4 mr-3" />
          Qo'ng'iroq qilish
        </Button>
        <Button variant="outline" className="w-full justify-start bg-transparent">
          <Video className="h-4 w-4 mr-3" />
          Video qo'ng'iroq
        </Button>
      </div>

      {/* User Info */}
      <div className="p-4 space-y-4 border-b border-border">
        <div>
          <h4 className="text-sm font-medium text-foreground mb-2">Ma'lumotlar</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Telefon:</span>
              <span className="text-foreground">+998 90 123 45 67</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Foydalanuvchi nomi:</span>
              <span className="text-foreground">@akmal_dev</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Oxirgi faollik:</span>
              <span className="text-foreground">5 daqiqa oldin</span>
            </div>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="p-4 space-y-2">
        <h4 className="text-sm font-medium text-foreground mb-2">Sozlamalar</h4>

        <Button variant="ghost" className="w-full justify-start text-foreground">
          <Bell className="h-4 w-4 mr-3" />
          Bildirishnomalar
        </Button>

        <Button variant="ghost" className="w-full justify-start text-foreground">
          <Share className="h-4 w-4 mr-3" />
          Kontaktni ulashish
        </Button>

        <Button variant="ghost" className="w-full justify-start text-foreground">
          <Archive className="h-4 w-4 mr-3" />
          Chatni arxivlash
        </Button>

        <Button variant="ghost" className="w-full justify-start text-destructive">
          <Block className="h-4 w-4 mr-3" />
          Foydalanuvchini bloklash
        </Button>

        <Button variant="ghost" className="w-full justify-start text-destructive">
          <Flag className="h-4 w-4 mr-3" />
          Shikoyat qilish
        </Button>
      </div>
    </div>
  )
}
