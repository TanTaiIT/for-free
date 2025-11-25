import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  List,
  ListItem,
  ListItemText,
  Divider,
  IconButton,
  Stack,
} from '@mui/material'
import { Phone, Support, Chat, Diamond, Dashboard } from '@mui/icons-material'

export default function Home() {
  return (
    <Box sx={{ p: 3, backgroundColor: '#e8e9ed', minHeight: '100vh' }}>
      {/* Top Row */}
      <Grid container spacing={2} sx={{ mb: 2, display: 'flex', flexDirection: 'row', gap: 2 }}>
        {/* AHASOFT Section */}
        <Grid sx={{ width: '30%', background: '#fff', borderLeft: '4px solid #f9a825' }}>
          <Card
            sx={{
              boxShadow: 'none',
            }}
          >
            <CardContent>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  mb: 2,
                }}
              >
                <Box
                  sx={{
                    width: 4,
                    height: 24,
                    backgroundColor: '#f9a825',
                  }}
                />
                <Typography variant="h6" fontWeight="bold">
                  AHASOFT
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  Solution Fee:{' '}
                  <Typography component="span" color="primary" sx={{ cursor: 'pointer' }}>
                    Automatic Transfer
                  </Typography>
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="body2">
                    Netmoney:{' '}
                    <Typography component="span" fontWeight="bold" color="#f57c00">
                      884,951
                    </Typography>
                  </Typography>
                  <Button
                    size="small"
                    variant="outlined"
                    sx={{
                      textTransform: 'none',
                      fontSize: '0.75rem',
                      py: 0,
                      minWidth: 'auto',
                      px: 1.5,
                    }}
                  >
                    Charge
                  </Button>
                </Box>
              </Box>

              <Box>
                <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1 }}>
                  Client Support
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Phone sx={{ fontSize: 18, color: '#666' }} />
                    <Typography variant="body2" color="#f57c00" fontWeight="bold">
                      1544-4634
                    </Typography>
                  </Box>
                  <Button
                    size="small"
                    startIcon={<Support sx={{ fontSize: 16 }} />}
                    sx={{
                      textTransform: 'none',
                      fontSize: '0.75rem',
                      color: '#1976d2',
                    }}
                  >
                    Remote Support
                  </Button>
                  <IconButton
                    size="small"
                    sx={{
                      backgroundColor: '#ff5252',
                      color: 'white',
                      '&:hover': { backgroundColor: '#ff1744' },
                      width: 32,
                      height: 32,
                    }}
                  >
                    <Chat sx={{ fontSize: 16 }} />
                  </IconButton>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* AHASOFT NOTICE Section */}
        <Grid sx={{ width: '30%' }}>
          <Card
            sx={{
              borderLeft: '4px solid #66bb6a',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            }}
          >
            <CardContent>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  mb: 2,
                }}
              >
                <Box
                  sx={{
                    width: 4,
                    height: 24,
                    backgroundColor: '#66bb6a',
                  }}
                />
                <Typography variant="h6" fontWeight="bold">
                  AHASOFT NOTICE
                </Typography>
              </Box>

              <List dense sx={{ py: 0 }}>
                {[
                  'test image abcd',
                  'test image',
                  'hihi hehe',
                  'Rin beta handsome is the better kaka kaka kaka 🔒',
                  'minh ahasoft notice 🔒',
                ].map((notice, index) => (
                  <ListItem
                    key={index}
                    sx={{
                      px: 0,
                      py: 0.5,
                      borderBottom: index < 4 ? '1px solid #e0e0e0' : 'none',
                    }}
                  >
                    <ListItemText
                      primary={
                        <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>
                          {notice}
                        </Typography>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* SYSTEM BANNER Section */}
        <Grid sx={{ width: '30%' }}>
          <Card
            sx={{
              borderLeft: '4px solid #42a5f5',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              height: '100%',
            }}
          >
            <CardContent>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  mb: 2,
                }}
              >
                <Box
                  sx={{
                    width: 4,
                    height: 24,
                    backgroundColor: '#42a5f5',
                  }}
                />
                <Typography variant="h6" fontWeight="bold">
                  SYSTEM BANNER
                </Typography>
              </Box>
              <Box
                sx={{
                  minHeight: 150,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  No banners available
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Bottom Row */}
      <Grid container spacing={2} sx={{ alignItems: 'stretch', display: 'flex' }}>
        {/* HEADQUARTERS NOTICE Section */}
        <Grid sx={{ width: '30%', alignSelf: 'stretch' }}>
          <Card
            sx={{
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            }}
          >
            <CardContent>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  mb: 2,
                }}
              >
                <Diamond sx={{ color: '#ec407a', fontSize: 20 }} />
                <Typography variant="h6" fontWeight="bold" sx={{ color: '#ec407a' }}>
                  HEADQUARTERS NOTICE
                </Typography>
              </Box>

              <List dense sx={{ py: 0 }}>
                {[
                  { label: 'test1', color: '#ec407a' },
                  { label: 'test', color: '#ec407a' },
                ].map((item, index) => (
                  <ListItem key={index} sx={{ px: 0, py: 1 }}>
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: item.color,
                        mr: 1,
                      }}
                    />
                    <ListItemText primary={<Typography variant="body2">{item.label}</Typography>} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* BRANCH BOARD Section */}
        <Grid sx={{ width: '30%', alignSelf: 'stretch' }}>
          <Card
            sx={{
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            }}
          >
            <CardContent>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  mb: 2,
                }}
              >
                <Dashboard sx={{ color: '#7e57c2', fontSize: 20 }} />
                <Typography variant="h6" fontWeight="bold" sx={{ color: '#7e57c2' }}>
                  BRANCH BOARD
                </Typography>
              </Box>

              <List dense sx={{ py: 0 }}>
                {[
                  { label: 'test1', color: '#7e57c2' },
                  { label: 'test', color: '#7e57c2' },
                ].map((item, index) => (
                  <ListItem key={index} sx={{ px: 0, py: 1 }}>
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: item.color,
                        mr: 1,
                      }}
                    />
                    <ListItemText primary={<Typography variant="body2">{item.label}</Typography>} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* BOOKING TODAY Section */}
        <Grid sx={{ width: '30%', alignSelf: 'stretch' }}>
          <Card
            sx={{
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            }}
          >
            <CardContent>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  mb: 2,
                }}
              >
                <Diamond sx={{ color: '#26a69a', fontSize: 20 }} />
                <Typography variant="h6" fontWeight="bold" sx={{ color: '#26a69a' }}>
                  BOOKING TODAY
                </Typography>
              </Box>

              <Stack spacing={1.5}>
                {[
                  { label: 'Total', value: '0' },
                  { label: 'Canceled', value: '0' },
                  { label: 'No Show', value: '0' },
                ].map((item, index) => (
                  <Box key={index}>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <Typography variant="body2">{item.label}</Typography>
                      <Typography variant="h6" fontWeight="bold">
                        {item.value}
                      </Typography>
                    </Box>
                    {index < 2 && <Divider sx={{ mt: 1 }} />}
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}
