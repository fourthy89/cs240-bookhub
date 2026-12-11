import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface BookState {
  bookmarks: number[]
  toggleBookmark: (id: number) => void
  clearBookmarks: () => void
}

export const useBookStore = create<BookState>()(
  persist(
    (set) => ({
      bookmarks: [],
      toggleBookmark: (id) =>
        set((state) => ({
          bookmarks: state.bookmarks.includes(id)
            ? state.bookmarks.filter((bId) => bId !== id)
            : [...state.bookmarks, id],
        })),
      clearBookmarks: () => set({ bookmarks: [] }),
    }),
    {
      name: 'book-storage',
    },
  ),
)
