// app/components/ModalDialog.tsx
'use client';

import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';

type ModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function ModalDialog({ open, onClose }: ModalProps) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>🧠 MUI Modal in Next 13+</DialogTitle>
      <DialogContent>This modal is inside a client component.</DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
