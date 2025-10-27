import { Box } from '@mui/material'
import Headers from '@/components/common/Header/Header'
import { Outlet } from 'react-router-dom'
export default function MainLayout() {
  return (
    <Box>
      <Headers />
      <main>
        <Outlet />
      </main>
    </Box>
  )
}
