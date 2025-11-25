import { Box } from '@mui/material'
import Headers from '@/components/common/Header/Header'
import { Outlet, useLoaderData } from 'react-router-dom'
import { useEffect } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { commonApi } from '@/service/common.service'
import { useAlertStore } from '@/store/alert'
import { useAuthStore } from '@/store/useAuth'
import { useCommon } from '@/hooks/useCommon'

export default function MainLayout() {
  const { startLoading } = useAppStore()
  const { showDialog } = useAlertStore()
  const { setLoginInfo } = useAuthStore()
  const { fetchShopUsage } = useCommon()
  const currentUser = useLoaderData()
  const getMenuData = async () => {
    try {
      startLoading(true)
      const payload = {
        shopUserRoleId: 0,
        countryCode: 'KR',
        solutionId: 3002,
        userRoleCode: 'MASTER',
        serviceTypeCode: 'SV_PRO',
        businessTypeCode: 'BS_HAI',
      }
      await commonApi.getMenu(payload)
    } catch (error) {
      showDialog(error)
    } finally {
      startLoading(false)
    }
  }

  const initialize = async () => {
    setLoginInfo(currentUser)
    console.log('current', currentUser)

    await Promise.all([fetchShopUsage(), getMenuData()])
  }
  useEffect(() => {
    initialize()
  }, [])

  return (
    <Box>
      <Headers />
      <main>
        <Outlet />
      </main>
    </Box>
  )
}
