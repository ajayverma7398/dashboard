'use client'

import { useActivityLogStore } from '@/store/activityLogStore'
import { format } from 'date-fns'

export default function ActivityLog() {
  const logs = useActivityLogStore((state) => state.logs)
  const clearLogs = useActivityLogStore((state) => state.clearLogs)

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'added':
        return '✓'
      case 'edited':
        return '✎'
      case 'deleted':
        return '✕'
      default:
        return '•'
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case 'added':
        return 'text-green-600 dark:text-green-400'
      case 'edited':
        return 'text-blue-600 dark:text-blue-400'
      case 'deleted':
        return 'text-red-600 dark:text-red-400'
      default:
        return 'text-gray-600 dark:text-gray-400'
    }
  }

  // Show only last 5 logs for compactness
  const recentLogs = logs.slice(0, 5)

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow border border-gray-200 dark:border-gray-800 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          Activity Log
        </h3>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {logs.length} {logs.length === 1 ? 'item' : 'items'}
        </span>
      </div>
      <div className="space-y-2 min-h-[100px]">
        {logs.length === 0 ? (
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center py-4">
            No activity yet
          </p>
        ) : (
          recentLogs.map((log) => (
            <div
              key={log.id}
              className="flex items-start space-x-2 p-2 rounded bg-gray-50 dark:bg-gray-800"
            >
              <span className={`text-xs font-bold ${getActionColor(log.action)}`}>
                {getActionIcon(log.action)}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-900 dark:text-white truncate">
                  <span className="font-medium">{log.userName}</span>
                  <span className={`ml-1 ${getActionColor(log.action)}`}>
                    {log.action === 'added' ? 'added' : log.action === 'edited' ? 'edited' : 'deleted'}
                  </span>
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {format(new Date(log.timestamp), 'MMM d, h:mm a')}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

