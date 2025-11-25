import { simpleSessionStorage } from '@/utils/common'
import { useEffect } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/useAuth'
export const ProtectRoute = () => {
  const navigation = useNavigate()
  const { isLogedIn, setLoginInfo } = useAuthStore()
  console.log('isLogined', isLogedIn)
  useEffect(() => {
    const currentUser = simpleSessionStorage('currentInfo').get()
    if (!currentUser) {
      navigation('/login')
      return
    }
    setLoginInfo(currentUser)
  }, [isLogedIn])

  if (isLogedIn) {
    return <Outlet />
  }

  return <Navigate to="/login" />
}
