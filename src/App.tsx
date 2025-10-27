import './App.css'
import { BrowserRouter, RouterProvider } from 'react-router-dom'
import Loading from '@/components/common/Loading'
import { useAppStore } from '@/store/useAppStore'
import { Suspense } from 'react'
import routers from '@/routes'

function App() {
  const isLoading = useAppStore((state) => state.isLoading)
  console.log('isLoading', isLoading)
  return (
    <>
      {isLoading && <Loading fullScreen={isLoading} />}
      <Suspense fallback={!isLoading && <Loading fullScreen />}>
        <RouterProvider router={routers} />
      </Suspense>
    </>
  )
}

export default App
