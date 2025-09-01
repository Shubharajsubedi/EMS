import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import App from '../App'

// Mock the hooks to avoid authentication issues in tests
vi.mock('../hooks/useAuth', () => ({
  useAuth: () => ({
    user: null,
    loading: false,
    isAuthenticated: false,
    login: vi.fn(),
    logout: vi.fn(),
  }),
}))

vi.mock('../hooks/useTheme', () => ({
  useTheme: () => ({
    theme: 'light',
    toggleTheme: vi.fn(),
  }),
  ThemeProvider: ({ children }) => children,
}))

vi.mock('../store/useStore', () => ({
  useStore: () => ({
    sidebarOpen: true,
    toggleSidebar: vi.fn(),
    setCommandPaletteOpen: vi.fn(),
    notifications: [],
    removeNotification: vi.fn(),
  }),
}))

describe('App', () => {
  it('renders without crashing', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )
    
    // Should redirect to login since user is not authenticated
    expect(window.location.pathname).toBe('/login')
  })
})
