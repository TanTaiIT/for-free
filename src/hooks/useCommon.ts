import { useAppStore } from '@/store/useAppStore'
import { useAlertStore } from '@/store/alert'
import type { IShopUsage } from '@/types/common'
import { useState } from 'react'
import { useAuthStore } from '@/store/useAuth'
import { commonApi } from '@/service/common.service'
export const useCommon = () => {
  // Helpers
  const { startLoading } = useAppStore()
  const { showDialog } = useAlertStore()

  // State
  const [shopUsage, setShopUsage] = useState<IShopUsage | null>(null)
  const fetchShopUsage = async () => {
    try {
      startLoading(true)
      const payload = {
        shopId: useAuthStore.getState().shopInfo?.shopId ?? 0,
      }

      const response = await commonApi.shopUsage(payload)
      setShopUsage(response.result)
    } catch (error) {
      showDialog(error)
    } finally {
      startLoading(false)
    }
  }

  return {
    shopUsage,
    fetchShopUsage,
  }
}
