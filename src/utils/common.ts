import type { apiResponseType } from '@/types/ApiResponse'
import type { AxiosResponse } from 'axios'

export const mapResponseData = <T>(data: AxiosResponse): apiResponseType<T> => {
  return {
    isOK: data.data.isOK,
    result: data.data.result,
    errorMessages: data.data.errorMessages,
  }
}

export const simpleSessionStorage = (key: string) => {
  return {
    get: () => {
      try {
        return JSON.parse(sessionStorage.getItem(key) || 'null')
      } catch (error) {
        return null
      }
    },

    set: <T>(value: T) => {
      sessionStorage.setItem(key, JSON.stringify(value))
    },

    delete: (key: string) => {
      sessionStorage.removeItem(key)
    },

    clear: () => {
      sessionStorage.clear()
    },
  }
}
