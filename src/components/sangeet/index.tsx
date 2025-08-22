"use client";
import { AiOutlineFileSearch } from "react-icons/ai";
import React, { useState } from "react";
import Image from "next/image";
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
import { MdOutlineMenuBook } from "react-icons/md";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { downloadSangeetMenu } from "@/shared/emailTemplate/sangeet";

// Form validation schema using Yup
const validationSchema = Yup.object({
  fullName: Yup.string().required("Full Name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
});

export default function Sangeet() {
      const [formModalOpen, setFormModalOpen] = useState(false);
    
      const [pdfUrl, setPdfUrl] = useState(
        "https://stag.tablacatering.com/shared/Sangeet.pdf"
      );
    
      const handleOpenForm = (e: any, pdfUrl: any) => {
        e.preventDefault();
        setPdfUrl(pdfUrl);
        setFormModalOpen(true);
      };
    
      // Close the form modal
      const handleCloseForm = () => {
        setFormModalOpen(false);
      };
    
      // Handle form submission
      const handleSubmit = async (values: any) => {
        if (values.email.trim() !== "") {
          const emailTemplate = downloadSangeetMenu(values.fullName, pdfUrl);
          console.log("Email template generated:", emailTemplate);
          console.log(pdfUrl);
    
          const goatResponse = await axios.post(
            "https://api.goatcampaign.com/v1/access-token",
            {
              tenantId: "63cd8baecbab01ef459c147c",
              secretKey: "89e25562-49ff-43e6-960e-e41fab71b8ba",
            }
          );
    
          const token = goatResponse.data?.["data"]?.["tenantToken"];
    
          await axios.post(
            "https://api.goatcampaign.com/v1/mail/send",
            {
              from: "info@tablacuisine.com",
              to: values.email.trim(),
              subject: "Your Tabla Wedding and Private Event",
              html: emailTemplate,
            },
            {
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            }
          );
    
          setFormModalOpen(false);
          // setThankYouModalOpen(true);
          window.location.href = "/thankyou";
        }
      };
      
return (

    <section className="sangeet-area mt-10">
      <div className="relative flex max-w-6xl mx-auto px-6 overflow-hidden">
    
        <div className="relative w-full">
          <Image 
            src="/shared/wedding/banner-1280-by-500.webp" 
            width={1200} 
            height={700}
            alt="Sangeet"
            className="w-full h-[500px] sm:h-[500px] md:h-[550px] rounded-xl object-cover" 
          />
    
          {/* Text Box */}
          <div className="
            absolute 
            top-1/2 right-3 md:right-5 left-auto 
            -translate-y-1/2 
            rounded-xl border border-white 
            bg-white/80 py-6 px-6 
            shadow-lg shadow-black/5 
            saturate-200 backdrop-blur-sm 
            max-w-lg
            sm:max-w-md
            md:max-w-lg
            w-[92%] sm:w-auto
          ">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Sangeet Night
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-800 mb-6">
              A Sangeet is more than just an event — it’s an auspicious night where your loved ones find joy, music, and endless dancing. 
              We tune in with your favourite cuisine and make this festive vibe even more special. 
              As they say, the way to the heart is through the stomach. We ensure to present the best — from starters to main courses — 
              where every dish serves your guests with energy and leaves them with a lasting smile.
            </p>
            <button onClick={(e) => handleOpenForm(e, pdfUrl)} className="cursor-pointer text-white bg-[#5e0407] font-medium rounded-lg text-md px-4 py-3 inline-flex items-center">
              <AiOutlineFileSearch className="me-2" /> Explore Packages
            </button>
          </div>
        </div>
      </div>

      
          <Dialog
            open={formModalOpen}
            onClose={handleCloseForm}
            maxWidth="xs"
            fullWidth
          >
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
                <div>
                  <DialogTitle sx={{ p: 0 }} className="flex gap-1 items-center">
                    <MdOutlineMenuBook className="me-1" /> Download Menu
                  </DialogTitle>
                </div>
                <IconButton onClick={handleCloseForm}>
                  <CloseIcon className="text-white" />
                </IconButton>
              </Box>
    
              <Formik
                initialValues={{
                  fullName: "",
                  email: "",
                }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ values, errors, touched, handleChange, handleBlur }) => (
                  <Form>
                    <DialogContent sx={{ pb: 1 }}>
                      <div className="mb-4">
                        <Typography variant="body2" mb={1}>
                          Full Name
                        </Typography>
                        <TextField
                          label="Enter your Name"
                          type="text"
                          fullWidth
                          variant="outlined"
                          name="fullName"
                          value={values.fullName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={touched.fullName && Boolean(errors.fullName)}
                          helperText={touched.fullName && errors.fullName}
                        />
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
                          name="email"
                          value={values.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={touched.email && Boolean(errors.email)}
                          helperText={touched.email && errors.email}
                        />
                      </div>
                    </DialogContent>
    
                    <DialogActions sx={{ px: 3, pb: 2 }}>
                      <Button
                        color="success"
                        variant="contained"
                        className="w-full"
                        type="submit"
                        disabled={!values.fullName || !values.email}
                      >
                        Submit
                      </Button>
                    </DialogActions>
                  </Form>
                )}
              </Formik>
            </Box>
          </Dialog>

    </section>
)
}