import { Route, Routes } from 'react-router-dom'
import Home from '@/views/Home'
import Login from '@/views/Login'
export default function Router() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<Home />} path="/" />
    </Routes>
  )
}
