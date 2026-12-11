import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const MAX_RECENT = 12

interface HistoryState {
  recentIds: number[]
  addRecent: (id: number) => void
  clearRecent: () => void
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set) => ({
      recentIds: [],
      addRecent: (id) =>
        set((state) => ({
          recentIds: [id, ...state.recentIds.filter((rId) => rId !== id)].slice(0, MAX_RECENT),
        })),
      clearRecent: () => set({ recentIds: [] }),
    }),
    {
      name: 'history-storage',
    },
  ),
)
