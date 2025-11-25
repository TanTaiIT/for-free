import { Box, Button, Typography } from '@mui/material'
import { Receipt } from '@mui/icons-material'
import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MENU } from '@/constant/menu'
import clsx from 'clsx'

export default function NavigationBar() {
  const [activeMenu, setActiveMenu] = useState<string>('SALES')
  const [isShowMenu, setIsShowMenu] = useState(false)
  const [menuPos, setMenuPos] = useState({
    top: 0,
    left: 0,
  })
  const menuRef = useRef(null)

  // Hooks
  useEffect(() => {
    document.addEventListener('click', handleToggleMenu)
  }, [])

  // Methods
  const handleClickMenu = (event: React.MouseEvent<HTMLButtonElement>, type: string) => {
    setIsShowMenu(true)
    setActiveMenu(type)

    console.log('position', event.currentTarget.getBoundingClientRect())
    setMenuPos({
      left: event.currentTarget.getBoundingClientRect().left,
      top: event.currentTarget.getBoundingClientRect().top,
    })
  }

  const handleToggleMenu = (e: MouseEvent) => {
    if (!(e.target as HTMLElement)?.classList?.contains('menu-item')) {
      setIsShowMenu(false)
    }
  }

  const menuItems = useMemo(() => {
    return MENU[activeMenu as keyof typeof MENU].children.map((child) => ({
      label: child.label,
      children: child.children,
    }))
  }, [activeMenu])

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
        {Object.keys(MENU).map((item: string) => (
          <Button
            key={item}
            onMouseEnter={(event) => handleClickMenu(event, item)}
            sx={{
              color: 'white',
              fontWeight: activeMenu === item ? 600 : 400,
              fontSize: '13px',
              padding: '12px 40px',
              borderRadius: 0,
              textTransform: 'none',
              position: 'relative',
              borderBottom: activeMenu === item ? '3px solid #4dd0e1' : 'none',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
              },
            }}
            className={clsx('menu-item', {
              active: activeMenu === item,
            })}
          >
            {item}
          </Button>
        ))}
      </Box>

      {/* Submenu Section */}
      <AnimatePresence>
        {isShowMenu && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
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
                left: menuPos.left,
              }}
            >
              {/* Menu Columns */}
              {menuItems.map((column, index) => (
                <Box key={index} sx={{ flex: 1 }} className="menu-item" ref={menuRef}>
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
                    {column.label}
                  </Typography>

                  {/* Menu Items */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {column.children.map((item, itemIndex) => (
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
                            // backgroundColor: column.iconColor,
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
