import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../store/useStore'
import { 
  Search, 
  Users, 
  Building2, 
  Package, 
  Calendar, 
  FileText,
  X,
  Command
} from 'lucide-react'

const searchItems = [
  { id: 'employees', name: 'Employees', icon: Users, href: '/employees' },
  { id: 'departments', name: 'Departments', icon: Building2, href: '/employees' },
  { id: 'assets', name: 'Assets', icon: Package, href: '/assets' },
  { id: 'leave', name: 'Leave Requests', icon: Calendar, href: '/leave' },
  { id: 'timesheets', name: 'Timesheets', icon: FileText, href: '/timesheets' },
]

export function CommandPalette() {
  const { commandPaletteOpen, setCommandPaletteOpen } = useStore()
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const navigate = useNavigate()

  const filteredItems = searchItems.filter(item =>
    item.name.toLowerCase().includes(query.toLowerCase())
  )

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setCommandPaletteOpen(true)
      }
      
      if (event.key === 'Escape') {
        setCommandPaletteOpen(false)
      }
      
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setSelectedIndex(prev => 
          prev < filteredItems.length - 1 ? prev + 1 : 0
        )
      }
      
      if (event.key === 'ArrowUp') {
        event.preventDefault()
        setSelectedIndex(prev => 
          prev > 0 ? prev - 1 : filteredItems.length - 1
        )
      }
      
      if (event.key === 'Enter' && filteredItems.length > 0) {
        event.preventDefault()
        const selectedItem = filteredItems[selectedIndex]
        if (selectedItem) {
          navigate(selectedItem.href)
          setCommandPaletteOpen(false)
          setQuery('')
          setSelectedIndex(0)
        }
      }
    }

    if (commandPaletteOpen) {
      document.addEventListener('keydown', handleKeyDown)
      return () => document.removeEventListener('keydown', handleKeyDown)
    }
  }, [commandPaletteOpen, filteredItems, selectedIndex, navigate, setCommandPaletteOpen])

  if (!commandPaletteOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-20">
      <div className="min-h-screen px-4 text-center sm:block sm:p-0">
        <div 
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={() => setCommandPaletteOpen(false)}
        />
        
        <div className="inline-block transform overflow-hidden rounded-2xl bg-white dark:bg-gray-800 text-left align-bottom shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:align-middle">
          <div className="relative">
            <div className="flex items-center border-b border-gray-200 dark:border-gray-700 px-4 py-3">
              <Search className="h-5 w-5 text-gray-400 mr-3" />
              <input
                type="text"
                placeholder="Search employees, departments, assets..."
                className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder-gray-500"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
              <button
                onClick={() => setCommandPaletteOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {filteredItems.length > 0 ? (
                <div className="py-2">
                  {filteredItems.map((item, index) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        navigate(item.href)
                        setCommandPaletteOpen(false)
                        setQuery('')
                        setSelectedIndex(0)
                      }}
                      className={`w-full flex items-center px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 ${
                        index === selectedIndex ? 'bg-gray-100 dark:bg-gray-700' : ''
                      }`}
                    >
                      <item.icon className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900 dark:text-white">{item.name}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
                  <Search className="h-12 w-12 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
                  <p>No results found</p>
                  <p className="text-sm">Try searching for something else</p>
                </div>
              )}
            </div>
            
            <div className="border-t border-gray-200 dark:border-gray-700 px-4 py-2 text-xs text-gray-500 dark:text-gray-400">
              <div className="flex items-center justify-between">
                <span>Use ↑↓ to navigate, Enter to select</span>
                <div className="flex items-center space-x-2">
                  <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">⌘</kbd>
                  <span>+</span>
                  <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">K</kbd>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
