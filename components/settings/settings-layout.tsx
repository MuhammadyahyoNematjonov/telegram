"use client"

import { useState } from "react"
import { SettingsSidebar } from "./settings-sidebar"
import { ProfileSettings } from "./profile-settings"
import { PrivacySettings } from "./privacy-settings"
import { NotificationSettings } from "./notification-settings"
import { AppearanceSettings } from "./appearance-settings"
import { LanguageSettings } from "./language-settings"
import { SecuritySettings } from "./security-settings"

type SettingsTab = "profile" | "privacy" | "notifications" | "appearance" | "language" | "security"

export function SettingsLayout() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile")

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return <ProfileSettings />
      case "privacy":
        return <PrivacySettings />
      case "notifications":
        return <NotificationSettings />
      case "appearance":
        return <AppearanceSettings />
      case "language":
        return <LanguageSettings />
      case "security":
        return <SecuritySettings />
      default:
        return <ProfileSettings />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Settings Sidebar */}
      <div className="w-80 border-r border-border bg-card">
        <SettingsSidebar activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {/* Settings Content */}
      <div className="flex-1 overflow-y-auto">{renderContent()}</div>
    </div>
  )
}
