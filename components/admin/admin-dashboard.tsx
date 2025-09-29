"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, MessageSquare, Shield, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react"

export function AdminDashboard() {
  const stats = [
    {
      title: "Jami foydalanuvchilar",
      value: "1,234",
      change: "+12%",
      changeType: "positive" as const,
      icon: Users,
    },
    {
      title: "Faol chatlar",
      value: "856",
      change: "+8%",
      changeType: "positive" as const,
      icon: MessageSquare,
    },
    {
      title: "Kunlik xabarlar",
      value: "12,456",
      change: "+15%",
      changeType: "positive" as const,
      icon: TrendingUp,
    },
    {
      title: "Moderatsiya kutilmoqda",
      value: "12",
      change: "-5%",
      changeType: "negative" as const,
      icon: Shield,
    },
  ]

  const recentActivities = [
    {
      id: "1",
      type: "user_registered",
      message: "Yangi foydalanuvchi ro'yxatdan o'tdi",
      user: "Akmal Karimov",
      time: "5 daqiqa oldin",
      status: "success",
    },
    {
      id: "2",
      type: "message_reported",
      message: "Xabar haqida shikoyat keldi",
      user: "Dilnoza Rahimova",
      time: "15 daqiqa oldin",
      status: "warning",
    },
    {
      id: "3",
      type: "user_blocked",
      message: "Foydalanuvchi bloklandi",
      user: "Spam User",
      time: "1 soat oldin",
      status: "error",
    },
    {
      id: "4",
      type: "group_created",
      message: "Yangi guruh yaratildi",
      user: "IT Dasturchilar",
      time: "2 soat oldin",
      status: "success",
    },
  ]

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">Boshqaruv paneli</h1>
        <p className="text-muted-foreground">TelegramUZ platformasi statistikasi va faoliyati</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="flex items-center mt-1">
                  <Badge variant={stat.changeType === "positive" ? "default" : "destructive"} className="text-xs mr-2">
                    {stat.change}
                  </Badge>
                  <span className="text-xs text-muted-foreground">o'tgan oyga nisbatan</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>So'nggi faoliyat</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className="mt-1">
                    {activity.status === "success" && <CheckCircle className="h-4 w-4 text-primary" />}
                    {activity.status === "warning" && <AlertTriangle className="h-4 w-4 text-yellow-500" />}
                    {activity.status === "error" && <AlertTriangle className="h-4 w-4 text-destructive" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{activity.message}</p>
                    <p className="text-sm text-muted-foreground">{activity.user}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Status */}
        <Card>
          <CardHeader>
            <CardTitle>Tizim holati</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Server holati</span>
                <Badge variant="default" className="bg-primary">
                  Faol
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Ma'lumotlar bazasi</span>
                <Badge variant="default" className="bg-primary">
                  Faol
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Real-time xizmat</span>
                <Badge variant="default" className="bg-primary">
                  Faol
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Fayl saqlash</span>
                <Badge variant="secondary">Tekshirilmoqda</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Backup tizimi</span>
                <Badge variant="default" className="bg-primary">
                  Faol
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
