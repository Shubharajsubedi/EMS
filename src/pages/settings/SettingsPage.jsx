

import { useState } from 'react'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { Card, CardContent } from '../../components/ui/Card'

export function SettingsPage() {
  const [profile, setProfile] = useState({
    name: 'Regular Employee',
    email: 'employee@company.com',
    phone: '+1-555-0123',
  })
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
  })
  const [theme, setTheme] = useState('system')

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value })
  }
  const handleNotificationsChange = (e) => {
    setNotifications({ ...notifications, [e.target.name]: e.target.checked })
  }
  const handleThemeChange = (e) => {
    setTheme(e.target.value)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">
          System configuration and preferences
        </p>
      </div>

      {/* Profile Settings */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4">Profile Settings</h2>
          <form className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input name="name" value={profile.name} onChange={handleProfileChange} placeholder="Name" />
            <Input name="email" value={profile.email} onChange={handleProfileChange} placeholder="Email" />
            <Input name="phone" value={profile.phone} onChange={handleProfileChange} placeholder="Phone" />
            <div className="md:col-span-3">
              <Button type="button">Save Profile</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4">Notification Preferences</h2>
          <form className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="flex items-center space-x-2">
              <input type="checkbox" name="email" checked={notifications.email} onChange={handleNotificationsChange} />
              <span>Email Notifications</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="checkbox" name="sms" checked={notifications.sms} onChange={handleNotificationsChange} />
              <span>SMS Notifications</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="checkbox" name="push" checked={notifications.push} onChange={handleNotificationsChange} />
              <span>Push Notifications</span>
            </label>
            <div className="md:col-span-3">
              <Button type="button">Save Preferences</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Theme Selection */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4">Theme</h2>
          <div className="flex space-x-4">
            <label className="flex items-center space-x-2">
              <input type="radio" name="theme" value="light" checked={theme === 'light'} onChange={handleThemeChange} />
              <span>Light</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="radio" name="theme" value="dark" checked={theme === 'dark'} onChange={handleThemeChange} />
              <span>Dark</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="radio" name="theme" value="system" checked={theme === 'system'} onChange={handleThemeChange} />
              <span>System</span>
            </label>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
