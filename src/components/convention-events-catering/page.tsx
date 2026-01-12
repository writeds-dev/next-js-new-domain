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
import { downloadWCorporateConventionMenu } from "@/shared/emailTemplate/corporateconvention";
import { PhoneNumberUtil } from "google-libphonenumber";

const phoneUtil = PhoneNumberUtil.getInstance();

const PDF_URL = "https://www.tablacatering.com/shared/Tabla-Convention-Corporate.pdf";

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
};

const validationSchema = Yup.object({
  fullName: Yup.string().required("Full Name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .test("is-valid-phone", "Please Enter Valid Number", (value) => {
      if (!value) return false;
      try {
        const parsedNumber = phoneUtil.parseAndKeepRawInput(value, "US");
        const isValid = phoneUtil.isValidNumber(parsedNumber);
        const regionCode = phoneUtil.getRegionCodeForNumber(parsedNumber);
        return isValid && regionCode === "US";
      } catch (error) {
        console.log("Validation Error:", error);
        return false;
      }
    }),
});

const ConventionEventForm = () => {
  const [formModalOpen, setFormModalOpen] = useState(false);

  const handleOpenForm = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setFormModalOpen(true);
  };

  const handleCloseForm = () => {
    setFormModalOpen(false);
  };

  const handleSubmit = async (
    values: FormValues,
    { setSubmitting }: { setSubmitting: (s: boolean) => void }
  ) => {
    setSubmitting(true);

    const fullname = values.fullName?.trim() || "";
    const email = values.email?.trim() || "";

    if (!email || !fullname) {
      console.warn("Missing email or fullname", { email, fullname });
      setSubmitting(false);
      return;
    }
    const isBrowser = typeof window !== "undefined";
    const fullUrl = isBrowser
      ? localStorage.getItem("initial_url") || "URL_NOT_AVAILABLE"
      : "URL_NOT_AVAILABLE";

    try {
      await new Promise((resolve) => setTimeout(resolve, 50));

      const emailTemplate = downloadWCorporateConventionMenu(fullname, PDF_URL,values.phone);

      const formData = {
        fullname,
        email,
        phone: values.phone?.trim() || "",
        pdfLink: PDF_URL,
        object: {
          subject: "Your Tabla’s Corporate & Convention Events! in Orlando, FL",
          html: emailTemplate,
        },
        fullUrl,
        websiteHost: "www.tablacatering.com",
        type: "corporate_menu_download",
      };
      console.log(formData);
      const response = await axios.post(
        "https://api.gourmetchefsglobal.com/api/forms",
        formData,
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      console.log(response.data);
      setFormModalOpen(false);
      if (isBrowser) {
        window.location.href = `/thankyoupdf`;
      }
    } catch (error) {
      console.error("Error sending email:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <button
        onClick={handleOpenForm}
        className="cursor-pointer text-white border border-[#a50d12] bg-[#a50d12] hover:bg-white hover:text-[#a50d12] transition font-medium rounded-lg text-lg px-5 py-3 inline-flex items-center flex justify-center"
      >
        <AiOutlineFileSearch className="me-2" /> Explore Packages
      </button>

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

                  <div className="mb-4">
                    <Typography variant="body2" mb={1}>
                      Phone Number
                    </Typography>
                    <TextField
                      label="Enter your Phone Number"
                      type="tel"
                      fullWidth
                      variant="outlined"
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
};

export default ConventionEventForm;