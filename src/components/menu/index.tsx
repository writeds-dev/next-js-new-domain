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
import { MdOutlineMenuBook } from "react-icons/md";
import { Formik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useRouter } from "next/router";
import { downloadHomeMenu } from "@/shared/emailTemplate/homeMenu";
import { PhoneNumberUtil } from 'google-libphonenumber';
// Renaming the imported Form to MainForm to avoid collision with Formik's internal Form or native <form>
import MainForm from "@/shared/appForm"; 
const phoneUtil = PhoneNumberUtil.getInstance();


type FormValues = {
  fullName: string;
  email: string;
  phone: string;
}

const validationSchema = Yup.object({
  fullName: Yup.string().required("Full Name is required"),
  email: Yup.string().email("Invalid email format").required("Email is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .test("is-valid-phone", "Invalid phone number", (value) => {
      if (!value) return false;
      try {
        const parsedNumber = phoneUtil.parseAndKeepRawInput(value, "US");
        // NOTE: You might want to adjust the country code if not only "US" numbers are expected
        return phoneUtil.isValidNumber(parsedNumber);
      } catch (error) {
        console.log(error, "This is error ...");
        return false;
      }
    }),
});


interface MenuSection {
  pdfUrl?: string;
  title: string;
  description: string[];
  bgClass: string;
  bgBoxClass: string;
  ariaLabel: string;
  leftImage: { src: string; alt: string };
  rightImage: { src: string; alt: string };
}

interface MenuProps {
  sections: MenuSection[];
  subHeading?: string;
  conventionPlan?: {
    pdfUrl?: string;
    label?: string;
    innerText?: string;
  };
}

type SelectedMenu = { pdfUrl?: string; title?: string } | null;

// --- Main Form Modal Component updated to fix prop error ---
const MainFormModal = ({ open, handleClose }: { open: boolean, handleClose: () => void }) => (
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
        {/* FIX: Removed 'onClose={handleClose}' because the imported MainForm 
           component does not accept this prop, causing the error. 
           Your imported MainForm must handle closure/redirection internally 
           after successful submission. 
        */}
        <MainForm /> 
      </DialogContent>
    </Box>
  </Dialog>
);
// --------------------------------------------------------------------------


export default function Menu({ sections, subHeading, conventionPlan }: MenuProps) {
  const [downloadMenuModalOpen, setDownloadMenuModalOpen] = useState(false);
  const [mainFormModalOpen, setMainFormModalOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState<SelectedMenu>(null);
  const router = useRouter();

  // 1. Identify the Special Route
  const isSpecialDealRoute = router.pathname === "/special-deal-catering";

  // Handlers for the Download Menu Form
  const handleOpenDownloadMenuForm = (
    e: React.MouseEvent<HTMLButtonElement>,
    menu: SelectedMenu
  ) => {
    e.preventDefault();
    setSelectedMenu(menu);
    setDownloadMenuModalOpen(true);
  };

  const handleCloseDownloadMenuForm = () => setDownloadMenuModalOpen(false);

  // Handlers for the Main Form Modal
  const handleOpenMainForm = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setMainFormModalOpen(true);
  };

  const handleCloseMainForm = () => setMainFormModalOpen(false);


  // 3. Update main `handleOpenForm` to use the correct handler based on the route
  const handleOpenForm = (
    e: React.MouseEvent<HTMLButtonElement>,
    menu: SelectedMenu
  ) => {
    if (isSpecialDealRoute) {
      handleOpenMainForm(e); // Open the Main Form on the special route
    } else {
      handleOpenDownloadMenuForm(e, menu); // Open the Download Menu form otherwise
    }
  };


  const handleSubmit = async (
    values: FormValues,
    { setSubmitting }: { setSubmitting: (s: boolean) => void }
  ) => {
    setSubmitting(true);

    const fullname = values.fullName?.trim() || "";
    const email = values.email?.trim() || "";

    if (!email || !fullname) {
      console.warn("Missing email or name", { email, fullname });
      setSubmitting(false);
      return;
    }

    const isBrowser = typeof window !== "undefined";
    const fullUrl = isBrowser
      ? (localStorage.getItem("initial_url") || "URL_NOT_AVAILABLE")
      : "URL_NOT_AVAILABLE";

    const websiteHost = isBrowser
      ? (window.location.host || "unknown-host.com")
      : "unknown-host.com";

    try {
      const emailTemplate = downloadHomeMenu(fullname, selectedMenu ?? {});

      const formData = {
        fullname,
        email,
        phone: values.phone?.trim() || "",
        pdfLink: selectedMenu?.pdfUrl ?? null,
        object: {
          subject: "Your Tabla Catering Menu",
          html: emailTemplate,
        },
        fullUrl,
        websiteHost,
        type: "home_catering_menu",
      };

      const url = "https://api.gourmetchefsglobal.com/api/forms";
      const resp = await axios.post(url, formData, {
        headers: { "Content-Type": "application/json" },
      });

      console.log("Forms API response:", resp.data);
      setDownloadMenuModalOpen(false); // Close the download menu modal
      router.push("/thankyou");

    } catch (error: any) {
      console.error("Error sending form:", error);
      if (error?.response) {
        console.error(
          "Server error ->",
          error.response.status,
          error.response.data
        );
      } else {
        console.log("server error");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const buttonLabel = isSpecialDealRoute ? "Inquire Now" : "View Full Menu";
  const ariaLabelPrefix = isSpecialDealRoute ? "Inquire about Special Deal" : "View Full Menu";

  return (
    <section id="menu" className="catering-menu-wrapper py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-red-900 uppercase">MENU</h2>
        <div className="w-16 h-1 bg-red-900 mx-auto mb-12 mt-2"></div>
        {subHeading && (
          <h3 className="text-lg text-center max-w-4xl mx-auto mb-12 mt-[-20]">
            {subHeading}
          </h3>
        )}
      </div>

      {sections.map((section, index) => (
        <article key={index} className={`${section.bgClass} mb-20`}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-wrap items-center justify-center relative">
              
              {index % 2 === 1 && (
                <div className="image-area-width">
                  <div className="cat-left-onlyimg">
                    <Image
                      src={section.rightImage.src}
                      alt={section.rightImage.alt}
                      width={550}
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
                    {/* The click handler remains handleOpenForm */}
                    <button
                      type="button"
                      onClick={(e) =>
                        handleOpenForm(e, { pdfUrl: section.pdfUrl, title: section.title })
                      }
                      className="cursor-pointer catering-menu_start-button bg-white font-semibold rounded py-2 px-3 text-red-900"
                      aria-label={`${ariaLabelPrefix} – ${section.ariaLabel}`}
                    >
                      {buttonLabel}
                    </button>
                  </div>
                </div>
              </div>

              {index % 2 === 0 && (
                <div className="image-area-width">
                  <div className="cat-right-onlyimg">
                    <Image
                      src={section.rightImage.src}
                      alt={section.rightImage.alt}
                      width={550}
                      height={370}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>
      ))}

      {/* Convention Plan section */}
      {conventionPlan && (
        <div className="relative py-10 px-6">
          <Image
            src="/shared/indian/download.webp"
            alt="Wedding Catering"
            fill
            className="object-cover object-center -z-10"
            priority
          />
          <div className="absolute inset-0 bg-red-900/30 -z-10"></div>
          <div className="max-w-xl mx-auto bg-red-50/20 backdrop-blur-sm rounded-2xl py-8 px-4 text-center shadow-lg">
            <h2 className="text-white text-2xl md:text-3xl font-semibold mb-6">
              {conventionPlan.innerText}
            </h2>
            <button
              type="button"
              onClick={(e) =>
                handleOpenForm(e, {
                  pdfUrl: conventionPlan.pdfUrl,
                  title: conventionPlan.label,
                })
              }
              className="inline-flex cursor-pointer items-center gap-2 bg-yellow-200 hover:bg-yellow-300 text-red-900 font-semibold py-3 px-6 rounded-full shadow-md transition duration-300 ease-in-out"
            >
              {conventionPlan.label}
            </button>
          </div>
        </div>
      )}

      {/* --- Download Menu Dialog (for non-special-deal routes) --- */}
      <Dialog open={downloadMenuModalOpen} onClose={handleCloseDownloadMenuForm} maxWidth="xs" fullWidth>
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
            <IconButton onClick={handleCloseDownloadMenuForm}>
              <CloseIcon className="text-white" />
            </IconButton>
          </Box>

          <Formik<FormValues>
            initialValues={{ fullName: "", email: "", phone: "" }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {/* FIX: Use Formik's render props for the form element and submission */}
            {({ values, errors, touched, handleChange, handleBlur, isSubmitting, handleSubmit: formikHandleSubmit }) => (
              // Use a standard HTML <form> and hook up Formik's submission handler
              <form onSubmit={formikHandleSubmit}>
                <DialogContent sx={{ pb: 1 }}>
                  <div className="mb-4">
                    <Typography variant="body2" mb={1}>Full Name</Typography>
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
                    <Typography variant="body2" mb={1}>Email ID</Typography>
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
                    <Typography variant="body2" mb={1}>Phone Number</Typography>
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
                    // isSubmitting is correctly available here
                    disabled={isSubmitting || !values.fullName || !values.email || !values.phone}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                  </Button>
                </DialogActions>
              </form>
            )}
          </Formik>
        </Box>
      </Dialog>
      
      {/* --- Main Form Modal (for the /special-deal-catering route) --- */}
      <MainFormModal open={mainFormModalOpen} handleClose={handleCloseMainForm} />
    </section>
  );
}