import type { ILoginResponse, IShopInfo, IUserInfo } from '@/types/auth.type'
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { simpleSessionStorage } from '@/utils/common'
type AppStoreType = {
  userInfo: IUserInfo | null
  shopInfo: IShopInfo | null
  isLogedIn: boolean
  setLoginInfo: (data: ILoginResponse) => void
}

const setLoginInfoToLS = (data: ILoginResponse) => {
  simpleSessionStorage('currentInfo').set(data)
  simpleSessionStorage('isLoggedIn').set(true)
}
export const useAuthStore = create<AppStoreType>()(
  devtools((set) => ({
    userInfo: null,
    shopInfo: null,
    isLogedIn: false,

    setLoginInfo: (data: ILoginResponse) => {
      setLoginInfoToLS(data)
      set((state) => ({
        ...state,
        userInfo: data.userAuthInfo,
        shopInfo: data.shopBasicInfo,
        isLogedIn: true,
      }))
    },
  })),
)
