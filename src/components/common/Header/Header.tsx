import { AppBar, Toolbar, Box, Button, IconButton, Avatar, MenuItem, Menu } from '@mui/material'
import {
  CalendarMonth,
  Phone,
  Home,
  Headset,
  Notifications,
  Edit,
  AttachMoney,
  KeyboardArrowDown,
} from '@mui/icons-material'
import { useState } from 'react'
import NavigationBar from '@/components/common/Menu/NavigationBar'
// import Menu from '@/components/common/Menu/Menu'

export default function Header() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  return (
    <>
      <AppBar
        position="static"
        sx={{
          backgroundColor: 'white',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', padding: '8px 24px' }}>
          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <img src="/images/applogo-ahaplus.png" alt="AHA PLUS" style={{ height: '40px' }} />
          </Box>

          {/* Center Navigation Buttons */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="contained"
              startIcon={<Edit />}
              sx={{
                backgroundColor: '#5dade2',
                color: 'white',
                textTransform: 'none',
                borderRadius: '8px',
                padding: '8px 24px',
                '&:hover': {
                  backgroundColor: '#4a9fd5',
                },
              }}
            >
              Sales
            </Button>
            <Button
              variant="contained"
              startIcon={<CalendarMonth />}
              sx={{
                backgroundColor: '#5dade2',
                color: 'white',
                textTransform: 'none',
                borderRadius: '8px',
                padding: '8px 24px',
                '&:hover': {
                  backgroundColor: '#4a9fd5',
                },
              }}
            >
              Calendar
            </Button>
            <IconButton
              sx={{
                backgroundColor: '#f9ca3b',
                borderRadius: '8px',
                width: '48px',
                height: '48px',
                '&:hover': {
                  backgroundColor: '#e6b82e',
                },
              }}
            >
              <AttachMoney sx={{ color: 'white' }} />
            </IconButton>
          </Box>

          {/* Right Side Icons */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton
              sx={{
                backgroundColor: '#a8d5a3',
                width: '48px',
                height: '48px',
                '&:hover': {
                  backgroundColor: '#95c490',
                },
              }}
            >
              <Phone sx={{ color: 'white' }} />
            </IconButton>
            <IconButton
              sx={{
                backgroundColor: '#a8d5a3',
                width: '48px',
                height: '48px',
                '&:hover': {
                  backgroundColor: '#95c490',
                },
              }}
            >
              <Home sx={{ color: 'white' }} />
            </IconButton>
            <IconButton
              sx={{
                backgroundColor: '#5dade2',
                width: '48px',
                height: '48px',
                '&:hover': {
                  backgroundColor: '#4a9fd5',
                },
              }}
            >
              <Headset sx={{ color: 'white' }} />
            </IconButton>
            <IconButton
              sx={{
                backgroundColor: '#f08a8a',
                width: '48px',
                height: '48px',
                '&:hover': {
                  backgroundColor: '#e77777',
                },
              }}
            >
              <Notifications sx={{ color: 'white' }} />
            </IconButton>

            {/* User Profile Menu */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
                padding: '4px 12px',
                borderRadius: '24px',
                '&:hover': {
                  backgroundColor: '#f5f5f5',
                },
              }}
              onClick={handleMenuOpen}
            >
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  backgroundColor: '#666',
                  marginRight: '8px',
                }}
              >
                V
              </Avatar>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  color: '#333',
                  fontSize: '14px',
                }}
              >
                va_cn1kr
                <KeyboardArrowDown sx={{ ml: 0.5 }} />
              </Box>
            </Box>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
            >
              <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
              <MenuItem onClick={handleMenuClose}>Settings</MenuItem>
              <MenuItem onClick={handleMenuClose}>Logout</MenuItem>
            </Menu>

            {/* Menu Icon */}
            <IconButton
              sx={{
                border: '2px solid #ddd',
                borderRadius: '8px',
                width: '48px',
                height: '48px',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                <Box sx={{ width: '20px', height: '2px', backgroundColor: '#333' }} />
                <Box sx={{ width: '20px', height: '2px', backgroundColor: '#333' }} />
                <Box sx={{ width: '20px', height: '2px', backgroundColor: '#333' }} />
              </Box>
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
      <NavigationBar />
    </>
  )
}
