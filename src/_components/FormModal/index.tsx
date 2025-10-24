"use client";

import { useState } from "react";
import { Box, Button, Dialog, DialogTitle, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { MdOutlineMenuBook } from "react-icons/md";
import Form from "@/shared/appForm";

type Props = {
  buttonClassName?: string;
  buttonLabel: string;
  initialOpen?: boolean;
  hideTitle?: boolean;
};

export default function FormModal({
  buttonClassName = "relative px-4 py-3 cursor-pointer items-center justify-center rounded overflow-hidden bg-red-800 text-white transition-all",
  buttonLabel,
  initialOpen = false,
  hideTitle = false
}: Props) {
  const [open, setOpen] = useState(initialOpen);

  return (
    <>
      <Button className={buttonClassName} onClick={() => setOpen(true)}>
        <span className="relative z-10">{buttonLabel}</span>
      </Button>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="xs" fullWidth>
        <Box>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            className="bg-[#a50d12] text-white"
            gap={3}
            px={2}
            pt={1.2}
            pb={1}
          >
            <DialogTitle sx={{ p: 0 }} className="flex gap-1 items-center">
              <MdOutlineMenuBook className="me-1" /> {buttonLabel}
            </DialogTitle>

            <IconButton onClick={() => setOpen(false)}>
              <CloseIcon className="text-white" />
            </IconButton>
          </Box>

          <div className="p-4">
            <Form hideTitle={hideTitle} />
          </div>
        </Box>
      </Dialog>
    </>
  );
}
