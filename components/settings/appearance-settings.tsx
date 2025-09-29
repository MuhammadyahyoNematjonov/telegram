"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"

export function AppearanceSettings() {
  const [settings, setSettings] = useState({
    theme: "dark",
    fontSize: [16],
    animations: true,
    compactMode: false,
    showAvatars: true,
    messageGrouping: true,
  })

  const themes = [
    { value: "light", label: "Yorug'" },
    { value: "dark", label: "Qorong'u" },
    { value: "auto", label: "Avtomatik" },
  ]

  return (
    <div className="p-6 max-w-2xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Ko'rinish sozlamalari</h2>
        <p className="text-muted-foreground">Interfeys ko'rinishini sozlang</p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Tema</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Rang sxemasi</Label>
                <p className="text-sm text-muted-foreground">Interfeys ranglarini tanlang</p>
              </div>
              <Select
                value={settings.theme}
                onValueChange={(value) => setSettings((prev) => ({ ...prev, theme: value }))}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {themes.map((theme) => (
                    <SelectItem key={theme.value} value={theme.value}>
                      {theme.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-lg border border-border bg-background cursor-pointer hover:bg-accent">
                <div className="h-16 bg-card rounded mb-2"></div>
                <p className="text-xs text-center">Yorug'</p>
              </div>
              <div className="p-4 rounded-lg border border-primary bg-card cursor-pointer">
                <div className="h-16 bg-background rounded mb-2"></div>
                <p className="text-xs text-center">Qorong'u</p>
              </div>
              <div className="p-4 rounded-lg border border-border bg-background cursor-pointer hover:bg-accent">
                <div className="h-16 bg-gradient-to-r from-card to-background rounded mb-2"></div>
                <p className="text-xs text-center">Avtomatik</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Matn sozlamalari</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-base">Shrift o'lchami</Label>
              <Slider
                value={settings.fontSize}
                onValueChange={(value) => setSettings((prev) => ({ ...prev, fontSize: value }))}
                min={12}
                max={20}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Kichik</span>
                <span>{settings.fontSize[0]}px</span>
                <span>Katta</span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-muted">
              <p style={{ fontSize: `${settings.fontSize[0]}px` }} className="text-foreground">
                Bu matn namunasi. Shrift o'lchamini sinab ko'ring.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Interfeys sozlamalari</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Animatsiyalar</Label>
                <p className="text-sm text-muted-foreground">Interfeys animatsiyalarini yoqish</p>
              </div>
              <Switch
                checked={settings.animations}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, animations: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Ixcham rejim</Label>
                <p className="text-sm text-muted-foreground">Chatlar ro'yxatini ixcham ko'rsatish</p>
              </div>
              <Switch
                checked={settings.compactMode}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, compactMode: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Avatar rasmlar</Label>
                <p className="text-sm text-muted-foreground">Foydalanuvchi rasmlarini ko'rsatish</p>
              </div>
              <Switch
                checked={settings.showAvatars}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, showAvatars: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Xabarlarni guruhlash</Label>
                <p className="text-sm text-muted-foreground">
                  Bir foydalanuvchining xabarlarini birlashtirib ko'rsatish
                </p>
              </div>
              <Switch
                checked={settings.messageGrouping}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, messageGrouping: checked }))}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button>O'zgarishlarni saqlash</Button>
        </div>
      </div>
    </div>
  )
}
