import Home from '@/views/Home'
import Login from '@/views/Login'
import MainLayout from '@/layout/MainLayout'
import { createBrowserRouter } from 'react-router-dom'

const routers = [
  {
    path: '/login',
    element: <Login />,
  },

  {
    path: '/',
    element: <MainLayout />,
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
