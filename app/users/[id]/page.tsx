'use client'

import { useParams, useRouter } from 'next/navigation'
import { useUser } from '@/hooks/useUsers'
import { ArrowLeftIcon } from '@radix-ui/react-icons'

export default function UserDetailPage() {
  const params = useParams()
  const router = useRouter()
  const userId = parseInt(params.id as string, 10)
  const { data: user, isLoading, error } = useUser(userId)

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-600 dark:text-gray-400">Loading user...</div>
        </div>
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow border border-gray-200 dark:border-gray-800 p-6">
          <p className="text-red-600 dark:text-red-400">User not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => router.back()}
        className="flex items-center space-x-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 mb-6 transition-colors"
      >
        <ArrowLeftIcon className="w-5 h-5" />
        <span>Back to Users</span>
      </button>

      <div className="bg-white dark:bg-gray-900 rounded-lg shadow border border-gray-200 dark:border-gray-800 p-6">
        <div className="flex items-start space-x-6 mb-6">
          <div className="w-20 h-20 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
            <span className="text-purple-600 dark:text-purple-400 font-semibold text-2xl">
              {getInitials(user.name)}
            </span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {user.name}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Contact Information
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                <p className="text-gray-900 dark:text-white">{user.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                <p className="text-gray-900 dark:text-white">{user.phone}</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Company
            </h2>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Company Name</p>
              <p className="text-gray-900 dark:text-white">{user.company.name}</p>
            </div>
          </div>

          {user.address && (
            <div className="md:col-span-2">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Address
              </h2>
              <div className="space-y-2">
                {user.address.street && (
                  <p className="text-gray-900 dark:text-white">
                    {user.address.street}
                    {user.address.suite && `, ${user.address.suite}`}
                  </p>
                )}
                <p className="text-gray-900 dark:text-white">
                  {user.address.city}, {user.address.zipcode}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

