"use client";
import Image from "next/image";
import React, { useState } from "react";
import Layout from "@/components/shared/layout";
import { BsTelephoneInbound } from "react-icons/bs";
import Link from "next/link";
import { IoArrowForwardOutline } from "react-icons/io5";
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
import { AiOutlineFileSearch } from "react-icons/ai";
import Carousel from "@/_components/carousel";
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
    "/shared/convention/why-choose-slide1.webp",
    "/shared/convention/why-choose-slide2.webp",
    "/shared/convention/why-choose-slide3.webp",
  ];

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
        await new Promise(resolve => setTimeout(resolve, 50)); 
        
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
        if (isBrowser) {
            window.location.href = "/thankyou";
        }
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
          src="/shared/convention/banner-768-by-400.webp" // 768 × 400
          fill
          priority
          alt="Mobile Sub Banner for Catering service for convention"
        />
        <Image
          className="w-full h-full object-cover hidden md:block lg:hidden"
          src="/shared/convention/banner-1280-by-500.webp" // 1280 × 500
          fill
          priority
          alt="Tablet Sub Banner for Catering service for convention"
        />
        <Image
          className="w-full h-full object-cover hidden lg:block"
          src="/shared/convention/banner-1920-by-800.webp" 
          fill
          priority
          alt="Desktop Sub Banner for Catering service for convention"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex items-end lg:pb-20 pb-10 px-4 md:px-20">
          <div className="max-w-6xl mx-auto text-white text-center">
            <h1 className="text-2xl md:text-4xl font-bold mb-2">
              Convention Events Catering
            </h1>
            <p className="text-gray-300 text-sm md:text-base">
              <span className="text-white">Home</span> / Convention Events
              Catering Service
            </p>
          </div>
        </div>
      </div>

      <section className="about-area max-w-6xl mx-auto px-6 py-16 flex flex-col lg:flex-row items-center justify-center">
        <div className="about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center lg:justify-start justify-center md:gap-6 gap-6">
          <Image
            className="w-50 h-100 object-cover rounded sm:rounded-[100px] about-long"
            src={"/shared/convention/what-we-do-large.webp"}
            width={200}
            height={600}
            priority
            alt={"Convention Event Catering Services"}
          />
          <div className="flex flex-row sm:flex-col gap-4 short-img">
            <Image
              className="w-50 h-50 object-cover short-one"
              src={"/shared/convention/what-we-do-small1.webp"}
              width={200}
              height={200}
              priority
              alt={"What-We-Do-Small-1"}
            />
            <Image
              className="w-50 h-50 object-cover short-two"
              src={"/shared/convention/what-we-do-small2.webp"}
              width={200}
              height={200}
              priority
              alt={"What-We-Do-Small-2"}
            />
          </div>
        </div>

        <div className="about-right w-full lg:w-1/2">
          <div className="text-sm text-red-800 font-semibold uppercase">
            What We Do
          </div>
          <h2 className="text-2xl md:text-4xl font-bold mt-2">
          Professional Convention Events Catering for Stress-Free Planning
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mt-4">
            If you’re planning a convention or large-scale corporate event, let
            Tabla Catering take the stress off your plate. We specialize in
            convention center catering services with a menu tailored to fit the
            theme, size, and dietary preferences of your attendees.
          </p>
          <p className="text-gray-700 dark:text-gray-300 mt-4">
            Whether it’s a multi-day expo, business convention, or trade show,
            our team ensures a smooth and satisfying dining experience from
            start to finish.
          </p>
          <p className="text-gray-700 dark:text-gray-300 mt-4">
            All food is freshly prepared with on-site coordination to guarantee
            freshness, flavor, and presentation. With over 15 years of
            experience in large event catering services, we are trusted by event
            organizers for delivering high-quality, reliable service.
          </p>
          <div className="flex gap-2 mt-4 two-btn">
            <button
              onClick={handleOpenForm}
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
              src={"/shared/convention/why-choose1.webp"}
              width={400}
              height={250}
              priority
              alt={"Catering services for Beverage Services"}
            />
            <div className="overlay-img text-white">
              <Image
                className="w-full h-auto object-cover small-height"
                src={"/shared/convention/why-choose2.webp"}
                width={400}
                height={250}
                priority
                alt={"best Convention Event Catering Services"}
              />
              <div className="overlay-text">
                <h2 className="text-xl md:text-2xl font-bold mb-2">
                  Why Choose Tabla for Your Convention Catering?
                </h2>
                <div className="border-t border-yellow-300 w-10 my-2"></div>
                <p className="text-sm md:text-base mt-3">
                  We provide on-site catering for conventions with a commitment
                  to quality and professionalism. From executive meetings to
                  full-scale conventions, we handle every aspect of the catering
                  so you can focus on delivering a successful event.
                </p>
                <p className="text-sm md:text-base mt-3">
                  Looking for convention catering services that are both
                  flavorful and dependable? We’re here to help you make your
                  event unforgettable.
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
                Our Convention Event Catering Services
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
              src={"/shared/convention/buffet.webp"}
              width={400}
              height={200}
              priority
              alt={"Buffet-Style Catering service"}
            />
          </div>
          <div className="bg-dark-pink p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h3 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Buffet-Style Catering
            </h3>
            <p className="text-white mt-3">
              Perfect for large gatherings, our buffet-style setup includes a
              variety of Indian, Indo-Chinese, and fusion dishes. This format
              offers flexibility for guests and allows everyone to explore
              different flavors at their own pace.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="green-bg p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h3 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Boxed Lunches
            </h3>
            <p className="text-white mt-3">
              Ideal for conferences and conventions with tight schedules, our
              boxed lunches are thoughtfully curated with a main entrée, side,
              and dessert. They’re easy to distribute and mess-free—great for
              focused, productive events.
            </p>
          </div>
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/convention/lunch-box.webp"}
              width={400}
              height={200}
              priority
              alt={"Boxed Lunches"}
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/convention/beverages.webp"}
              width={400}
              height={200}
              priority
              alt={"Beverage Catering Service"}
            />
          </div>
          <div className="bg-dark-pink p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h3 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Beverage Services
            </h3>
            <p className="text-white mt-3">
              Our beverage stations—featuring freshly brewed chai, coffee, and
              seasonal mocktails—keep your guests refreshed and energized
              throughout the day.
            </p>
          </div>
        </div>
      </section>

      <section className="contact-sec bg-gray-100 dark:bg-zinc-900">
        <div className="py-8 px-4 lg:py-10 lg:px-6 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-5 items-center justify-center lg:justify-between">
            <div className="w-4/5 contact-left">
              <h2 className="mb-3 text-2xl lg:text-3xl text-center lg:text-left tracking-tight font-extrabold text-gray-900 dark:text-white">
                Let us bring authentic taste and stress-free service to your
                convention!
              </h2>
              <p className="font-light text-gray-500 sm:text-xl text-center lg:text-left dark:text-gray-300">
                Contact us today to request a quote for your upcoming event.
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
