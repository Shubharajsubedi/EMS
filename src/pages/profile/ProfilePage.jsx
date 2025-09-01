import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Badge } from '../../components/ui/Badge'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Building2, 
  Edit, 
  Save, 
  X,
  Camera
} from 'lucide-react'

export function ProfilePage() {
  const { user, updateUser } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '+1-555-0123',
    address: user?.address || '123 Main St, City, State 12345',
    emergencyContact: user?.emergencyContact || 'Jane Doe (Spouse) - +1-555-0124',
    avatar: user?.avatar || 'JD'
  })

  const handleSave = () => {
    updateUser({ ...user, ...profileData })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setProfileData({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '+1-555-0123',
      address: user?.address || '123 Main St, City, State 12345',
      emergencyContact: user?.emergencyContact || 'Jane Doe (Spouse) - +1-555-0124',
      avatar: user?.avatar || 'JD'
    })
    setIsEditing(false)
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
          <p className="text-muted-foreground">
            Manage your personal information and preferences.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)}>
              <Edit className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
          ) : (
            <>
              <Button variant="outline" onClick={handleCancel}>
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Profile Picture & Basic Info */}
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Profile Picture</CardTitle>
              <CardDescription>Your avatar and basic information</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="relative inline-block">
                <div className="h-32 w-32 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-4xl font-bold mx-auto mb-4">
                  {profileData.avatar}
                </div>
                {isEditing && (
                  <Button size="sm" variant="outline" className="absolute bottom-0 right-0">
                    <Camera className="h-4 w-4" />
                  </Button>
                )}
              </div>
              
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">
                  {profileData.firstName} {profileData.lastName}
                </h3>
                <p className="text-muted-foreground">{user?.position || 'Employee'}</p>
                <Badge variant="outline" className="capitalize">
                  {user?.role || 'employee'}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Personal Information */}
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your contact and personal details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium">First Name</label>
                  {isEditing ? (
                    <Input
                      value={profileData.firstName}
                      onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                      className="mt-1"
                    />
                  ) : (
                    <p className="text-sm text-muted-foreground mt-1">{profileData.firstName}</p>
                  )}
                </div>
                
                <div>
                  <label className="text-sm font-medium">Last Name</label>
                  {isEditing ? (
                    <Input
                      value={profileData.lastName}
                      onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                      className="mt-1"
                    />
                  ) : (
                    <p className="text-sm text-muted-foreground mt-1">{profileData.lastName}</p>
                  )}
                </div>
                
                <div>
                  <label className="text-sm font-medium">Email</label>
                  {isEditing ? (
                    <Input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      className="mt-1"
                    />
                  ) : (
                    <p className="text-sm text-muted-foreground mt-1">{profileData.email}</p>
                  )}
                </div>
                
                <div>
                  <label className="text-sm font-medium">Phone</label>
                  {isEditing ? (
                    <Input
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      className="mt-1"
                    />
                  ) : (
                    <p className="text-sm text-muted-foreground mt-1">{profileData.phone}</p>
                  )}
                </div>
                
                <div className="md:col-span-2">
                  <label className="text-sm font-medium">Address</label>
                  {isEditing ? (
                    <Input
                      value={profileData.address}
                      onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                      className="mt-1"
                    />
                  ) : (
                    <p className="text-sm text-muted-foreground mt-1">{profileData.address}</p>
                  )}
                </div>
                
                <div className="md:col-span-2">
                  <label className="text-sm font-medium">Emergency Contact</label>
                  {isEditing ? (
                    <Input
                      value={profileData.emergencyContact}
                      onChange={(e) => setProfileData({...profileData, emergencyContact: e.target.value})}
                      className="mt-1"
                    />
                  ) : (
                    <p className="text-sm text-muted-foreground mt-1">{profileData.emergencyContact}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Job Information */}
      <Card>
        <CardHeader>
          <CardTitle>Job Information</CardTitle>
          <CardDescription>Your current role and employment details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="text-sm font-medium">Employee ID</label>
              <p className="text-sm text-muted-foreground mt-1">{user?.id || 'EMP001'}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium">Department</label>
              <p className="text-sm text-muted-foreground mt-1">{user?.department || 'Engineering'}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium">Position</label>
              <p className="text-sm text-muted-foreground mt-1">{user?.position || 'Developer'}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium">Manager</label>
              <p className="text-sm text-muted-foreground mt-1">{user?.manager || 'Sarah Wilson'}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium">Hire Date</label>
              <p className="text-sm text-muted-foreground mt-1">{user?.hireDate || 'March 15, 2022'}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium">Employment Type</label>
              <p className="text-sm text-muted-foreground mt-1">{user?.employmentType || 'Full-time'}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium">Work Location</label>
              <p className="text-sm text-muted-foreground mt-1">{user?.workLocation || 'Office'}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium">Status</label>
              <Badge variant="success" className="mt-1">Active</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Preferences & Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Preferences & Settings</CardTitle>
          <CardDescription>Customize your experience and notifications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium">Language</label>
              <Select className="mt-1" disabled={!isEditing}>
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium">Time Zone</label>
              <Select className="mt-1" disabled={!isEditing}>
                <option value="UTC-5">Eastern Time (UTC-5)</option>
                <option value="UTC-6">Central Time (UTC-6)</option>
                <option value="UTC-7">Mountain Time (UTC-7)</option>
                <option value="UTC-8">Pacific Time (UTC-8)</option>
              </Select>
            </div>
            
            <div className="md:col-span-2">
              <label className="text-sm font-medium">Notification Preferences</label>
              <div className="mt-2 space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Email notifications for leave approvals</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">SMS notifications for urgent matters</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">In-app notifications</span>
                </label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
