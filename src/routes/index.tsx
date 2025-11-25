import Home from '@/views/Home'
import Login from '@/views/Login'
import MainLayout from '@/layout/MainLayout'
import { createBrowserRouter } from 'react-router-dom'
import { authLoader } from '@/routes/authLoader'

const routers = [
  {
    path: '/login',
    element: <Login />,
  },

  {
    path: '/',
    element: <MainLayout />,
    loader: authLoader,
    children: [
      {
        path: '/',
        element: <Home />,
      },
    ],
  },
]

const router = createBrowserRouter(routers)

export default router
