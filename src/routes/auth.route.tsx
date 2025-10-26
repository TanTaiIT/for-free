// import Login from '@/views/Login.tsx'
import Login from './../views/Login'
import { Route } from 'react-router-dom'
export const authRoute = () => {
  return <Route path="/login" element={<Login />} />
}
