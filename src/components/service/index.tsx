import "./index.scss";
import Link from "next/link";
import Image from "next/image";
import Form from "@/shared/appForm"; 
import { useRouter, usePathname } from "next/navigation"; 
import React, { useState } from "react"; 
import { Dialog, DialogTitle, DialogContent, Box, IconButton, Typography } from "@mui/material"; 
import CloseIcon from "@mui/icons-material/Close";
import { MdOutlineMenuBook } from "react-icons/md";

// 🚀 RE-DEFINING THE INTERFACE HERE TO ENSURE TYPE SAFETY
export interface ServiceData {
  title?: string;
  description?: string;
  serviceImage: string;
  logoAlt: string;
  link: {
    href: string;
    label?: string;
  };
}

interface ServiceSectionProps {
  data: ServiceData[];
}

// Main Form Modal Component (Using MUI Dialog as an example)
const MainFormModal = ({ open, handleClose, serviceTitle }: { open: boolean, handleClose: () => void, serviceTitle: string }) => (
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
            <MdOutlineMenuBook className="me-1" /> Inquiry for: {serviceTitle}
          </DialogTitle>
          <IconButton onClick={handleClose}>
            <CloseIcon className="text-white" />
          </IconButton>
        </Box>
        <DialogContent sx={{ py: 3 }}>
          <Typography variant="h6" className="text-center mb-4">
            Please fill out the form below.
          </Typography>
          <Form />
        </DialogContent>
      </Box>
    </Dialog>
);

// ---

export default function Service({ data }: ServiceSectionProps) {
  // Use usePathname for current path in App Router
  const currentPathname = usePathname(); 
  const specialDealPath = "/special-deal-catering"; 

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");

  const handleCloseModal = () => setIsModalOpen(false);

  const handleButtonClick = (e: React.MouseEvent<HTMLAnchorElement>, item: ServiceData) => {
    // Check if the current page path matches the special deal path
    if (currentPathname === specialDealPath) { 
      e.preventDefault(); 
      e.stopPropagation(); 

      setModalTitle(item.title || "Special Deal Service");
      setIsModalOpen(true);
      console.log(`Modal opened for: ${item.title}`);
    }
  };
  
  // Determine if we are currently on the special deal page
  const isOnSpecialDealPage = currentPathname === specialDealPath;


  return (
    <>
      <section id="service" className="service-area pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-red-900 uppercase">
            Services
          </h2>
          <div className="w-16 h-1 bg-red-900 mx-auto mb-6 mt-2"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 💡 FIX: Explicitly using the item type via the `data` prop's type. 
               No changes needed here if ServiceData and ServiceSectionProps are defined. */}
            {data.map((item, index) => (
              <div
                key={index}
                className="bg-card dark:bg-[#1e1e1e] rounded-xl hover:scale-105 border border-gray-100 p-4 hover:shadow-lg transition duration-200 flex justify-between flex-col items-center"
              >
                <div className="text-center">
                  <div className="flex justify-center items-start">
                    <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-4">
                      <Image
                        width={30}
                        height={30}
                        className=""
                        src={item.serviceImage}
                        alt={item.logoAlt}
                      />
                    </div>
                  </div>
                  {item.title && (
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {item.title}
                    </h3>
                  )}
                  {item.description && (
                    <p className="text-sm leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
                
                {item.link.label && (
                  <a
                    className="w-full text-center block bg-red-800 mt-6 text-white py-2.5 px-4 rounded font-medium hover:bg-red-800 transition-colors duration-200 cursor-pointer"
                    href={item.link.href} 
                    onClick={(e) => handleButtonClick(e, item)}
                    aria-label={isOnSpecialDealPage ? `Inquire about ${item.title}` : `Explore Catering for ${item.title}`}
                  >
                    {item.link.label}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <MainFormModal 
        open={isModalOpen} 
        handleClose={handleCloseModal} 
        serviceTitle={modalTitle} 
      />
    </>
  );
}