"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Shield, Smartphone, Monitor, Trash2, LogOut } from "lucide-react"

export function SecuritySettings() {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)
  const [sessions] = useState([
    {
      id: "1",
      device: "iPhone 14 Pro",
      location: "Toshkent, O'zbekiston",
      lastActive: "Hozir faol",
      current: true,
    },
    {
      id: "2",
      device: "MacBook Pro",
      location: "Toshkent, O'zbekiston",
      lastActive: "2 soat oldin",
      current: false,
    },
    {
      id: "3",
      device: "Chrome Browser",
      location: "Samarqand, O'zbekiston",
      lastActive: "1 kun oldin",
      current: false,
    },
  ])

  return (
    <div className="p-6 max-w-2xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Xavfsizlik sozlamalari</h2>
        <p className="text-muted-foreground">Hisobingizni himoya qiling</p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Ikki faktorli autentifikatsiya (2FA)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-base">2FA ni yoqish</Label>
                <p className="text-sm text-muted-foreground">Qo'shimcha xavfsizlik uchun SMS kod talab qilish</p>
              </div>
              <Switch checked={twoFactorEnabled} onCheckedChange={setTwoFactorEnabled} />
            </div>

            {twoFactorEnabled && (
              <div className="p-4 rounded-lg bg-muted">
                <h4 className="font-medium text-foreground mb-2">2FA sozlash</h4>
                <p className="text-sm text-muted-foreground mb-3">Telefon raqamingizga tasdiqlash kodi yuboriladi</p>
                <Button size="sm">Telefon raqamni tasdiqlash</Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Faol sessiyalar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-muted">
                      {session.device.includes("iPhone") ? (
                        <Smartphone className="h-4 w-4" />
                      ) : (
                        <Monitor className="h-4 w-4" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-foreground">{session.device}</h4>
                        {session.current && (
                          <Badge variant="secondary" className="text-xs">
                            Joriy
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{session.location}</p>
                      <p className="text-xs text-muted-foreground">{session.lastActive}</p>
                    </div>
                  </div>
                  {!session.current && (
                    <Button variant="outline" size="sm">
                      <LogOut className="h-4 w-4 mr-2" />
                      Chiqish
                    </Button>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-border">
              <Button variant="destructive" className="w-full">
                <Trash2 className="h-4 w-4 mr-2" />
                Barcha boshqa sessiyalardan chiqish
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Parol sozlamalari</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full justify-start bg-transparent">
              Parolni o'zgartirish
            </Button>

            <div className="p-4 rounded-lg bg-muted">
              <h4 className="font-medium text-foreground mb-2">Parol talablari</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Kamida 8 ta belgi</li>
                <li>• Katta va kichik harflar</li>
                <li>• Kamida bitta raqam</li>
                <li>• Maxsus belgilar tavsiya etiladi</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-destructive">Xavfli amallar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="destructive" className="w-full">
              Hisobni o'chirish
            </Button>

            <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
              <p className="text-sm text-destructive">
                Diqqat: Hisobni o'chirgandan so'ng barcha ma'lumotlar yo'qoladi va qayta tiklab bo'lmaydi.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
