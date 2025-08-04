import "./index.scss";
import Image from "next/image";
import React, { useState } from "react";
import {
   Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Typography,
  Box,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { IoCheckmarkDoneOutline } from "react-icons/io5";
import { MdOutlineMenuBook } from "react-icons/md";
interface MenuSection {
  title: string;
  description: string[];
  bgClass: string; // e.g. "pink-area", "green-area"
  bgBoxClass: string;  // e.g. "box-pink-area", "box-green-area"
  pdfUrl: string;
  ariaLabel: string;
  leftImage: {
    src: string;
    alt: string;
  };
  rightImage: {
    src: string;
    alt: string;
  };
}

interface MenuProps {
  sections: MenuSection[];
  subHeading?: string;
     conventionPlan?: {
    href: string;
    label?: string;
    innerText?: string;
  };
}

export default function Menu({ sections, subHeading, conventionPlan }: MenuProps) {
   const [email, setEmail] = useState("");
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [thankYouModalOpen, setThankYouModalOpen] = useState(false);

  const handleOpenForm = (e : any) => {
    e.preventDefault();
    setFormModalOpen(true);
  };

  const handleCloseForm = () => {
    setFormModalOpen(false);
  };

  const handleSubmit = () => {
    if (email.trim() !== "") {
      setFormModalOpen(false);
      setThankYouModalOpen(true);
    }
  };

  const handleCloseThankYou = () => {
    setThankYouModalOpen(false);
    setEmail(""); // clear input
  };

  return (
    <section id="menu" className="catering-menu-wrapper py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-red-900 uppercase">
          MENU
        </h2>
        <div className="w-16 h-1 bg-red-900 mx-auto mb-12 mt-2"></div>
      { subHeading &&  <h3 className="text-lg text-center max-w-4xl mx-auto mb-12 mt-[-20]">{subHeading}</h3>}
      </div>

      {sections.map((section, index) => (
        <article key={index} className={`${section.bgClass} mb-20`}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-wrap items-center justify-center relative">
              {/* Alternate layout by index */}
              {index % 2 === 1 && (
                <div className="image-area-width">
                  <div className="cat-left-onlyimg">
                    <Image
                      src={section.rightImage.src}
                      alt={section.rightImage.alt}
                      width={400}
                      height={370}
                    />
                  </div>
                </div>
              )}

              <div className="text-area-width">
                <div className={`${section.bgBoxClass} bg-red flex text-white`}>
                  <Image
                    src={section.leftImage.src}
                    alt={section.leftImage.alt}
                    width={200}
                    height={100}
                  />
                  <div className="catering-menu_decs">
                    <h2 className="catering-menu_heading text-[28px] font-bold mb-2">
                      {section.title}
                    </h2>
                    <ul className="mb-5 menu-list">
                      {section.description.map((point, idx) => (
                        <li key={idx} className="mb-2">
                          {point}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={section.pdfUrl}
                       onClick={handleOpenForm}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="catering-menu_start-button bg-white rounded py-2 px-3 text-red-900"
                      aria-label={section.ariaLabel}
                    >
                      View menu
                    </a>
                  </div>
                </div>
              </div>

              {index % 2 === 0 && (
                <div className="image-area-width">
                  <div className="cat-right-onlyimg">
                    <Image
                      src={section.rightImage.src}
                      alt={section.rightImage.alt}
                      width={400}
                      height={370}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>
      ))}

    { conventionPlan && <div className="text-white p-4 rounded-xl dark:text-white max-w-5xl mx-auto bg-red-800 flex items-center justify-between gap-4 mt-0"><span className="text-2xl">{conventionPlan.innerText}</span>  <a className="bg-white rounded py-3 px-6 text-red-900 inline-block text-center" href={conventionPlan.href}>{conventionPlan.label}</a></div> }
   
   
 {/* Email Form Modal */}
      <Dialog open={formModalOpen} onClose={handleCloseForm} maxWidth="xs" fullWidth>
        <Box>
              <Box display="flex" justifyContent="space-between" alignItems="center" className="bg-[#a50d12] text-white" gap={3} px={2} pt={1.2} pb={1}>
                <div>
                <DialogTitle sx={{ p: 0 }} className="flex gap-1 items-center"><MdOutlineMenuBook className="me-1" /> Download Menu</DialogTitle>
                {/* <p className="text-gray-700">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p> */}
                </div>
                <IconButton onClick={handleCloseForm}>
                  <CloseIcon className="text-white" />
                </IconButton>
              </Box>
              <DialogContent sx={{ pb: 1 }}>
                <div className="">
                 <div className="mb-4">
                <Typography variant="body2" mb={1}>
               Full Name
                </Typography>
                <TextField
                  label="Enter your Name"
                  type="name"
                  fullWidth
                  variant="outlined"
                />
                </div>
                 <div className="mb-4">
                <Typography variant="body2" mb={1}>
               Phone No.
                </Typography>
                <TextField
                  label="Enter your Phone No."
                  type="phone"
                  fullWidth
                  variant="outlined"
                />
                </div>
                </div>
                <div className="mb-4">
                <Typography variant="body2" mb={1}>
             Email ID
                </Typography>
                <TextField
                  label="Enter your Email ID"
                  type="email"
                  fullWidth
                  variant="outlined"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                </div>
              </DialogContent>
              <DialogActions sx={{ px: 3, pb: 2 }}>
                {/* <Button color="error" onClick={handleCloseForm}>Cancel</Button> */}
                <Button color="success" variant="contained" className="w-full" onClick={handleSubmit} disabled={!email.trim()}>
                  Submit
                </Button>
              </DialogActions>
        
        </Box>
      </Dialog>

      {/* Thank You Modal */}
      <Dialog open={thankYouModalOpen} onClose={handleCloseThankYou} maxWidth="xs" fullWidth>
        <Box textAlign="center" p={4}>
          <Typography variant="h5" gutterBottom>
             <div className="flex justify-center mb-4">
      <div className="bg-green-100 text-green-600 p-5 rounded-full">
       <IoCheckmarkDoneOutline className="text-4xl"  />
      </div>
    </div>
    
      <h4 className="text-center font-semibold">Thank You!</h4>
          </Typography>
          <Typography variant="body1" mb={3}>
            We&apos;ve just sent the link to your inbox. Please check your email.
          </Typography>
          <Button color="success" variant="contained" onClick={handleCloseThankYou}>
            Close
          </Button>
        </Box>
      </Dialog>

    </section>

  );
}
