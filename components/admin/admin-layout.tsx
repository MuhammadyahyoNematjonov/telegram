"use client"

import { useState } from "react"
import { AdminSidebar } from "./admin-sidebar"
import { AdminDashboard } from "./admin-dashboard"
import { UserManagement } from "./user-management"
import { ChatModeration } from "./chat-moderation"
import { Analytics } from "./analytics"
import { SystemSettings } from "./system-settings"

type AdminTab = "dashboard" | "users" | "moderation" | "analytics" | "settings"

export function AdminLayout() {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard")

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <AdminDashboard />
      case "users":
        return <UserManagement />
      case "moderation":
        return <ChatModeration />
      case "analytics":
        return <Analytics />
      case "settings":
        return <SystemSettings />
      default:
        return <AdminDashboard />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Admin Sidebar */}
      <div className="w-64 border-r border-border bg-card">
        <AdminSidebar activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {/* Admin Content */}
      <div className="flex-1 overflow-y-auto">{renderContent()}</div>
    </div>
  )
}
