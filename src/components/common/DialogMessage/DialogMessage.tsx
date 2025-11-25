import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  DialogActions,
  Button,
  Alert,
} from '@mui/material'
import { useAlertStore } from '@/store/alert'
export default function DialogMessage({ isOpen, message }: { isOpen: boolean; message: string }) {
  const { hideDialog } = useAlertStore()
  const handleClose = () => {
    hideDialog()
  }
  return (
    <>
      <Dialog
        open={isOpen}
        PaperProps={{
          sx: {
            width: '600px',
          },
        }}
      >
        <DialogTitle>
          <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
            Alert
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Alert severity="error">{message}</Alert>
        </DialogContent>

        <DialogActions>
          <Button variant="contained" color="primary" onClick={handleClose}>
            Close
          </Button>
          {/* <Button type="submit" form="subscription-form">
            Subscribe
          </Button> */}
        </DialogActions>
      </Dialog>
    </>
  )
}
