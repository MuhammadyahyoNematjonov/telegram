"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

export function NotificationSettings() {
  const [settings, setSettings] = useState({
    pushNotifications: true,
    soundNotifications: true,
    vibration: true,
    inAppSounds: true,
    messagePreview: true,
    groupNotifications: true,
    channelNotifications: true,
    callNotifications: true,
    volume: [75],
  })

  return (
    <div className="p-6 max-w-2xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Bildirishnoma sozlamalari</h2>
        <p className="text-muted-foreground">Bildirishnomalar va ovozli signallarni boshqaring</p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Asosiy sozlamalar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Push bildirishnomalar</Label>
                <p className="text-sm text-muted-foreground">Yangi xabarlar haqida xabar olish</p>
              </div>
              <Switch
                checked={settings.pushNotifications}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, pushNotifications: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Ovozli bildirishnomalar</Label>
                <p className="text-sm text-muted-foreground">Yangi xabarlar uchun ovoz chiqarish</p>
              </div>
              <Switch
                checked={settings.soundNotifications}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, soundNotifications: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Tebranish</Label>
                <p className="text-sm text-muted-foreground">Bildirishnoma kelganda tebranish</p>
              </div>
              <Switch
                checked={settings.vibration}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, vibration: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Xabar mazmuni</Label>
                <p className="text-sm text-muted-foreground">Bildirishnomada xabar matnini ko'rsatish</p>
              </div>
              <Switch
                checked={settings.messagePreview}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, messagePreview: checked }))}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ovoz sozlamalari</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Ilova ichidagi ovozlar</Label>
                <p className="text-sm text-muted-foreground">Tugmalar va boshqa ovozlar</p>
              </div>
              <Switch
                checked={settings.inAppSounds}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, inAppSounds: checked }))}
              />
            </div>

            <div className="space-y-2">
              <Label className="text-base">Ovoz balandligi</Label>
              <Slider
                value={settings.volume}
                onValueChange={(value) => setSettings((prev) => ({ ...prev, volume: value }))}
                max={100}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Sokin</span>
                <span>{settings.volume[0]}%</span>
                <span>Baland</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Chat turlari</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Guruh bildirishnomalari</Label>
                <p className="text-sm text-muted-foreground">Guruh xabarlari uchun bildirishnoma</p>
              </div>
              <Switch
                checked={settings.groupNotifications}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, groupNotifications: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Kanal bildirishnomalari</Label>
                <p className="text-sm text-muted-foreground">Kanal yangiliklari uchun bildirishnoma</p>
              </div>
              <Switch
                checked={settings.channelNotifications}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, channelNotifications: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Qo'ng'iroq bildirishnomalari</Label>
                <p className="text-sm text-muted-foreground">Kiruvchi qo'ng'iroqlar uchun bildirishnoma</p>
              </div>
              <Switch
                checked={settings.callNotifications}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, callNotifications: checked }))}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
