import { aggrHttp } from '@/http/http'
import type { apiResponseType } from '@/types/ApiResponse'
import type { ILoginResponse } from '@/types/auth.type'
export const authApi = {
  login: async (payload: {
    userId: string
    password: string
    solutionId: number
  }): Promise<apiResponseType<ILoginResponse>> => {
    return await aggrHttp.post('auth/Login/Subscriber?culture=en-US&ui-culture=en-US', payload)
  },
}

// https://ahasoft-salon-admin-http-aggregator-dev.azurewebsites.net/api/aggr/v1/auth/Login/Subscriber?culture=en-US&ui-culture=en-US
// https://ahasoft-salon-admin-http-aggregator-dev.azurewebsites.net/api/aggr/v1/auth/Login?Subscriber?culture=en-US&ui-culture=en-US
