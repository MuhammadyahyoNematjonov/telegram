"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function PrivacySettings() {
  const [settings, setSettings] = useState({
    lastSeen: "everyone",
    profilePhoto: "everyone",
    phoneNumber: "contacts",
    forwardedMessages: "everyone",
    groupsAndChannels: "everyone",
    readReceipts: true,
    onlineStatus: true,
  })

  return (
    <div className="p-6 max-w-2xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Maxfiylik sozlamalari</h2>
        <p className="text-muted-foreground">Kim sizning ma'lumotlaringizni ko'ra olishini boshqaring</p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Kim meni ko'ra oladi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Oxirgi faollik</Label>
                <p className="text-sm text-muted-foreground">Oxirgi marta qachon onlayn bo'lganingiz</p>
              </div>
              <Select
                value={settings.lastSeen}
                onValueChange={(value) => setSettings((prev) => ({ ...prev, lastSeen: value }))}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="everyone">Hamma</SelectItem>
                  <SelectItem value="contacts">Kontaktlar</SelectItem>
                  <SelectItem value="nobody">Hech kim</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Profil rasmi</Label>
                <p className="text-sm text-muted-foreground">Profil rasmingizni kim ko'ra oladi</p>
              </div>
              <Select
                value={settings.profilePhoto}
                onValueChange={(value) => setSettings((prev) => ({ ...prev, profilePhoto: value }))}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="everyone">Hamma</SelectItem>
                  <SelectItem value="contacts">Kontaktlar</SelectItem>
                  <SelectItem value="nobody">Hech kim</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Telefon raqam</Label>
                <p className="text-sm text-muted-foreground">Telefon raqamingizni kim ko'ra oladi</p>
              </div>
              <Select
                value={settings.phoneNumber}
                onValueChange={(value) => setSettings((prev) => ({ ...prev, phoneNumber: value }))}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="everyone">Hamma</SelectItem>
                  <SelectItem value="contacts">Kontaktlar</SelectItem>
                  <SelectItem value="nobody">Hech kim</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Xabar sozlamalari</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">O'qilganlik belgilari</Label>
                <p className="text-sm text-muted-foreground">Xabarlaringiz o'qilganini ko'rsatish</p>
              </div>
              <Switch
                checked={settings.readReceipts}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, readReceipts: checked }))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Onlayn holat</Label>
                <p className="text-sm text-muted-foreground">Onlayn ekanligingizni ko'rsatish</p>
              </div>
              <Switch
                checked={settings.onlineStatus}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, onlineStatus: checked }))}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Guruh va kanallar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">Guruh va kanallarga qo'shish</Label>
                <p className="text-sm text-muted-foreground">Kim sizni guruhlarga qo'sha oladi</p>
              </div>
              <Select
                value={settings.groupsAndChannels}
                onValueChange={(value) => setSettings((prev) => ({ ...prev, groupsAndChannels: value }))}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="everyone">Hamma</SelectItem>
                  <SelectItem value="contacts">Kontaktlar</SelectItem>
                  <SelectItem value="nobody">Hech kim</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
