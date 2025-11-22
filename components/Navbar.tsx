'use client'

import { useThemeStore } from '@/store/themeStore'
import { PersonIcon, SunIcon, MoonIcon, PlusIcon } from '@radix-ui/react-icons'
import { useEffect } from 'react'
import { useNavbar } from '@/contexts/NavbarContext'

export default function Navbar() {
  const { theme, toggleTheme } = useThemeStore()
  const { onAddUser } = useNavbar()

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  return (
    <nav className="w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-6">
            <h1 className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              JUMBO
            </h1>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                User Management
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Manage users, activity, and access
              </p>
            </div>
          </div>
    
          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onAddUser()
              }}
              className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              <div className="flex items-center">
                <PersonIcon className="w-5 h-5" />
                <PlusIcon className="w-4 h-4 -ml-1.5 -mt-1.5" />
              </div>
              <span>Add User</span>
            </button>
            <button
              onClick={toggleTheme}
              className="relative w-16 h-8 bg-gray-200 dark:bg-gray-700 rounded-full p-1 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
              aria-label="Toggle theme"
            >
              <div className="flex items-center justify-between w-full h-full px-1.5">
                <SunIcon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                <MoonIcon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              </div>
              <div
                className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 flex items-center justify-center ${
                  theme === 'light' ? 'translate-x-8 right-1' : 'translate-x-0 left-1'
                }`}
              >
                {theme === 'light' ? (
                  <SunIcon className="w-4 h-4 text-yellow-500" />
                ) : (
                  <MoonIcon className="w-4 h-4 text-gray-700" />
                )}
              </div>
            </button>
            <div className="flex items-center space-x-3 bg-gray-50 dark:bg-gray-800 px-4 py-2 rounded-lg">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                <span className="text-purple-600 dark:text-purple-400 font-semibold text-sm">
                  LG
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  Leanne Graham
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Logged in
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

