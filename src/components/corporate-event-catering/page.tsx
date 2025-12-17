"use client";
import Image from "next/image";
import React, { useState } from "react";
import Layout from "@/components/shared/layout";
import { BsTelephoneInbound } from "react-icons/bs";
import Link from "next/link";
import { IoArrowForwardOutline } from "react-icons/io5";
import Carousel from "@/_components/carousel";
import AccordionList from "@/_components/accordionList";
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
import { downloadWCorporateConventionMenu } from "@/shared/emailTemplate/corporateconvention";
import { PhoneNumberUtil } from 'google-libphonenumber';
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

const ServicesPage = () => {
  const slides = [
    "/shared/corporate/lets-make-slide1.webp",
    "/shared/corporate/lets-make-slide2.webp",
    "/shared/corporate/lets-make-slide3.webp",
  ];

  const accordionData = [
    {
      question: "Do you offer catering for corporate events of all sizes?",
      answer:
        "Yes, our corporate catering services are available for everything from small team meetings to large-scale conferences. We can scale our menu and setup to suit your event size and format.",
    },
    {
      question: "Can you handle last-minute office lunch catering requests?",
      answer:
        "We try our best to accommodate short-notice orders for office lunch catering. However, early booking is recommended to ensure menu flexibility and availability.",
    },
    {
      question:
        "What types of cuisines do you provide for corporate lunch catering?",
      answer:
        "Our corporate lunch catering includes a mix of Indian, Indo-Chinese, and Thai dishes. Whether you want a light meal or a full buffet, we can customize it to your team’s preferences.",
    },
    {
      question:
        "Do you offer vegetarian and vegan options for business lunch catering?",
      answer:
        "Absolutely! We have a wide range of vegetarian, vegan, and gluten-free items available for business lunch catering, so everyone on your team is included.",
    },
    {
      question:
        "Is breakfast catering available for morning corporate meetings?",
      answer:
        "Yes, we offer corporate breakfast catering with options like spiced tea, savory bites, and healthy alternatives to fuel a productive morning.",
    },
    {
      question:
        "Can you provide staffing for on-site service at our corporate event?",
      answer:
        "Yes, we offer full-service caterers for corporate events, including professional staff for setup, serving, and cleanup to ensure everything runs smoothly.",
    },
  ]

  const PDF_URL = "https://www.tablacatering.com/shared/Tabla-Convention-Corporate.pdf";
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
    const email = values.email?.trim() || ""

    if (!email || !fullname) {
        console.warn("Missing email or fullname", { email, fullname });
        setSubmitting(false); 
        return;
    }
    
    const isBrowser = typeof window !== "undefined";
    const fullUrl = isBrowser 
        ? (localStorage.getItem("initial_url") || "URL_NOT_AVAILABLE") 
        : "URL_NOT_AVAILABLE";

    try {
        const emailTemplate = downloadWCorporateConventionMenu(fullname, PDF_URL);
        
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

        const response = await axios.post("https://api.gourmetchefsglobal.com/api/forms", formData, {
            headers: { "Content-Type": "application/json" },
        });
        
        console.log(response.data);
        setFormModalOpen(false);
        
        if (isBrowser) window.location.href = "/thankyou";
        
    } catch (error) {
        console.error("Error sending email:", error);
    } finally {
        setSubmitting(false);
    }
};
  return (
    <Layout>
      <div className="relative w-full h-[150px] md:h-[250px] lg:h-[400px] overflow-hidden">
        <Image
          className="w-full h-full object-cover block md:hidden"
          src="/shared/corporate/banner-768-by-400.webp" // 768 × 400
          fill
          priority
          alt="Mobile Sub Banner for Catering service for corporate"
        />
        <Image
          className="w-full h-full object-cover hidden md:block lg:hidden"
          src="/shared/corporate/banner-1280-by-500.webp" // 1280 × 500
          fill
          priority
          alt="Tablet Sub Banner for Catering service for corporate"
        />
        <Image
          className="w-full h-full object-cover hidden lg:block"
          src="/shared/corporate/banner-1920-by-800.webp" // 1920 × 800
          fill
          priority
          alt="Desktop Sub Banner for Catering service for corporate"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex items-end lg:pb-20 pb-10 px-4 md:px-20">
          <div className="max-w-6xl mx-auto text-white text-center">
            <h1 className="text-2xl md:text-4xl font-bold mb-2">
              Corporate Event Catering
            </h1>
            <p className="text-gray-300 text-sm md:text-base">
              <span className="text-white">Home</span> / Corporate Event
              Catering Service
            </p>
          </div>
        </div>
      </div>

      <section className="about-area max-w-6xl mx-auto px-6 py-16 flex flex-col lg:flex-row items-center justify-center">
        <div className="about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center lg:justify-start justify-center md:gap-6 gap-6">
          <Image
            className="w-50 h-100 object-cover rounded sm:rounded-[100px] about-long"
            src={"/shared/corporate/what-we-do-large.webp"}
            width={200}
            height={600}
            priority
            alt={"catering for corporate events"}
          />
          <div className="flex flex-row sm:flex-col gap-4 short-img">
            <Image
              className="w-50 h-50 object-cover short-one"
              src={"/shared/corporate/what-we-do-small1.webp"}
              width={200}
              height={200}
              priority
              alt={"corporate lunch catering"}
            />
            <Image
              className="w-50 h-50 object-cover short-two"
              src={"/shared/corporate/what-we-do-small2.webp"}
              width={200}
              height={200}
              priority
              alt={"office lunch catering"}
            />
          </div>
        </div>

        <div className="about-right w-full lg:w-1/2">
          <div className="text-sm text-red-800 font-semibold uppercase">
            What We Do
          </div>
          <h2 className="text-2xl md:text-4xl font-bold mt-2">
            Corporate Event Catering Services with Authentic Indian Flavors
          </h2>
          <p className="text-gray-700 mt-4 dark:text-gray-300">
            Make your next business gathering a memorable one with Tabla&apos;s
            professional{" "}
            <span className="font-bold">corporate event catering</span>. We
            offer expertly curated menus as part of our{" "}
            <span className="font-bold">catering for corporate events</span>,
            covering everything from formal dinners and team celebrations to
            seminars and networking meetups.
          </p>

          <p className="text-gray-700 mt-4 dark:text-gray-300">
            As part of our specialized{" "}
            <span className="font-bold">catering services for offices,</span>{" "}
            our chefs serve authentic Indian cuisine, Indo-Chinese, and Thai
            options—perfect for impressing your team and clients. Whether
            you&apos;re planning a full-course meal or light refreshments, we
            tailor our offerings to suit your event style and dietary needs.
          </p>
          <div className="flex gap-2 mt-4 two-btn">
            <button
              onClick={ handleOpenForm}
              className="cursor-pointer text-white border border-[#a50d12] bg-[#a50d12] hover:bg-white hover:text-[#a50d12] transition font-medium rounded-lg text-lg px-5 py-3   inline-flex items-center flex justify-center"
            >
              <AiOutlineFileSearch className="me-2" /> Explore Packages
            </button>

            <Link
              href="/contactus"
              className="text-[#a50d12] border border-[#a50d12] hover:bg-[#a50d12] hover:text-white transition  font-medium rounded text-lg px-4 py-2  justify-center inline-flex items-center flex"
            >
              Inquire Now
            </Link>
          </div>
        </div>
      </section>

      <section className="wedding-area pb-16">
        <div className="flex flex-col md:flex-row w-full wedding-inner">
          <div className="relative w-full md:w-1/2 wedding-list">
            <Image
              className="w-full h-auto object-cover small-height"
              src={"/shared/corporate/lets-make1.webp"}
              width={400}
              height={250}
              priority
              alt={"business lunch catering"}
            />
            <div className="overlay-img text-white">
              <Image
                className="w-full h-auto object-cover small-height"
                src={"/shared/corporate/lets-make2.webp"}
                width={400}
                height={250}
                priority
                alt={"corporate breakfast catering"}
              />
              <div className="overlay-text">
                <h2 className="text-xl md:text-2xl font-bold mb-2">
                  Let&apos;s Make Your Corporate Event Unforgettable
                </h2>
                <div className="border-t border-yellow-300 w-10 my-2"></div>
                <p className="text-sm md:text-base mt-3">
                  Whether you&apos;re hosting a boardroom lunch or a large
                  conference, Tabla&apos;s team is ready to serve with
                  excellence. Our{" "}
                  <span className="font-bold">
                    caterers for corporate events
                  </span>{" "}
                  will ensure your food service is seamless and stress-free.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 swiper-area">
            <Carousel slides={slides} />
          </div>
        </div>
      </section>

      <section className="service-area max-w-6xl mx-auto px-6 pb-12 space-y-8 md:space-y-15">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center flex-col md:flex-row md:justify-between gap-2">
            <div className="text-center md:text-start">
              <div className="text-sm text-red-800 font-semibold uppercase">
                Our Services
              </div>
              <h2 className="text-2xl md:text-4xl font-bold mt-2">
                Our Corporate Event Catering Services
              </h2>
            </div>
            <Link
              href="/contactus"
              className="text-[#a50d12] text-nowrap border border-[#a50d12] hover:bg-[#a50d12] hover:text-white transition  font-medium rounded text-lg px-4 py-2   inline-flex items-center flex"
            >
              Request a Callback <IoArrowForwardOutline className="ms-3" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/corporate/dinners.webp"}
              width={400}
              height={200}
              priority
              alt={"caterers for corporate event"}
            />
          </div>
          <div className="bg-dark-pink p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h3 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Professional Corporate Dinner Catering
            </h3>
            <p className="text-white mt-3">
              Set the tone for success with our Corporate Dinner Catering
              services, featuring elegant plated meals or buffet spreads. Our
              catering for corporate events ensures every detail is handled with
              professionalism and finesse.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="green-bg p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h3 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Lunch Catering for Office Parties
            </h3>
            <p className="text-white mt-3">
              Celebrate wins and build morale with our flavorful selections. Our
              corporate lunch catering and office lunch catering options are
              perfect for casual get-togethers or festive in-office
              celebrations.
            </p>
          </div>
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/corporate/celebrate.webp"}
              width={400}
              height={200}
              priority
              alt={"corporate lunch catering"}
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/corporate/events.webp"}
              width={400}
              height={200}
              priority
              alt={"office lunch catering"}
            />
          </div>
          <div className="bg-dark-pink p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h3 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Networking Events
            </h3>
            <p className="text-white mt-3">
              Encourage conversation with a spread of light bites and finger
              foods. We offer business lunch catering that balances taste with
              convenience, ideal for keeping things flowing at mixers and
              networking events.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="green-bg p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h3 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Conferences & Seminars
            </h3>
            <p className="text-white mt-3">
              Keep your attendees focused and fueled with our flexible
              options—whether it&apos;s corporate breakfast catering, boxed
              lunches, or full buffet setups. We’re here to support your agenda.
            </p>
          </div>
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/corporate/conference.webp"}
              width={400}
              height={200}
              priority
              alt={"best catering for corporate events"}
            />
          </div>
        </div>
      </section>

      <section className="contact-sec bg-gray-100 dark:bg-zinc-900">
        <div className="py-8 px-4 lg:py-10 lg:px-6 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-5 items-center justify-center lg:justify-between">
            <div className="w-4/5 contact-left">
              <h2 className="mb-3 text-2xl md:text-3xl lg:text-4xl text-center lg:text-left tracking-tight font-extrabold text-gray-900 dark:text-white">
                Ready to plan Your Corporate Catering Services?
              </h2>
              <p className="font-light text-gray-500 sm:text-xl text-center lg:text-left dark:text-gray-300">
                Contact us today to request a quote or schedule a consultation.
              </p>
            </div>
            <div className="w-1/5 text-end contact-right">
              <Link
                href="/contactus"
                className=" text-white btn-bg-dark-pink   font-medium rounded-lg text-lg px-5 py-3   inline-flex items-center flex"
              >
                <BsTelephoneInbound className="me-2" /> Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AccordionList accordionData={accordionData} />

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
            {({ values, errors, touched, handleChange, handleBlur,isSubmitting }) => (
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
    </Layout>
  );
};

export default ServicesPage;
