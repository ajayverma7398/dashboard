import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { ActivityLogEntry } from '@/types/user'

interface ActivityLogStore {
  logs: ActivityLogEntry[]
  addLog: (action: 'added' | 'edited' | 'deleted', userName: string) => void
  clearLogs: () => void
}

export const useActivityLogStore = create<ActivityLogStore>()(
  persist(
    (set) => ({
      logs: [],
      addLog: (action, userName) =>
        set((state) => ({
          logs: [
            {
              id: Date.now().toString(),
              action,
              userName,
              timestamp: new Date(),
            },
            ...state.logs,
          ],
        })),
      clearLogs: () => set({ logs: [] }),
    }),
    {
      name: 'activity-log-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)

