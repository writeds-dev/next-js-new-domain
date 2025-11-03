
'use client'; 

import React, { useState } from 'react';
import { Button, Dialog, DialogContent, DialogTitle, Box, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { MdOutlineMenuBook } from "react-icons/md";
import Form from "@/shared/appForm"; 

const SpecialFormModal = ({ open, handleClose }: { open: boolean, handleClose: () => void }) => (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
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
            <MdOutlineMenuBook className="me-1" /> Special Deal Inquiry
          </DialogTitle>
          <IconButton onClick={handleClose}>
            <CloseIcon className="text-white" />
          </IconButton>
        </Box>
        <DialogContent sx={{ py: 3 }}>
          <Typography variant="h6" className="text-center mb-4">
            Get your exclusive Tabla Catering Offer!
          </Typography>
          <Form /> {/* Your main form component goes here */}
        </DialogContent>
      </Box>
    </Dialog>
);
// -----------------------------------------------------------------------------

/**
 * CTA component for the Tabla Special Deal Catering.
 * Clicking the button opens the main form modal.
 */
export default function SpecialDealCta() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setIsModalOpen(true);
    };

    const handleCloseModal = () => setIsModalOpen(false);

    return (
        <>
            <div className="flex justify-center py-8">
                <Button
                    onClick={handleOpenModal}
                    variant="contained"
                    color="primary"
                    className="bg-red-800 hover:bg-red-900 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105"
                    aria-label="Click to inquire about our special catering deal and open the main form"

                    type="button" 
                    sx={{ 
                        backgroundColor: '#a50d12', // Red-900 equivalent for MUI
                        '&:hover': { backgroundColor: '#8b0c10' }
                    }}
                >
                    Inquire About Our Special Deal Now!
                </Button>
            </div>
            
            {/* Render the modal controlled by local state */}
            <SpecialFormModal 
                open={isModalOpen} 
                handleClose={handleCloseModal} 
            />
        </>
    );
}