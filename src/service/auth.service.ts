import { aggrHttp } from '@/http/http'
export const authApi = {
  login: (payload: { userId: string; password: string; solutionId: number }) => {
    return aggrHttp.post('auth/Login/Subscriber?culture=en-US&ui-culture=en-US', payload)
  },
}

// https://ahasoft-salon-admin-http-aggregator-dev.azurewebsites.net/api/aggr/v1/auth/Login/Subscriber?culture=en-US&ui-culture=en-US
// https://ahasoft-salon-admin-http-aggregator-dev.azurewebsites.net/api/aggr/v1/auth/Login?Subscriber?culture=en-US&ui-culture=en-US
