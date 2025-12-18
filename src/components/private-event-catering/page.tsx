"use client";
import Image from "next/image";
import React, { useState } from "react";
import Layout from "@/components/shared/layout";
import { BsTelephoneInbound } from "react-icons/bs";
import Link from "next/link";
import { IoArrowForwardOutline } from "react-icons/io5";
import Carousel from "@/_components/carousel";
import AccordionList from "@/_components/accordionList";
import { downloadWeddingPrivateMenu } from "@/shared/emailTemplate/weddingprivate";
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
import { AiOutlineFileSearch } from "react-icons/ai";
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
    "/shared/private/lets-make-slide1.webp",
    "/shared/private/lets-make-slide2.webp",
    "/shared/private/lets-make-slide3.webp",
  ];

  const accordionData = [
    {
      question: "Do you offer private event catering for small gatherings?",
      answer:
        "Yes, Tabla specializes in private event catering for both small and large gatherings. Whether it’s an intimate dinner, a milestone celebration, or a casual get-together, we’ll work with you to design a customized menu that fits your vision and guest list.",
    },
    {
      question:
        "Can I book Tabla for private party catering at home or an outside venue?",
      answer:
        "Absolutely! We offer private party catering at your home, office, or any venue of your choice. Our team handles everything from setup to service, ensuring a seamless and stress-free experience.",
    },
    {
      question:
        "What options do you have for Indian food catering for a small party?",
      answer:
        "We provide a wide range of Indian food catering for small party needs, including traditional curries, street food-style snacks, Indo-Chinese fusion, and delightful desserts. Our customizable packages ensure every dish matches your guests’ tastes and dietary preferences.",
    },
    {
      question:
        "Do you provide catering services for birthday parties, including kids’ parties?",
      answer:
        "Yes, we offer full catering for birthday party celebrations, including catering for kiddies parties. From mild, kid-friendly items to spicy favorites for adults, our menu has something for everyone. We can also include sweet treats and fun drinks to make it festive!",
    },
    {
      question: "What makes Tabla a good choice for birthday food catering?",
      answer:
        "With years of experience and a diverse menu, we bring authentic, flavorful dishes to your celebration. Our birthday food catering service covers everything—from appetizers to desserts—so you can enjoy your day while we handle the food.",
    },
    {
      question: "Do you offer small events catering on short notice?",
      answer:
        "Depending on availability, yes! We do our best to accommodate small events catering inquiries even on short notice. We recommend contacting us as early as possible to ensure the best options and availability.",
    },
  ];

  const PDF_URL = "https://www.tablacatering.com/shared/Tabla-Wedding-and-Private-Events-Packages.pdf";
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
        console.log("Missing email or fullname", { email, fullname });
        setSubmitting(false); 
        return;
    }
    
    const isBrowser = typeof window !== "undefined";
    const fullUrl = isBrowser 
        ? (localStorage.getItem("initial_url") || "URL_NOT_AVAILABLE") 
        : "URL_NOT_AVAILABLE";

    try {
        const emailTemplate = downloadWeddingPrivateMenu(fullname, PDF_URL);
        
        const formData = {
            fullname,
            email,
            phone: values.phone?.trim() || "",
            pdfLink: PDF_URL, 
            object: {
                subject: "Your Tabla Wedding & Private Event Venues in Orlando, FL",
                html: emailTemplate,
            },
            fullUrl,
            websiteHost: "www.tablacatering.com",
            type: "wedding_private_menu", 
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
          src="/shared/private/banner-768-by-400.webp" // 768 × 400
          fill
          priority
          alt="Mobile Sub Banner for Catering service for private"
        />
        <Image
          className="w-full h-full object-cover hidden md:block lg:hidden"
          src="/shared/private/banner-1280-by-500.webp" // 1280 × 500
          fill
          priority
          alt="Tablet Sub Banner for Catering service for private"
        />
        <Image
          className="w-full h-full object-cover hidden lg:block"
          src="/shared/private/banner-1920-by-800.webp" // 1920 × 800
          fill
          priority
          alt="Desktop Sub Banner for Catering service for private"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex items-end lg:pb-20 pb-10 px-4 md:px-20">
          <div className="max-w-6xl mx-auto text-white text-center">
            <h1 className="text-2xl md:text-4xl font-bold mb-2">
              Private Event Catering
            </h1>
            <p className="text-gray-300 text-sm md:text-base">
              <span className="text-white">Home</span> / Private Event Catering
              Service
            </p>
          </div>
        </div>
      </div>

      <section className="about-area max-w-6xl mx-auto px-6 py-16 flex flex-col lg:flex-row items-center justify-center">
        <div className="about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center lg:justify-start justify-center md:gap-6 gap-6">
          <Image
            className="w-50 h-100 object-cover rounded sm:rounded-[100px] about-long"
            src={"/shared/private/what-we-do-large.webp"}
            width={200}
            height={600}
            priority
            alt={"private event catering"}
          />
          <div className="flex flex-row sm:flex-col gap-4 short-img">
            <Image
              className="w-50 h-50 object-cover short-one"
              src={"/shared/private/what-we-do1.webp"}
              width={200}
              height={200}
              priority
              alt={"private party catering"}
            />
            <Image
              className="w-50 h-50 object-cover short-two"
              src={"/shared/private/what-we-do2.webp"}
              width={200}
              height={200}
              priority
              alt={"catering for private party"}
            />
          </div>
        </div>

        <div className="about-right w-full lg:w-1/2">
          <div className="text-sm text-red-800 font-semibold uppercase">
            What We Do
          </div>
          <h2 className="text-2xl md:text-4xl font-bold mt-2">
           Private Event Catering with Perfect Food for Your Celebrations
          </h2>
          <p className="text-gray-700 mt-4 dark:text-gray-300">
            Choose Tabla Catering to elevate your special occasions—whether it’s
            a baby shower, birthday party, anniversary, or an intimate gathering
            with loved ones. We specialize in private event catering that
            combines rich Indian flavors with Indo-Chinese and Thai influences
            to deliver a culinary experience your guests will remember.
          </p>
          <p className="text-gray-700 mt-4 dark:text-gray-300">
            Whether you’re planning private party catering for a casual
            get-together or need Indian food catering for a small party, our
            team is dedicated to creating a menu tailored to your tastes,
            dietary needs, and cultural preferences. From vibrant appetizers to
            flavorful main courses, refreshing beverages, and indulgent
            desserts, our chefs craft every dish with care and expertise.
          </p>
          <p className="text-gray-700 mt-4 dark:text-gray-300">
            With over 15 years of experience, Tabla Catering has earned its
            reputation for delivering exceptional small events catering services
            that reflect authenticity and quality.
          </p>
          <button
            onClick={handleOpenForm}
            className="cursor-pointer text-white btn-bg-dark-pink mt-4  font-medium rounded-lg text-lg px-5 py-3   inline-flex items-center flex"
          >
            <AiOutlineFileSearch className="me-2" /> Explore Packages
          </button>
        </div>
      </section>

      <section className="wedding-area pb-16">
        <div className="flex flex-col md:flex-row w-full wedding-inner">
          <div className="relative w-full md:w-1/2 wedding-list">
            <Image
              className="w-full h-auto object-cover small-height"
              src={"/shared/private/lets-make1.webp"}
              width={400}
              height={250}
              priority
              alt={"Private event catering"}
            />
            <div className="overlay-img text-white">
              <Image
                className="w-full h-auto object-cover small-height"
                src={"/shared/private/lets-make2.webp"}
                width={400}
                height={250}
                priority
                alt={"Luxury private catering services"}
              />
              <div className="overlay-text">
                <h2 className="text-xl md:text-2xl font-bold mb-2">
                  Let’s Make Your Private Event Special
                </h2>
                <div className="border-t border-yellow-300 w-10 my-2"></div>
                <p className="text-sm md:text-base mt-3">
                  At Tabla, we believe great food brings people together. Let us
                  handle the catering, so you can focus on making memories.
                  Contact us today to get a quote for private event catering,
                  small events catering, or catering for birthday party
                  celebrations. Fresh, authentic, and unforgettable—Tabla is
                  here for every occasion.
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
                Our Private Event Catering Services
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
              src={"/shared/private/baby.webp"}
              width={400}
              height={200}
              priority
              alt={"Small event catering services"}
            />
          </div>
          <div className="bg-dark-pink p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h3 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Baby Showers
            </h3>
            <p className="text-white mt-3">
              Welcome your little one with a curated menu featuring light bites,
              refreshing drinks, and sweet treats—perfect for joyful moments
              shared with close friends and family.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="green-bg p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h3 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Birthday Parties
            </h3>
            <p className="text-white mt-3">
              Celebrate with our birthday catering services designed to impress
              guests of all ages. From spicy starters to sweet endings, we offer
              full-service catering for birthday party events, including
              birthday food catering options kids and adults will both enjoy.
            </p>
          </div>
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/private/birthday.webp"}
              width={400}
              height={200}
              priority
              alt={"birhday party caterings service"}
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/private/anniversary.webp"}
              width={400}
              height={200}
              priority
              alt={"anniversary catering service"}
            />
          </div>
          <div className="bg-dark-pink p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h3 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Anniversary Parties
            </h3>
            <p className="text-white mt-3">
              Let us help you mark life’s milestones with elegance. Whether you
              prefer a plated dinner or a relaxed buffet, we’ll deliver a dining
              experience that captures your story.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="green-bg p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h3 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Get-Togethers
            </h3>
            <p className="text-white mt-3">
              Host your next gathering with ease and confidence. Our chefs blend
              tradition and creativity to bring you dishes that work perfectly
              for catering services for birthday party celebrations or even
              catering for kiddies parties.
            </p>
          </div>
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/private/gettogether.webp"}
              width={400}
              height={200}
              priority
              alt={"indian private catering service"}
            />
          </div>
        </div>
      </section>

      <section className="contact-sec bg-gray-100 dark:bg-zinc-900">
        <div className="py-8 px-4 lg:py-10 lg:px-6 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-5 items-center justify-center lg:justify-between">
            <div className="w-4/5 contact-left">
              <h2 className="mb-3 text-2xl md:text-3xl lg:text-4xl text-center lg:text-left tracking-tight font-extrabold text-gray-900 dark:text-white">
                Ready to plan Your Private Event Special?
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
