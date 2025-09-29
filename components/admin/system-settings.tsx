"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Save, RefreshCw, Download, Upload } from "lucide-react"

export function SystemSettings() {
  const [settings, setSettings] = useState({
    siteName: "TelegramUZ",
    siteDescription: "Zamonaviy xabar almashish platformasi",
    maxFileSize: "50",
    allowRegistration: true,
    requireEmailVerification: true,
    enableNotifications: true,
    maintenanceMode: false,
    autoBackup: true,
    backupFrequency: "daily",
    maxGroupSize: "1000",
    messageRetention: "365",
  })

  const handleSave = () => {
    // Save settings
    console.log("Settings saved:", settings)
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">Tizim sozlamalari</h1>
        <p className="text-muted-foreground">Platform sozlamalari va konfiguratsiya</p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList>
          <TabsTrigger value="general">Umumiy</TabsTrigger>
          <TabsTrigger value="security">Xavfsizlik</TabsTrigger>
          <TabsTrigger value="features">Funksiyalar</TabsTrigger>
          <TabsTrigger value="backup">Backup</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Asosiy sozlamalar</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="siteName">Sayt nomi</Label>
                  <Input
                    id="siteName"
                    value={settings.siteName}
                    onChange={(e) => setSettings((prev) => ({ ...prev, siteName: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="siteDescription">Sayt tavsifi</Label>
                  <Textarea
                    id="siteDescription"
                    value={settings.siteDescription}
                    onChange={(e) => setSettings((prev) => ({ ...prev, siteDescription: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxFileSize">Maksimal fayl hajmi (MB)</Label>
                  <Input
                    id="maxFileSize"
                    type="number"
                    value={settings.maxFileSize}
                    onChange={(e) => setSettings((prev) => ({ ...prev, maxFileSize: e.target.value }))}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Foydalanuvchi sozlamalari</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Ro'yxatdan o'tishga ruxsat</Label>
                    <p className="text-sm text-muted-foreground">Yangi foydalanuvchilar ro'yxatdan o'ta oladi</p>
                  </div>
                  <Switch
                    checked={settings.allowRegistration}
                    onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, allowRegistration: checked }))}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Email tasdiqlash</Label>
                    <p className="text-sm text-muted-foreground">Ro'yxatdan o'tishda email tasdiqlash talab qilish</p>
                  </div>
                  <Switch
                    checked={settings.requireEmailVerification}
                    onCheckedChange={(checked) =>
                      setSettings((prev) => ({ ...prev, requireEmailVerification: checked }))
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxGroupSize">Maksimal guruh hajmi</Label>
                  <Input
                    id="maxGroupSize"
                    type="number"
                    value={settings.maxGroupSize}
                    onChange={(e) => setSettings((prev) => ({ ...prev, maxGroupSize: e.target.value }))}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Xavfsizlik sozlamalari</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">Ta'mirlash rejimi</Label>
                  <p className="text-sm text-muted-foreground">Saytni vaqtincha yopish</p>
                </div>
                <Switch
                  checked={settings.maintenanceMode}
                  onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, maintenanceMode: checked }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="messageRetention">Xabar saqlash muddati (kun)</Label>
                <Input
                  id="messageRetention"
                  type="number"
                  value={settings.messageRetention}
                  onChange={(e) => setSettings((prev) => ({ ...prev, messageRetention: e.target.value }))}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="features">
          <Card>
            <CardHeader>
              <CardTitle>Funksiya sozlamalari</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">Push bildirishnomalar</Label>
                  <p className="text-sm text-muted-foreground">Tizim bildirishnomalarini yoqish</p>
                </div>
                <Switch
                  checked={settings.enableNotifications}
                  onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, enableNotifications: checked }))}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="backup">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Backup sozlamalari</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Avtomatik backup</Label>
                    <p className="text-sm text-muted-foreground">Muntazam backup yaratish</p>
                  </div>
                  <Switch
                    checked={settings.autoBackup}
                    onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, autoBackup: checked }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Backup chastotasi</Label>
                  <Select
                    value={settings.backupFrequency}
                    onValueChange={(value) => setSettings((prev) => ({ ...prev, backupFrequency: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Har soat</SelectItem>
                      <SelectItem value="daily">Har kun</SelectItem>
                      <SelectItem value="weekly">Har hafta</SelectItem>
                      <SelectItem value="monthly">Har oy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Backup amallar</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Backup yuklab olish
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Upload className="h-4 w-4 mr-2" />
                  Backup yuklash
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Hozir backup yaratish
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end mt-6">
        <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
          <Save className="h-4 w-4 mr-2" />
          O'zgarishlarni saqlash
        </Button>
      </div>
    </div>
  )
}
