"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const dailyStats = [
  { date: "01.12", users: 120, messages: 1200, groups: 15 },
  { date: "02.12", users: 135, messages: 1350, groups: 18 },
  { date: "03.12", users: 142, messages: 1420, groups: 20 },
  { date: "04.12", users: 158, messages: 1580, groups: 22 },
  { date: "05.12", users: 165, messages: 1650, groups: 25 },
  { date: "06.12", users: 178, messages: 1780, groups: 28 },
  { date: "07.12", users: 185, messages: 1850, groups: 30 },
]

const userGrowth = [
  { month: "Yan", users: 800 },
  { month: "Fev", users: 950 },
  { month: "Mar", users: 1100 },
  { month: "Apr", users: 1200 },
  { month: "May", users: 1150 },
  { month: "Iyun", users: 1300 },
]

const deviceStats = [
  { name: "Mobil", value: 65, color: "#22c55e" },
  { name: "Desktop", value: 25, color: "#3b82f6" },
  { name: "Tablet", value: 10, color: "#f59e0b" },
]

export function Analytics() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">Statistika va tahlil</h1>
        <p className="text-muted-foreground">Platform faoliyati va foydalanuvchi statistikasi</p>
      </div>

      {/* Time Range Selector */}
      <div className="mb-6">
        <Select defaultValue="7days">
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7days">So'nggi 7 kun</SelectItem>
            <SelectItem value="30days">So'nggi 30 kun</SelectItem>
            <SelectItem value="3months">So'nggi 3 oy</SelectItem>
            <SelectItem value="1year">So'nggi 1 yil</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Daily Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Kunlik faoliyat</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailyStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="users" fill="#22c55e" name="Foydalanuvchilar" />
                <Bar dataKey="messages" fill="#3b82f6" name="Xabarlar" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* User Growth */}
        <Card>
          <CardHeader>
            <CardTitle>Foydalanuvchilar o'sishi</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={userGrowth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="users" stroke="#22c55e" strokeWidth={2} name="Foydalanuvchilar" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Device Usage */}
        <Card>
          <CardHeader>
            <CardTitle>Qurilmalar bo'yicha</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={deviceStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {deviceStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {deviceStats.map((stat) => (
                <div key={stat.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: stat.color }} />
                    <span className="text-sm text-foreground">{stat.name}</span>
                  </div>
                  <span className="text-sm font-medium text-foreground">{stat.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>Asosiy ko'rsatkichlar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Eng faol foydalanuvchi</span>
                <span className="text-sm font-medium text-foreground">Akmal Karimov</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Eng katta guruh</span>
                <span className="text-sm font-medium text-foreground">IT Dasturchilar (245)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Kunlik o'rtacha xabar</span>
                <span className="text-sm font-medium text-foreground">1,456</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Faol chatlar</span>
                <span className="text-sm font-medium text-foreground">856</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Onlayn foydalanuvchilar</span>
                <span className="text-sm font-medium text-foreground">234</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Trends */}
        <Card>
          <CardHeader>
            <CardTitle>So'nggi tendentsiyalar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-muted-foreground">Faol foydalanuvchilar</span>
                  <span className="text-sm font-medium text-primary">+12%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "75%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-muted-foreground">Xabar faolligi</span>
                  <span className="text-sm font-medium text-primary">+8%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "65%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-muted-foreground">Yangi guruhlar</span>
                  <span className="text-sm font-medium text-primary">+15%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "45%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-muted-foreground">Fayl almashish</span>
                  <span className="text-sm font-medium text-primary">+22%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
