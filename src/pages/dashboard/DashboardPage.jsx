import { useAuth } from '../../hooks/useAuth'
import { AdminDashboard } from './AdminDashboard'
import { ManagerDashboard } from './ManagerDashboard'
import { EmployeeDashboard } from './EmployeeDashboard'

export function DashboardPage() {
  const { user } = useAuth()
  const role = user?.role || 'employee'

  switch (role) {
    case 'admin':
      return <AdminDashboard />
    case 'manager':
      return <ManagerDashboard />
    case 'employee':
    default:
      return <EmployeeDashboard />
  }
}
