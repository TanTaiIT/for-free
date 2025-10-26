import Router from './routes'
import './App.css'
import { BrowserRouter } from 'react-router-dom'
import Loading from '@/components/common/Loading'
import { useAppStore } from '@/store/useAppStore'
import { Suspense } from 'react'

function App() {
  const isLoading = useAppStore((state) => state.isLoading)
  console.log('isLoading', isLoading)
  return (
    <>
      <BrowserRouter>
        {isLoading && <Loading fullScreen={isLoading} />}
        <Suspense fallback={!isLoading && <Loading fullScreen />}>
          <Router />
        </Suspense>
      </BrowserRouter>
    </>
  )
}

export default App
