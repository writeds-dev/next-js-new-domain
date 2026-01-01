"use client";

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
import { MdOutlineMenuBook } from "react-icons/md";
import { AiOutlineFileSearch } from "react-icons/ai";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useRouter } from "next/navigation";
import { PhoneNumberUtil } from "google-libphonenumber";

// Email templates
import { downloadWeddingPrivateMenu } from "@/shared/emailTemplate/weddingprivate";
import { downloadTrayMenu } from "@/shared/emailTemplate/trayMenu";
import { restaurantBuyoutMenu } from "@/shared/emailTemplate/restaurantbuyout";

const phoneUtil = PhoneNumberUtil.getInstance();

type Props = { pdfUrl: string; buttonLabel: string };
type FormValues = { fullName: string; email: string; phone: string };
type DownloadMenuProps = Props & { templateName?: string; subject?: string };

const validationSchema = Yup.object({
  fullName: Yup.string().required("Full Name is required"),
  email: Yup.string().email("Invalid email format").required("Email is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .test("is-valid-phone", "Invalid phone number", (value) => {
      if (!value) return false;
      try {
        const parsed = phoneUtil.parseAndKeepRawInput(value, "US");
        return phoneUtil.isValidNumber(parsed);
      } catch {
        return false;
      }
    }),
});

export default function DownloadMenu({
  pdfUrl,
  buttonLabel,
  templateName,
  subject,
}: DownloadMenuProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleSubmit = async (
    values: FormValues,
    { setSubmitting }: { setSubmitting: (s: boolean) => void }
  ) => {
    setSubmitting(true);

    const fullname = values.fullName.trim();
    const email = values.email.trim();
    const phone = values.phone.trim();

    // Capture UTM URL
    const fullUrl =
      typeof window !== "undefined"
        ? localStorage.getItem("initial_url") || window?.location?.href
        : "URL_NOT_AVAILABLE";

    let emailTemplate = "";
    if (templateName === "wedding")
      emailTemplate = downloadWeddingPrivateMenu(fullname, pdfUrl,phone);
    else if (templateName === "tray")
      emailTemplate = downloadTrayMenu(fullname, pdfUrl,phone);
    else if (templateName === "restaurant")
      emailTemplate = restaurantBuyoutMenu(fullname, pdfUrl,phone);
    else
      emailTemplate = `<p>Hello ${fullname},</p><p>Your requested menu is ready.</p>`;

    const payload = {   
  fullname: fullname,      
  email,
  phone,
  pdfLink: pdfUrl,               
  object: {
    subject: subject || "Your Menu Download",
    html: emailTemplate,
  },
  fullUrl: fullUrl,             
  websiteHost: "www.gourmetchefsglobal.com", 
  type: templateName || "menu_download",   
};
    console.log(" Sending Payload:", payload);

    try {
      const res = await axios.post(
        "https://api.gourmetchefsglobal.com/api/forms",
        payload,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      console.log(" API Success:", res.data);

      setOpen(false);
      router.push("/thankyou");
    } catch (error: any) {
      console.error(" API Error:", error.response?.data || error.message);
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <button
        onClick={handleOpen}
        className="cursor-pointer text-white btn-bg-dark-pink mt-4 font-medium rounded-lg text-lg px-5 py-3 inline-flex items-center"
      >
        <AiOutlineFileSearch className="me-2" /> {buttonLabel}
      </button>

      <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
        <Box>
          {/* Header */}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            className="bg-[#a50d12] text-white"
            px={2}
            pt={1.2}
            pb={1}
          >
            <DialogTitle sx={{ p: 0 }} className="flex gap-1 items-center">
              <MdOutlineMenuBook className="me-1" /> Download Menu
            </DialogTitle>
            <IconButton onClick={handleClose}>
              <CloseIcon className="text-white" />
            </IconButton>
          </Box>

          {/* Form */}
          <Formik<FormValues>
            initialValues={{ fullName: "", email: "", phone: "" }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              isSubmitting,
            }) => (
              <Form>
                <DialogContent sx={{ pb: 1 }}>
                  {/* Full Name */}
                  <div className="mb-4">
                    <Typography variant="body2" mb={1}>
                      Full Name
                    </Typography>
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
                  </div>

                  {/* Email */}
                  <div className="mb-4">
                    <Typography variant="body2" mb={1}>
                      Email ID
                    </Typography>
                    <TextField
                      label="Enter your Email"
                      fullWidth
                      name="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.email && Boolean(errors.email)}
                      helperText={touched.email && errors.email}
                    />
                  </div>

                  {/* Phone */}
                  <div className="mb-4">
                    <Typography variant="body2" mb={1}>
                      Phone Number
                    </Typography>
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
                  </div>
                </DialogContent>

                <DialogActions sx={{ px: 3, pb: 2 }}>
                  <Button
                    color="success"
                    variant="contained"
                    className="w-full"
                    type="submit"
                    disabled={
                      isSubmitting ||
                      !values.fullName ||
                      !values.email ||
                      !values.phone
                    }
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </Button>
                </DialogActions>
              </Form>
            )}
          </Formik>
        </Box>
      </Dialog>
    </>
  );
}
