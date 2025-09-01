import { useEffect, useState } from 'react'
import { useStore } from '../../store/useStore'
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react'

const toastTypes = {
  success: { icon: CheckCircle, className: 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-200' },
  error: { icon: XCircle, className: 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-200' },
  warning: { icon: AlertCircle, className: 'bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-900/20 dark:border-yellow-800 dark:text-yellow-200' },
  info: { icon: AlertCircle, className: 'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-200' },
}

export function Toaster() {
  const { notifications, removeNotification } = useStore()

  useEffect(() => {
    notifications.forEach(notification => {
      if (notification.autoClose !== false) {
        const timer = setTimeout(() => {
          removeNotification(notification.id)
        }, notification.duration || 5000)
        
        return () => clearTimeout(timer)
      }
    })
  }, [notifications, removeNotification])

  if (notifications.length === 0) return null

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {notifications.map((notification) => {
        const type = toastTypes[notification.type] || toastTypes.info
        
        return (
          <div
            key={notification.id}
            className={`flex items-center p-4 rounded-lg border ${type.className} shadow-lg max-w-sm transition-all duration-300 ease-in-out`}
          >
            <type.icon className="h-5 w-5 mr-3 flex-shrink-0" />
            <div className="flex-1">
              {notification.title && (
                <p className="font-medium">{notification.title}</p>
              )}
              {notification.message && (
                <p className="text-sm mt-1">{notification.message}</p>
              )}
            </div>
            <button
              onClick={() => removeNotification(notification.id)}
              className="ml-3 flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
