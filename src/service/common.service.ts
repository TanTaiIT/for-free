import { readHttp } from '@/http/http'
import type { apiResponseType } from '@/types/ApiResponse'
import type { IShopUsage } from '@/types/common'
import type { IMenuPayload } from '@/types/global.type'
export const commonApi = {
  getMenu: async (payload: IMenuPayload) => {
    return await readHttp.post('admins/Menu/UserRole', payload)
  },

  shopUsage: async (payload: { shopId: number }): Promise<apiResponseType<IShopUsage>> => {
    return await readHttp.post('/adminsales/ShopUsage', payload)
  },
}
