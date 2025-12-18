"use client";

import Image from "next/image";
import React, { useState } from "react";
import Layout from "@/components/shared/layout";
import AccordionList from "@/_components/accordionList";
import { BsDownload, BsTelephoneInbound } from "react-icons/bs";
import { IoArrowForwardOutline } from "react-icons/io5";
import Link from "next/link";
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
import { downloadTrayMenu } from "@/shared/emailTemplate/trayMenu";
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
    "/shared/tray/why-choose-slide1.webp",
    "/shared/tray/why-choose-slide2.webp",
    "/shared/tray/why-choose-slide3.webp",
  ];

  const accordionData = [
    {
      question: "How do I place an order for party trays?",
      answer:
        "You can place your tray order directly through our website, by e-mail or by contacting us at – 407-726-4020. You're also welcome to reach out to your nearest Tabla location for assistance.",
    },
    {
      question:
        "What is the minimum lead time required for placing a tray order?",
      answer:
        "We recommend a lead time of two to seven days for large orders and one to three days for smaller orders. Planning ahead helps us ensure freshness and availability.",
    },
    {
      question:
        "What tray sizes are available and how many people do they serve?",
      answer:
        "We offer three tray sizes to suit your needs: <ul><li>Small: Serves 10–15 people</li><li>Medium: Serves 20–25 people</li><li>Large: Serves 40–45 people</li></ul>",
    },
    {
      question: "Do you offer delivery services in Orlando?",
      answer:
        "Yes, we offer delivery services across Orlando, Oviedo, Winter Park, and Lake Nona. Pickup is also available at select locations.",
    },
    {
      question:
        "Can I customize my tray order or request dietary accommodations?",
      answer:
        "Absolutely. We offer customized menu consultations so you can handpick dishes based on your preference, dietary needs, or event type.",
    },
    {
      question:
        "Can I place a tray menu order on short notice for an urgent event?",
      answer:
        "Based on availability, we make our best possible effort to accept last-minute orders. In such a case, please call us directly at 407-726-4020 to check current capacity and available options.",
    },
  ];

  
const PDF_URL = "https://www.tablacatering.com/shared/TrayOrder.pdf";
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
        console.warn("Missing email or name", { email, fullname });
        setSubmitting(false); 
        return;
    }
    const isBrowser = typeof window !== "undefined";
    const fullUrl = isBrowser 
        ? (localStorage.getItem("initial_url") || "URL_NOT_AVAILABLE") 
        : "URL_NOT_AVAILABLE";

    try {
        const emailTemplate = downloadTrayMenu(fullname, PDF_URL);
        
        const formData = {
            fullname,
            email,
            phone: values.phone?.trim() || "",
            pdfLink: PDF_URL, 
            object: {
                subject: "Your Tabla Catering Tray Order Menu in Orlando, FL",
                html: emailTemplate,
            },
            fullUrl,
            websiteHost: "www.tablacatering.com",
            type: "catering_tray_menu", 
        };
        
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
          src="/shared/tray/banner-768-by-400.webp" // 768 × 400
          fill
          priority
          alt="Mobile Sub Banner for Catering service for convention"
        />
        <Image
          className="w-full h-full object-cover hidden md:block lg:hidden"
          src="/shared/tray/banner-1280-by-500.webp" // 1280 × 500
          fill
          priority
          alt="Tablet Sub Banner for Catering service for convention"
        />
        <Image
          className="w-full h-full object-cover hidden lg:block"
          src="/shared/tray/banner-1920-by-800.webp" // 1920 × 800
          fill
          priority
          alt="Desktop Sub Banner for Catering service for convention"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex items-end lg:pb-20 pb-10 px-4 md:px-20">
          <div className="max-w-6xl mx-auto text-white text-center">
            <h1 className="text-2xl md:text-4xl font-bold mb-2">
              Tray Order Menu
            </h1>
            <p className="text-gray-300 text-sm md:text-base">
              <span className="text-white">Home</span> / Tray Order Menu
            </p>
          </div>
        </div>
      </div>

      <section className="about-area max-w-6xl mx-auto px-6 py-16 flex flex-col lg:flex-row items-center justify-center">
        <div className="about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center lg:justify-start justify-center md:gap-6 gap-6">
          <Image
            className="w-50 h-100 object-cover rounded sm:rounded-[100px] about-long"
            src={"/shared/tray/what-we-do-large.webp"}
            width={200}
            height={600}
            priority
            alt={"Convention Event Catering Services"}
          />
          <div className="flex flex-row sm:flex-col gap-4 short-img">
            <Image
              className="w-50 h-50 object-cover short-one"
              src={"/shared/tray/what-we-do-small1.webp"}
              width={200}
              height={200}
              priority
              alt={"What-We-Do-Small-1"}
            />
            <Image
              className="w-50 h-50 object-cover short-two"
              src={"/shared/tray/what-we-do-small2.webp"}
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
            Perfect Portions for Every Celebration
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mt-4">
            Choose from a variety of Indian, Indo-Chinese and Thai inspired
            dishes crafted with the same care, quality and attention to detail
            we bring to every experience. We&apos;ve got appetizers, entrees,
            desserts, and much more using authentic ingredients and recipes that
            reflect the rich culinary traditions of India and beyond. Every tray
            is made to serve, share, and satisfy.
          </p>
          <p className="text-gray-700 dark:text-gray-300 my-4">
            At Tabla, our team brings trusted flavors and thoughtful services to
            every tray we prepare. Make your next get-together feel a little
            more special with Tabla on the table.
          </p>
          <button
            onClick={handleOpenForm}
            className="text-white btn-bg-dark-pink  cursor-pointer font-medium rounded-lg text-[16px] md:text-lg px-5 py-3   inline-flex items-center flex"
          >
            <BsDownload className="me-3" /> Download Tray Order Menu
          </button>
        </div>
      </section>

      <section className="serves-area pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-center flex-col lg:flex-row lg:justify-between gap-2">
            <div className="w-full lg:w-1/2 lg:text-start text-center">
              <div className="text-sm text-red-800 font-semibold uppercase">
                Serves
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mt-2">
                Our trays are available in three thoughtfully portioned sizes
              </h2>
            </div>
            <ul className="about-list mt-4 flex gap-4 flex-col sm:flex-row justify-center lg:justify-end w-full lg:w-1/2">
              <li className="text-[#a50d12] shadow font-semibold text-[20px] px-3 py-2 md:py-4 rounded one">
                <span className="block text-sm text-gray-700 font-normal">
                  (serves 10-15 people)
                </span>
                Small
              </li>
              <li className="text-[#4d5c0a] shadow font-semibold text-[20px] px-3 py-2 md:py-4 rounded two">
                {" "}
                <span className="block text-sm text-gray-700 font-normal">
                  (serves 20-25 people)
                </span>
                Medium
              </li>
              <li className="text-[#0C5C64] shadow font-semibold text-[20px] px-3 py-2 md:py-4 rounded three">
                {" "}
                <span className="block text-sm text-gray-700 font-normal">
                  (serves 40-45 people)
                </span>
                Large
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wedding-area pb-16">
        <div className="flex flex-col md:flex-row w-full wedding-inner">
          <div className="relative w-full md:w-1/2 wedding-list">
            <Image
              className="w-full h-auto object-cover small-height"
              src={"/shared/tray/why-choose1.webp"}
              width={400}
              height={250}
              priority
              alt={"Catering services for Beverage Services"}
            />
            <div className="overlay-img text-white">
              <Image
                className="w-full h-auto object-cover small-height"
                src={"/shared/tray/why-choose2.webp"}
                width={400}
                height={250}
                priority
                alt={"best Convention Event Catering Services"}
              />
              <div className="overlay-text">
                <h2 className="text-xl md:text-2xl font-bold mb-2">
                  Crafted Trays to Make Every Bite Memorable
                </h2>
                <div className="border-t border-yellow-300 w-10 my-2"></div>
                <p className="text-sm md:text-base mt-3">
                  When it is your turn to host, turn to Tabla tray order menu.
                  We step in with ready-to-serve flavor packed trays that take
                  the stress out of feeding a crowd. With different tray sizes
                  that cater to our guests, hosting your next gathering just got
                  a lot easier. Just place your order and we&apos;ll take care
                  of the rest. You create memories, and we&apos;ll handle the
                  meal.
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
                Our Tray Orders Services
              </h2>
            </div>
            <Link
              href="/contactus"
              className="text-[#a50d12] border border-[#a50d12] hover:bg-[#a50d12] hover:text-white transition  font-medium rounded text-lg px-4 py-2   inline-flex items-center flex"
            >
              Request a Callback <IoArrowForwardOutline className="ms-3" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/tray/tailored.webp"}
              width={400}
              height={200}
              priority
              alt={"Tailored Tray Orders for Your Next Gathering"}
            />
          </div>
          <div className="bg-dark-pink p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h2 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Tailored Tray Orders for Your Next Gathering
            </h2>
            <p className="text-white mt-3">
              Choose from a wide range of dishes served in small, medium or
              large trays to bring the right portion, bold flavors and zero
              hassle.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="green-bg p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h2 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Convenient Pickup & Reliable Delivery
            </h2>
            <p className="text-white mt-3">
              Skip the last-minute scramble. Pick up your trays at your
              convenience or have them delivered to your doorstep for a
              reasonable fee. Fresh, on time and right when you need them.
            </p>
          </div>
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/tray/pickup.webp"}
              width={400}
              height={200}
              priority
              alt={"Convenient Pickup & Reliable Delivery"}
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/tray/customized.webp"}
              width={400}
              height={200}
              priority
              alt={"Customized Menu Consultation"}
            />
          </div>
          <div className="bg-dark-pink p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h2 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Customized Menu Consultation
            </h2>
            <p className="text-white mt-3">
              Not sure what to order? We are here to help. Get in touch for a
              personalized many consultation and handpicked dishes that match
              your taste, dietary accommodations and event vibe.
            </p>
          </div>
        </div>
      </section>

      <section className="contact-sec bg-gray-100 dark:bg-zinc-900">
        <div className="py-8 px-4 lg:py-10 lg:px-6 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-5 items-center justify-center lg:justify-between">
            <div className="w-4/5 contact-left">
              <h2 className="mb-3 text-2xl lg:text-3xl text-center lg:text-left tracking-tight font-extrabold text-gray-900 dark:text-white">
                Claim Your Perfect Party Trays Today!
              </h2>
              <p className="font-light text-gray-500 sm:text-xl text-center lg:text-left dark:text-gray-300">
                Reach out and contact our team without any deal to order from
                our tray menu.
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
