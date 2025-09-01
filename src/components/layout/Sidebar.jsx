import { useAuth } from '../../hooks/useAuth'
import { NavLink } from 'react-router-dom'
import { 
  Users, 
  Calendar, 
  FileText, 
  DollarSign, 
  Target, 
  Briefcase, 
  Receipt, 
  Megaphone, 
  BarChart3, 
  Settings,
  Home,
  Clock,
  UserCheck,
  Building2
} from 'lucide-react'

const navigationItems = {
  admin: [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Employees', href: '/employees', icon: Users },
    { name: 'Attendance', href: '/attendance', icon: Calendar },
    { name: 'Leave Management', href: '/leave', icon: FileText },
    { name: 'Payroll', href: '/payroll', icon: DollarSign },
    { name: 'Performance', href: '/performance', icon: Target },
    { name: 'Assets', href: '/assets', icon: Briefcase },
    { name: 'Expenses', href: '/expenses', icon: Receipt },
    { name: 'Announcements', href: '/announcements', icon: Megaphone },
    { name: 'Reports', href: '/reports', icon: BarChart3 },
    { name: 'Settings', href: '/settings', icon: Settings }
  ],
  manager: [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Team', href: '/team', icon: Users },
    { name: 'Attendance', href: '/attendance', icon: Calendar },
    { name: 'Leave Approval', href: '/leave', icon: FileText },
    { name: 'Performance', href: '/performance', icon: Target },
    { name: 'Expenses', href: '/expenses', icon: Receipt },
    { name: 'Announcements', href: '/announcements', icon: Megaphone },
    { name: 'Reports', href: '/reports', icon: BarChart3 }
  ],
  employee: [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Profile', href: '/profile', icon: UserCheck },
    { name: 'Attendance', href: '/attendance', icon: Clock },
    { name: 'Leave', href: '/leave', icon: FileText },
    { name: 'Timesheets', href: '/timesheets', icon: Calendar },
    { name: 'Performance', href: '/performance', icon: Target },
    { name: 'Payroll', href: '/payroll', icon: DollarSign },
    { name: 'Assets', href: '/assets', icon: Briefcase },
    { name: 'Expenses', href: '/expenses', icon: Receipt },
    { name: 'Documents', href: '/documents', icon: Building2 }
  ]
}

export function Sidebar() {
  const { user } = useAuth()
  const role = user?.role || 'employee'
  const items = navigationItems[role] || navigationItems.employee

  // Always extract Dashboard as the first item
  const dashboardItem = items.find(item => item.name === 'Dashboard')
  const restItems = items.filter(item => item.name !== 'Dashboard')

  return (
    <div className="fixed inset-y-0 flex h-screen w-64 flex-col bg-background border-r">
      <div className="flex h-16 items-center border-b px-6">
        <h1 className="text-xl font-bold">EMS</h1>
      </div>
      <nav className="flex-1 space-y-1 px-4 pt-2 pb-4 overflow-y-auto">
        {dashboardItem && (
          <NavLink
            key={dashboardItem.name}
            to={dashboardItem.href}
            className={({ isActive }) =>
              `flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              }`
            }
          >
            <dashboardItem.icon className="mr-3 h-5 w-5" />
            {dashboardItem.name}
          </NavLink>
        )}
        <div className="my-2 border-b border-muted-foreground/20" />
        {restItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                `flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                }`
              }
            >
              <Icon className="mr-3 h-5 w-5" />
              {item.name}
            </NavLink>
          )
        })}
      </nav>
    </div>
  )
}
