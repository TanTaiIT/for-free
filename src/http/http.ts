import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios'
import { BASE_URL } from '@/config/env.config'
import type { apiResponseType } from '@/types/ApiResponse'
import { mapResponseData, simpleSessionStorage } from '@/utils/common'
import type { ILoginResponse } from '@/types/auth.type'
const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
}

const currentUser = () => {
  const currentUser = simpleSessionStorage('currentInfo').get() as ILoginResponse
  return currentUser
}
class HTTP {
  private instance: AxiosInstance
  type: string
  constructor(type: string) {
    this.type = type
    this.instance = axios.create({
      baseURL: BASE_URL,
      timeout: 10000,
      headers: {
        ...DEFAULT_HEADERS,
      },
    })

    this.instance.interceptors.request.use((config) => {
      const user = currentUser()
      if (user?.userAuthInfo?.authToken) {
        config.headers.Authorization = `Bearer ${user.userAuthInfo.authToken}`
      }
      return config
    })

    this.instance.interceptors.response.use(
      (response) => {
        const data = response.data as apiResponseType<any>
        if (data && data.isOK === false) {
          const error = data.errorMessages
          throw error
        }

        return mapResponseData(response)
      },
      (error) => {
        throw error.message
      },
    )
  }

  get(url: string, config?: AxiosRequestConfig) {
    return this.instance.get(`${this.type}/v1/${url}`, config)
  }

  post<T>(url: string, payload: T, config?: AxiosRequestConfig) {
    return this.instance.post<T>(`${this.type}/v1/${url}`, payload, config)
  }

  put<T>(url: string, payload: T, config?: AxiosRequestConfig) {
    return this.instance.put(`${this.type}/v1/${url}`, payload, config)
  }
}

class TypeHTTP extends HTTP {
  constructor(type: string) {
    super(type)
  }
}

const cmdHttp = new TypeHTTP('cmd')
const aggrHttp = new TypeHTTP('aggr')
const readHttp = new TypeHTTP('read')

export { cmdHttp, readHttp, aggrHttp }
