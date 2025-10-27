import { Box, Button, Typography } from '@mui/material'
import { Receipt } from '@mui/icons-material'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface MenuItem {
  label: string
  icon?: React.ReactNode
  color?: string
}

interface MenuColumn {
  title: string
  items: MenuItem[]
  iconColor: string
}

export default function NavigationBar() {
  const [activeMenu, setActiveMenu] = useState<string>('SALES')
  const [isShowMenu, setIsShowMenu] = useState(false)

  // Hooks
  useEffect(() => {
    document.addEventListener('click', handleToggleMenu)
  }, [])

  // Methods
  const handleClickMenu = (type: string) => {
    setIsShowMenu(true)
    setActiveMenu(type)
  }

  const handleToggleMenu = (e: MouseEvent) => {
    if (!(e.target as HTMLElement)?.classList?.contains('menu-item')) {
      setIsShowMenu(false)
    }
  }
  const topMenuItems = [
    'SALES',
    'CLIENTS',
    'STAFF',
    'INVENTORY',
    'EXPENDITURE',
    'REPORT',
    'SETUP',
    'SUPPORT',
    'HELP',
  ]

  const salesMenuColumns: MenuColumn[] = [
    {
      title: 'SALES REPORT',
      iconColor: '#f9a825',
      items: [{ label: 'Overall Sales' }, { label: 'Sales By Staff' }, { label: 'Sales By Item' }],
    },
    {
      title: 'SALES HISTORY',
      iconColor: '#ec407a',
      items: [
        { label: 'Sales History' },
        { label: 'Outstanding' },
        { label: 'Sales Transfer History' },
      ],
    },
    {
      title: 'EDIT AND DELETE HISTORY',
      iconColor: '#4dd0e1',
      items: [{ label: 'Edit and Delete History' }],
    },
  ]

  return (
    <Box>
      {/* Top Navigation Bar */}
      <Box
        sx={{
          backgroundColor: '#455a64',
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
          minHeight: '48px',
          position: 'relative',
        }}
        className="head-menu"
      >
        {topMenuItems.map((item) => (
          <Button
            key={item}
            onClick={() => handleClickMenu(item)}
            sx={{
              color: 'white',
              fontWeight: activeMenu === item ? 600 : 400,
              fontSize: '13px',
              padding: '12px 20px',
              borderRadius: 0,
              textTransform: 'none',
              borderBottom: activeMenu === item ? '3px solid #4dd0e1' : 'none',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
              },
            }}
            className="menu-item"
          >
            {item}
          </Button>
        ))}
      </Box>

      {/* Submenu Section */}
      <AnimatePresence>
        {isShowMenu && (
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <Box
              sx={{
                backgroundColor: '#37474f',
                padding: '32px 24px',
                minHeight: '300px',
                display: 'flex',
                gap: 4,
                zIndex: 100,
                position: 'absolute',
              }}
            >
              {/* Menu Columns */}
              {salesMenuColumns.map((column, index) => (
                <Box key={index} sx={{ flex: 1 }} className="menu-item">
                  {/* Column Title */}
                  <Typography
                    sx={{
                      color: 'white',
                      fontSize: '14px',
                      fontWeight: 600,
                      marginBottom: 3,
                      borderBottom: '2px solid rgba(255,255,255,0.3)',
                      paddingBottom: 1,
                      letterSpacing: '0.5px',
                    }}
                  >
                    {column.title}
                  </Typography>

                  {/* Menu Items */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {column.items.map((item, itemIndex) => (
                      <Button
                        key={itemIndex}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'flex-start',
                          gap: 2,
                          padding: '12px 16px',
                          backgroundColor: 'rgba(255,255,255,0.05)',
                          borderRadius: '8px',
                          textTransform: 'none',
                          '&:hover': {
                            backgroundColor: 'rgba(255,255,255,0.1)',
                          },
                        }}
                      >
                        {/* Icon */}
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: '50%',
                            backgroundColor: column.iconColor,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <Receipt sx={{ color: 'white', fontSize: 20 }} />
                        </Box>

                        {/* Label */}
                        <Typography
                          sx={{
                            color: 'white',
                            fontSize: '14px',
                            fontWeight: 400,
                            textAlign: 'left',
                          }}
                        >
                          {item.label}
                        </Typography>
                      </Button>
                    ))}
                  </Box>
                </Box>
              ))}
            </Box>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  )
}
