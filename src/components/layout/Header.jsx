import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useTheme } from '../../hooks/useTheme'
import { useStore } from '../../store/useStore'
import { 
  Search, 
  Bell, 
  Settings, 
  User, 
  LogOut, 
  Sun, 
  Moon,
  Menu,
  Command
} from 'lucide-react'

export function Header() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { sidebarOpen, toggleSidebar, setCommandPaletteOpen } = useStore()
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const openCommandPalette = () => {
    setCommandPaletteOpen(true)
  }

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:gap-x-6 sm:px-6 lg:px-8">
      <button
        type="button"
        className="-m-2.5 p-2.5 text-gray-700 lg:hidden dark:text-gray-300"
        onClick={toggleSidebar}
      >
        <span className="sr-only">Open sidebar</span>
        <Menu className="h-6 w-6" />
      </button>

      {/* Separator */}
      <div className="h-6 w-px bg-gray-200 lg:hidden dark:bg-gray-700" />

      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        <div className="relative flex flex-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            className="block h-full w-full border-0 py-0 pl-10 pr-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-500"
            placeholder="Search employees, departments, assets..."
            type="search"
            name="search"
            onFocus={openCommandPalette}
            readOnly
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
            <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-gray-100 px-1.5 font-mono text-[10px] font-medium text-gray-800 dark:bg-gray-700 dark:text-gray-300">
              <span className="text-xs">⌘</span>K
            </kbd>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-x-4 lg:gap-x-6">
        {/* Theme toggle */}
        <button
          type="button"
          className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500 dark:text-gray-500 dark:hover:text-gray-400"
          onClick={toggleTheme}
        >
          <span className="sr-only">Toggle theme</span>
          {theme === 'dark' ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>

        {/* Notifications */}
        <button
          type="button"
          className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500 dark:text-gray-500 dark:hover:text-gray-400"
        >
          <span className="sr-only">View notifications</span>
          <Bell className="h-5 w-5" />
        </button>

        {/* Separator */}
        <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200 dark:lg:bg-gray-700" />

        {/* Profile dropdown */}
        <div className="relative">
          <button
            type="button"
            className="-m-1.5 flex items-center p-1.5"
            onClick={() => setUserMenuOpen(!userMenuOpen)}
          >
            <span className="sr-only">Open user menu</span>
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-sm font-medium text-white">
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </span>
            </div>
            <span className="hidden lg:flex lg:items-center">
              <span className="ml-4 text-sm font-semibold leading-6 text-gray-900 dark:text-white" aria-hidden="true">
                {user?.firstName} {user?.lastName}
              </span>
            </span>
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 z-10 mt-2.5 w-32 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 dark:bg-gray-800 dark:ring-gray-100/5">
              <button
                className="block px-3 py-1 text-sm leading-6 text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700 w-full text-left"
                onClick={() => {
                  setUserMenuOpen(false)
                  window.location.href = '/profile'
                }}
              >
                <User className="inline h-4 w-4 mr-2" />
                Profile
              </button>
              <button
                className="block px-3 py-1 text-sm leading-6 text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700 w-full text-left"
                onClick={() => {
                  setUserMenuOpen(false)
                  window.location.href = '/settings'
                }}
              >
                <Settings className="inline h-4 w-4 mr-2" />
                Settings
              </button>
              <button
                className="block px-3 py-1 text-sm leading-6 text-gray-900 hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700 w-full text-left"
                onClick={() => {
                  setUserMenuOpen(false)
                  logout()
                }}
              >
                <LogOut className="inline h-4 w-4 mr-2" />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
