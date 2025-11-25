import './App.css'
import { RouterProvider } from 'react-router-dom'
import Loading from '@/components/common/Loading'
import { useAppStore } from '@/store/useAppStore'
import { Suspense } from 'react'
import routers from '@/routes'
import DialogMessage from '@/components/common/DialogMessage/DialogMessage'
import { useAlertStore } from '@/store/alert'
function App() {
  const isLoading = useAppStore((state) => state.isLoading)
  const { isOpen, message } = useAlertStore()
  return (
    <>
      {isLoading && <Loading fullScreen={isLoading} />}
      <Suspense fallback={!isLoading && <Loading fullScreen />}>
        <RouterProvider router={routers} />
      </Suspense>

      <DialogMessage isOpen={isOpen} message={message} />
    </>
  )
}

export default App
