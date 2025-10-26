import { create } from 'zustand'

type AppStoreType = {
  isLoading: boolean
  startLoading: (loading: boolean) => void
}
export const useAppStore = create<AppStoreType>((set) => ({
  isLoading: false,

  startLoading: (loading: boolean) => {
    set((state) => ({ ...state, isLoading: loading }))
  },
}))
