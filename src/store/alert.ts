import type { errorMessage } from '@/types/ApiResponse'
import { create } from 'zustand'

export interface IAlertStore {
  queue: string[]
  isOpen: boolean
  message: string
  showDialog: (message: any) => void
  hideDialog: () => void
}

const transferErrorMessage = (message: errorMessage[] | string) => {
  if (typeof message === 'string') {
    return message
  }

  return message[0].errorMessage
}
export const useAlertStore = create<IAlertStore>((set, get) => ({
  queue: [],
  isOpen: false,
  message: '',

  showDialog: (message: any) => {
    const errorMessage = transferErrorMessage(message)
    set((state: IAlertStore) => ({ ...state, isOpen: true, message: errorMessage }))
  },

  hideDialog: () => {
    set((state) => ({ ...state, isOpen: false, message: '' }))
  },
}))
