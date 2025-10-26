import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'
import { BASE_URL } from '@/config/env.config'
import type { apiResponseType } from '@/types/ApiResponse'
const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
}
class HTTP {
  private instance: AxiosInstance
  type: string
  constructor(type: string) {
    this.type = type
    this.instance = axios.create({
      baseURL: BASE_URL,
      headers: DEFAULT_HEADERS,
      timeout: 10000,
    })

    this.instance.interceptors.response.use(
      (response) => {
        const data = response.data as apiResponseType<any>
        if (data && data.isOK === false) {
          const error = data.errorMessages
          throw error
        }

        return response
      },
      (error) => {
        return Promise.reject(error)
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
