import { apiClient } from './apiClient'

// Mock user data for development
const mockUsers = [
  {
    id: 1,
    email: 'admin@ems.com',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    permissions: ['*'],
    avatarUrl: null,
  },
  {
    id: 2,
    email: 'hr@ems.com',
    password: 'hr123',
    firstName: 'HR',
    lastName: 'Manager',
    role: 'hr',
    permissions: ['employees:read', 'employees:write', 'leave:approve', 'attendance:read'],
    avatarUrl: null,
  },
  {
    id: 3,
    email: 'manager@ems.com',
    password: 'manager123',
    firstName: 'Team',
    lastName: 'Manager',
    role: 'manager',
    permissions: ['team:read', 'leave:approve', 'timesheets:approve'],
    avatarUrl: null,
  },
  {
    id: 4,
    email: 'employee@ems.com',
    password: 'employee123',
    firstName: 'Regular',
    lastName: 'Employee',
    role: 'employee',
    permissions: ['self:read', 'self:write', 'leave:request'],
    avatarUrl: null,
  },
]

export const authService = {
  async login(email, password) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const user = mockUsers.find(u => u.email === email && u.password === password)
    
    if (!user) {
      throw new Error('Invalid email or password')
    }
    
    // Remove password from user object
    const { password: _, ...userWithoutPassword } = user
    
    // Generate mock JWT token
    const token = `mock-jwt-${user.id}-${Date.now()}`
    
    return {
      user: userWithoutPassword,
      token,
    }
  },

  async validateToken(token) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200))
    
    // Extract user ID from mock token
    const match = token.match(/mock-jwt-(\d+)/)
    if (!match) {
      throw new Error('Invalid token')
    }
    
    const userId = parseInt(match[1])
    const user = mockUsers.find(u => u.id === userId)
    
    if (!user) {
      throw new Error('User not found')
    }
    
    const { password: _, ...userWithoutPassword } = user
    return userWithoutPassword
  },

  async logout() {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200))
    
    // In a real app, you might want to invalidate the token on the server
    return { success: true }
  },

  async refreshToken() {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const token = localStorage.getItem('token')
    if (!token) {
      throw new Error('No token to refresh')
    }
    
    // For mock purposes, just return a new token
    const match = token.match(/mock-jwt-(\d+)/)
    if (!match) {
      throw new Error('Invalid token')
    }
    
    const userId = parseInt(match[1])
    const newToken = `mock-jwt-${userId}-${Date.now()}`
    
    return { token: newToken }
  },

  async changePassword(userId, oldPassword, newPassword) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const user = mockUsers.find(u => u.id === userId)
    if (!user || user.password !== oldPassword) {
      throw new Error('Invalid old password')
    }
    
    // In a real app, you would hash the password and update it
    user.password = newPassword
    
    return { success: true }
  },

  async forgotPassword(email) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const user = mockUsers.find(u => u.email === email)
    if (!user) {
      // Don't reveal if email exists or not
      return { success: true, message: 'If an account with that email exists, a reset link has been sent.' }
    }
    
    // In a real app, you would send an email with a reset link
    return { success: true, message: 'Password reset link sent to your email.' }
  },
}
