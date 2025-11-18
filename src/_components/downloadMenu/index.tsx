"use client";

import React, { useState } from "react";
import { AiOutlineFileSearch } from "react-icons/ai";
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
import { useRouter } from "next/navigation";
import { downloadWeddingPrivateMenu } from "@/shared/emailTemplate/weddingprivate";
import { downloadTrayMenu } from "@/shared/emailTemplate/trayMenu";
import { restaurantBuyoutMenu } from "@/shared/emailTemplate/restaurantbuyout";
import { PhoneNumberUtil } from "google-libphonenumber";

const phoneUtil = PhoneNumberUtil.getInstance();

type Props = { pdfUrl: string; buttonLabel: string };
type DownloadMenuProps = Props & { templateName?: string; subject?: string };

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
};

// ----------- FIXED VALIDATION (INTERNATIONAL COMPATIBLE) ------------
const validationSchema = Yup.object({
  fullName: Yup.string().required("Full Name is required"),
  email: Yup.string().email("Invalid email format").required("Email is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .test("valid-phone", "Invalid phone number", (value) => {
      if (!value) return false;

      try {
        // Auto-detect country if possible
        const parsed = phoneUtil.parseAndKeepRawInput(value);
        return phoneUtil.isValidNumber(parsed);
      } catch {
        return false;
      }
    }),
});

// --------------------------------------------------------------------

export default function DownloadMenu({
  pdfUrl,
  buttonLabel,
  templateName,
  subject,
}: DownloadMenuProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // -------------------- FIXED SUBMIT HANDLER ------------------------
  const handleSubmit = async (
    values: FormValues,
    { setSubmitting }: { setSubmitting: (s: boolean) => void }
  ) => {
    setSubmitting(true);

    try {
      const fullname = values.fullName.trim();
      const email = values.email.trim();
      const phone = values.phone.trim();

      // SAFE fallback for URL tracking
      const initialUrl =
        typeof window !== "undefined"
          ? localStorage.getItem("initial_url") || window.location.href
          : "URL_NOT_AVAILABLE";

      // ---------- EMAIL TEMPLATE LOGIC FIX ----------
      let emailHTML;

      switch (templateName) {
        case "wedding":
          emailHTML = downloadWeddingPrivateMenu(fullname, pdfUrl);
          break;
        case "tray":
          emailHTML = downloadTrayMenu(fullname, pdfUrl);
          break;
        case "restaurant":
          emailHTML = restaurantBuyoutMenu(fullname, pdfUrl);
          break;
        default:
          emailHTML = pdfUrl; // fallback
      }

      const payload = {
        fullname,
        email,
        phone,
        pdfLink: encodeURI(pdfUrl),
        object: {
          subject: subject || "Menu Download",
          html: emailHTML,
        },
        fullUrl: initialUrl,
        websiteHost: "www.tablacatering.com",
        type: "menu_download",
      };

      await axios.post("https://api.gourmetchefsglobal.com/api/forms", payload, {
        headers: { "Content-Type": "application/json" },
      });

      setOpen(false);

      // ------------ FIXED REDIRECT (100% WORKING) ------------
      setTimeout(() => router.push("/thankyou"), 50);
    } catch (error) {
      console.error("FORM ERROR:", error);
    } finally {
      setSubmitting(false);
    }
  };

  // --------------------------------------------------------------------

  return (
    <>
      <button
        onClick={handleOpen}
        className="cursor-pointer text-white btn-bg-dark-pink mt-4 font-medium rounded-lg text-lg px-5 py-3 inline-flex items-center"
      >
        <AiOutlineFileSearch className="me-2" />
        {buttonLabel}
      </button>

      <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
        <Box>
          {/* ---------- HEADER ---------- */}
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
              <MdOutlineMenuBook className="me-1" /> Download Menu
            </DialogTitle>

            <IconButton onClick={handleClose}>
              <CloseIcon className="text-white" />
            </IconButton>
          </Box>

          {/* --------- FORM --------- */}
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
                      name="fullName"
                      fullWidth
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
                      label="Enter your Email ID"
                      name="email"
                      type="email"
                      fullWidth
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
                      name="phone"
                      type="tel"
                      fullWidth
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
