import { useAuth } from '../../hooks/useAuth'
import { Navigate } from 'react-router-dom'

export function RequireRole({ children, roles, fallback = '/unauthorized' }) {
  const { user, hasRole } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  const hasRequiredRole = Array.isArray(roles) 
    ? roles.some(role => hasRole(role))
    : hasRole(roles)

  if (!hasRequiredRole) {
    return <Navigate to={fallback} replace />
  }

  return children
}
