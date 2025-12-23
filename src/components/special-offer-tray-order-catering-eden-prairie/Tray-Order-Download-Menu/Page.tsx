"use client";

import React from "react";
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
import { PhoneNumberUtil } from 'google-libphonenumber';
import { downloadTrayMenu } from "@/shared/emailTemplate/trayMenu";

const phoneUtil = PhoneNumberUtil.getInstance();
const PDF_URL = "https://www.tablacatering.com/shared/ADpage/Tray-order-new.pdf";

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
};

const validationSchema = Yup.object({
  fullName: Yup.string().required("Full Name is required"),
  email: Yup.string().email("Invalid email format").required("Email is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .test("is-valid-phone", "Please Enter Valid US Number", (value) => {
      if (!value) return false;
      try {
        const parsedNumber = phoneUtil.parseAndKeepRawInput(value, "US");
        return phoneUtil.isValidNumber(parsedNumber) && phoneUtil.getRegionCodeForNumber(parsedNumber) === "US";
      } catch {
        return false;
      }
    }),
});

interface DownloadMenuModalProps {
  open: boolean;
  onClose: () => void;
}

const DownloadMenuModal: React.FC<DownloadMenuModalProps> = ({ open, onClose }) => {
  
  const handleSubmit = async (values: FormValues, { setSubmitting }: any) => {
    const fullname = values.fullName?.trim();
    const email = values.email?.trim();
    const isBrowser = typeof window !== "undefined";
    const fullUrl = isBrowser ? (localStorage.getItem("initial_url") || "URL_NOT_AVAILABLE") : "URL_NOT_AVAILABLE";

    try {
      const emailTemplate = downloadTrayMenu(fullname, PDF_URL);
      const formData = {
        fullname,
        email,
        phone: values.phone?.trim(),
        pdfLink: PDF_URL,
        object: {
          subject: "Your Tabla Catering Tray Order Menu in Orlando, FL",
          html: emailTemplate,
        },
        fullUrl,
        websiteHost: "www.tablacatering.com",
        type: "catering_tray_menu",
      };

      await axios.post("https://api.gourmetchefsglobal.com/api/forms", formData);
      onClose(); 
      if (isBrowser) window.location.href = "/thankyou";
    } catch (error) {
      console.error("Error sending email:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <Box>
        <Box display="flex" justifyContent="space-between" alignItems="center" className="bg-[#a50d12] text-white" px={2} py={1}>
          <DialogTitle sx={{ p: 0 }} className="flex gap-1 items-center">
            <MdOutlineMenuBook className="me-1" /> Download Menu
          </DialogTitle>
          <IconButton onClick={onClose}>
            <CloseIcon className="text-white" />
          </IconButton>
        </Box>

        <Formik<FormValues>
          initialValues={{ fullName: "", email: "", phone: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (
            <Form>
              <DialogContent sx={{ pb: 1, pt: 3 }}>
                <Box className="mb-4">
                  <Typography variant="body2" mb={1}>Full Name</Typography>
                  <TextField
                    label="Enter your Name"
                    fullWidth
                    name="fullName"
                    value={values.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.fullName && Boolean(errors.fullName)}
                    helperText={touched.fullName && errors.fullName}
                  />
                </Box>

                <Box className="mb-4">
                  <Typography variant="body2" mb={1}>Email ID</Typography>
                  <TextField
                    label="Enter your Email ID"
                    fullWidth
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.email && Boolean(errors.email)}
                    helperText={touched.email && errors.email}
                  />
                </Box>

                <Box className="mb-4">
                  <Typography variant="body2" mb={1}>Phone Number</Typography>
                  <TextField
                    label="Enter your Phone Number"
                    fullWidth
                    name="phone"
                    value={values.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.phone && Boolean(errors.phone)}
                    helperText={touched.phone && errors.phone}
                  />
                </Box>
              </DialogContent>

              <DialogActions sx={{ px: 3, pb: 3 }}>
                <Button
                  color="success"
                  variant="contained"
                  fullWidth
                  type="submit"
                  disabled={isSubmitting || !values.fullName || !values.email || !values.phone}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </Button>
              </DialogActions>
            </Form>
          )}
        </Formik>
      </Box>
    </Dialog>
  );
};

export default DownloadMenuModal;