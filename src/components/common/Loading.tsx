import { Box, CircularProgress, Typography } from '@mui/material'

interface LoadingProps {
  size?: number
  text?: string
  fullScreen?: boolean
  color?: 'primary' | 'secondary' | 'inherit'
}

export default function Loading({
  size = 40,
  text = 'Loading...',
  fullScreen = false,
  color = 'primary',
}: LoadingProps) {
  const content = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
      }}
    >
      <CircularProgress size={size} color={color} />
      {text && (
        <Typography variant="body2" color="text.secondary">
          {text}
        </Typography>
      )}
    </Box>
  )

  if (fullScreen) {
    return (
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          zIndex: 9999,
        }}
      >
        {content}
      </Box>
    )
  }
}
