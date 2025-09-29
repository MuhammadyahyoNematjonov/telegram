"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, CheckCircle, X, Eye, Ban, Flag } from "lucide-react"

interface Report {
  id: string
  type: "spam" | "harassment" | "inappropriate" | "fake"
  message: string
  reporter: {
    name: string
    avatar: string
  }
  reported: {
    name: string
    avatar: string
  }
  chatName: string
  timestamp: string
  status: "pending" | "resolved" | "dismissed"
  priority: "low" | "medium" | "high"
}

const mockReports: Report[] = [
  {
    id: "1",
    type: "spam",
    message: "Bu xabar spam hisoblanadi va takroriy yuborilgan",
    reporter: { name: "Akmal Karimov", avatar: "/uzbek-man.jpg" },
    reported: { name: "Spam User", avatar: "/placeholder.svg" },
    chatName: "IT Dasturchilar",
    timestamp: "10 daqiqa oldin",
    status: "pending",
    priority: "high",
  },
  {
    id: "2",
    type: "harassment",
    message: "Foydalanuvchiga nisbatan haqoratli so'zlar ishlatilgan",
    reporter: { name: "Dilnoza Rahimova", avatar: "/uzbek-woman.jpg" },
    reported: { name: "Bad User", avatar: "/placeholder.svg" },
    chatName: "Umumiy chat",
    timestamp: "1 soat oldin",
    status: "pending",
    priority: "high",
  },
  {
    id: "3",
    type: "inappropriate",
    message: "Nomaqbul kontent ulashilgan",
    reporter: { name: "Moderator", avatar: "/placeholder.svg" },
    reported: { name: "Content User", avatar: "/placeholder.svg" },
    chatName: "Rasmlar guruhi",
    timestamp: "2 soat oldin",
    status: "resolved",
    priority: "medium",
  },
]

export function ChatModeration() {
  const [reports] = useState<Report[]>(mockReports)
  const [activeTab, setActiveTab] = useState("pending")

  const filteredReports = reports.filter((report) => {
    if (activeTab === "all") return true
    return report.status === activeTab
  })

  const getTypeBadge = (type: Report["type"]) => {
    switch (type) {
      case "spam":
        return <Badge variant="destructive">Spam</Badge>
      case "harassment":
        return <Badge className="bg-red-600">Ta'qib</Badge>
      case "inappropriate":
        return <Badge className="bg-orange-500">Nomaqbul</Badge>
      case "fake":
        return <Badge className="bg-yellow-500">Soxta</Badge>
      default:
        return <Badge variant="secondary">{type}</Badge>
    }
  }

  const getPriorityBadge = (priority: Report["priority"]) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">Yuqori</Badge>
      case "medium":
        return <Badge className="bg-yellow-500">O'rta</Badge>
      case "low":
        return <Badge variant="secondary">Past</Badge>
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  const getStatusBadge = (status: Report["status"]) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-yellow-500">Kutilmoqda</Badge>
      case "resolved":
        return <Badge className="bg-primary">Hal qilindi</Badge>
      case "dismissed":
        return <Badge variant="secondary">Rad etildi</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">Chat moderatsiyasi</h1>
        <p className="text-muted-foreground">Shikoyatlar va xabar nazorati</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="pending">Kutilmoqda ({reports.filter((r) => r.status === "pending").length})</TabsTrigger>
          <TabsTrigger value="resolved">
            Hal qilindi ({reports.filter((r) => r.status === "resolved").length})
          </TabsTrigger>
          <TabsTrigger value="dismissed">
            Rad etildi ({reports.filter((r) => r.status === "dismissed").length})
          </TabsTrigger>
          <TabsTrigger value="all">Barchasi ({reports.length})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab}>
          <div className="space-y-4">
            {filteredReports.map((report) => (
              <Card key={report.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-yellow-500" />
                      <CardTitle className="text-lg">Shikoyat #{report.id}</CardTitle>
                      {getTypeBadge(report.type)}
                      {getPriorityBadge(report.priority)}
                      {getStatusBadge(report.status)}
                    </div>
                    <span className="text-sm text-muted-foreground">{report.timestamp}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-foreground">{report.message}</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <h4 className="font-medium text-foreground mb-2">Shikoyat qiluvchi</h4>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={report.reporter.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{report.reporter.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm text-foreground">{report.reporter.name}</span>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-foreground mb-2">Shikoyat qilingan</h4>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={report.reported.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{report.reported.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm text-foreground">{report.reported.name}</span>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-foreground mb-2">Chat</h4>
                        <span className="text-sm text-foreground">{report.chatName}</span>
                      </div>
                    </div>

                    {report.status === "pending" && (
                      <div className="flex gap-2 pt-4 border-t border-border">
                        <Button size="sm" className="bg-primary hover:bg-primary/90">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Tasdiqlash
                        </Button>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          Xabarni ko'rish
                        </Button>
                        <Button variant="outline" size="sm">
                          <Ban className="h-4 w-4 mr-2" />
                          Foydalanuvchini bloklash
                        </Button>
                        <Button variant="outline" size="sm">
                          <X className="h-4 w-4 mr-2" />
                          Rad etish
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredReports.length === 0 && (
              <Card>
                <CardContent className="text-center py-8">
                  <Flag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Shikoyatlar yo'q</h3>
                  <p className="text-muted-foreground">Hozircha bu kategoriyada shikoyatlar mavjud emas.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
