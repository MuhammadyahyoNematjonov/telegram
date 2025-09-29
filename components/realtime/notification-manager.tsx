"use client"

import { useState, useEffect } from "react"
import { NotificationToast } from "./notification-toast"

interface Notification {
  id: string
  title: string
  message: string
  avatar?: string
  onClick?: () => void
  autoClose?: boolean
  duration?: number
}

let notificationId = 0

export class NotificationService {
  private static listeners: ((notification: Notification) => void)[] = []

  static subscribe(listener: (notification: Notification) => void) {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener)
    }
  }

  static show(notification: Omit<Notification, "id">) {
    const id = (++notificationId).toString()
    const fullNotification = { ...notification, id }
    this.listeners.forEach((listener) => listener(fullNotification))
  }

  static showMessage(title: string, message: string, avatar?: string, onClick?: () => void) {
    this.show({
      title,
      message,
      avatar,
      onClick,
      autoClose: true,
      duration: 5000,
    })
  }
}

export function NotificationManager() {
  const [notifications, setNotifications] = useState<Notification[]>([])

  useEffect(() => {
    const unsubscribe = NotificationService.subscribe((notification) => {
      setNotifications((prev) => [...prev, notification])
    })

    return unsubscribe
  }, [])

  const handleClose = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  return (
    <div className="fixed top-0 right-0 z-50 pointer-events-none">
      <div className="flex flex-col gap-2 p-4 pointer-events-auto">
        {notifications.map((notification) => (
          <NotificationToast key={notification.id} {...notification} onClose={handleClose} />
        ))}
      </div>
    </div>
  )
}
