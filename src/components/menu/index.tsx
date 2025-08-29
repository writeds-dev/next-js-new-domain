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
import { Formik, Form } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useRouter } from "next/router";
import { downloadHomeMenu } from "@/shared/emailTemplate/homeMenu";

// Form validation schema using Yup
const validationSchema = Yup.object({
  fullName: Yup.string().required("Full Name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
});

interface MenuSection {
  pdfUrl: any;
  title: string;
  description: string[];
  bgClass: string;
  bgBoxClass: string;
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
    pdfUrl: any;
    label?: string;
    innerText?: string;
  };
}

export default function Menu({
  sections,
  subHeading,
  conventionPlan,
}: MenuProps) {
  const [formModalOpen, setFormModalOpen] = useState(false);

  const [selectedMenu, setSelectedMenu] = useState({});

  // const [thankYouModalOpen, setThankYouModalOpen] = useState(false);

    const router = useRouter();

  const handleOpenForm = (e: any, selectedMenu: any) => {
    e.preventDefault();
    setSelectedMenu(selectedMenu);
    setFormModalOpen(true);
  };

  // Close the form modal
  const handleCloseForm = () => {
    setFormModalOpen(false);
  };

  // Close the thank you modal
  // const handleCloseThankYou = () => {
  //   setThankYouModalOpen(false);
  // };

  // Handle form submission
  const handleSubmit = async (values: any) => {
    if (values.email.trim() !== "") {
      // Ensure selectedMenu is typed and has pdfUrl
      const emailTemplate = downloadHomeMenu(values.fullName, selectedMenu);
      console.log("Email template generated:", emailTemplate);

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
          subject: "Your Requested Tabla Catering Menu",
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
         router.push("/thankyou");
    }
  };

  return (
    <section id="menu" className="catering-menu-wrapper py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-red-900 uppercase">
          MENU
        </h2>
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
                    <button
                      onClick={(e) => handleOpenForm(e, section)}
                      className="cursor-pointer catering-menu_start-button bg-white font-semibold rounded py-2 px-3 text-red-900"
                      aria-label={`View Full Menu – ${section.ariaLabel}`}
                    >
                      View Full Menu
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
            <button onClick={(e) => handleOpenForm(e, conventionPlan)}
              className="inline-flex cursor-pointer items-center gap-2 bg-yellow-200 hover:bg-yellow-300 text-red-900 font-semibold py-3 px-6 rounded-full shadow-md transition duration-300 ease-in-out"
            >
              {conventionPlan.label}
            </button>
          </div>
        </div>

        // <div className="text-white p-8 rounded-xl dark:text-white max-w-5xl mx-auto bg-[#a50d12] flex items-center flex-col justify-between gap-4 mt-0">
        //   <span className="text-2xl">{conventionPlan.innerText}</span>
        //   <a className="bg-white rounded py-3 px-6 text-red-900 inline-block text-center" href={conventionPlan.href}>
        //     {conventionPlan.label}
        //   </a>
        // </div>
      )}

      {/* Email Form Modal */}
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

      {/* Thank You Modal */}
      {/* <Dialog
        open={thankYouModalOpen}
        onClose={handleCloseThankYou}
        maxWidth="xs"
        fullWidth
      >
        <Box textAlign="center" p={4}>
          <Typography variant="h5" gutterBottom>
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 text-green-600 p-5 rounded-full">
                <IoCheckmarkDoneOutline className="text-4xl" />
              </div>
            </div>

            <h4 className="text-center font-semibold">Thank You!</h4>
          </Typography>
          <Typography variant="body1" mb={3}>
            We&apos;ve just sent the link to your inbox. Please check your
            email.
          </Typography>
          <Button
            type="button"
            color="success"
            variant="contained"
            onClick={handleCloseThankYou}
          >
            Close
          </Button>
        </Box>
      </Dialog> */}
    </section>
  );
}
