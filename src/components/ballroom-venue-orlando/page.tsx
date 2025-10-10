"use client";
import Image from "next/image";
import React, { useState } from "react";
import Layout from "@/components/shared/layout";
import { FaCheck } from "react-icons/fa";
import { BsTelephoneInbound } from "react-icons/bs";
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
import { downloadBallroomMenu } from "@/shared/emailTemplate/ballroom";
import Link from "next/link";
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
    .test("is-valid-phone", "Invalid phone number", (value) => {
      if (!value) return false;
      try {
        const parsedNumber = phoneUtil.parseAndKeepRawInput(value, "US");
        return phoneUtil.isValidNumber(parsedNumber);
      } catch (error) {
        console.log(error, "This is error ...");
        return false;
      }
    }),
});



const PDF_URL = "https://www.tablacatering.com/shared/Ballroom.pdf";
const Ballroom = () => {
  const [expanded, setExpanded] = useState(false);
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
    const initialUrlWithParams = localStorage.getItem('initial_url') || window.location.href;
    const fullname = values.fullName?.trim() || '';
    const email = values.email?.trim() || '';
    if (!email || !fullname) {
        console.warn("Missing email or fullname", { email, fullname });
        return;
    }
    
    // Use the current URL/Host for these fields (as per previous code)
    const fullUrl = window.location.href || 'URL_NOT_AVAILABLE'; 
    const websiteHost = window.location.host || 'unknown-host.com';

    // 2. Parse UTMs from the persistent initial URL.
    let urlParams;
    try {
        // We use .trim() here to handle any accidental whitespace in the stored URL
        const urlObject = new URL(initialUrlWithParams.trim()); 
        urlParams = new URLSearchParams(urlObject.search);
    } catch (e) {
        console.error("Error parsing persistent URL for UTMs:", e);
        // Fallback to empty parameters if parsing fails
        urlParams = new URLSearchParams(''); 
    }
    
    // Extracting all required UTMs
    const utmSource = urlParams.get('utm_source') || '';
    const utmMedium = urlParams.get('utm_medium') || '';
    const utmCampaign = urlParams.get('utm_campaign') || '';
    const utmContent = urlParams.get('utm_content') || ''; 
    const utmTerm = urlParams.get('utm_term') || ''; 
    const utmId = urlParams.get('utm_id') || ''; 
    const device = urlParams.get('device') || ''; 

    const createdAt = new Date().toISOString();
    try {
        const emailTemplate = downloadBallroomMenu(fullname, PDF_URL);
        
        // 3. Construct the required pipe-separated UTM string.
        let utmString = `source:${utmSource}|medium:${utmMedium}|campaign:${utmCampaign}`;
        if (utmContent) utmString += `|content:${utmContent}`;
        if (utmTerm) utmString += `|term:${utmTerm}`;
        if (utmId) utmString += `|id:${utmId}`;
        if (device) utmString += `|device:${device}`;

        const formData = {
            fullname,
            email,
            phone: values.phone?.trim() || '',
            pdfLink: PDF_URL,
            object: {
                subject: "Your Tabla Ballroom Wedding & Event Venues in Orlando, FL",
                html: emailTemplate,
            },
            utm: utmString,
            created_at: createdAt,
            fullUrl: fullUrl,
            websiteHost: websiteHost,
        };
        await axios.post("https://api.gourmetchefsglobal.com/api/forms", formData, {
             headers: { "Content-Type": "application/json" },
        });

        setFormModalOpen(false);
        window.location.href = "/thankyou";
    } catch (error: any) {
        if (error?.response) {
            console.error("Server responded:", error.response.status, error.response.data);
        } else {
            console.error("Network/Client error:", error);
        }
    } finally {
        setSubmitting(false);
    }
};



  return (
    <Layout>
      <div className="relative w-full h-[150px] md:h-[250px] lg:h-[400px] overflow-hidden">
        <Image
          className="w-full h-full object-cover block md:hidden"
          src="/shared/ballroom/banner-768-by-400.webp" // 768 × 400
          fill
          priority
          alt="Mobile Sub Banner for Catering service for ballroom"
        />
        <Image
          className="w-full h-full object-cover hidden md:block lg:hidden"
          src="/shared/ballroom/banner-1280-by-500.webp" // 1280 × 500
          fill
          priority
          alt="Tablet Sub Banner for Catering service for ballroom"
        />
        <Image
          className="w-full h-full object-cover hidden lg:block"
          src="/shared/ballroom/banner-1920-by-800.webp" // 1920 × 800
          fill
          priority
          alt="Desktop Sub Banner for Catering service for ballroom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex items-end lg:pb-20 pb-10 px-4 md:px-20">
          <div className="max-w-6xl mx-auto text-white text-center">
            <h1 className="text-2xl md:text-4xl font-bold mb-2">Ballroom</h1>
            <p className="text-gray-300 text-sm md:text-base">
              <span className="text-white">Home</span> / Ballroom
            </p>
          </div>
        </div>
      </div>

      <section className="ballwoom-aboutarea py-12 relative">
        <div className="w-full max-w-6xl px-4 md:px-5 lg:px-5 mx-auto">
          <div className="w-full justify-start items-center gap-12 grid lg:grid-cols-2 grid-cols-1">
            <div className="w-full justify-center items-start gap-6 grid sm:grid-cols-2 grid-cols-1 lg:order-first order-last">
              <div className="about-ballroom-outer pt-28 lg:justify-center sm:justify-end justify-start items-start gap-2.5 flex">
                <Image
                  className="rounded-xl object-cover"
                  src={"/shared/ballroom/aboutus-1.webp"}
                  width={600}
                  height={600}
                  priority
                  alt={"ballroom venue in Orlando"}
                />
              </div>

              <Image
                className="rounded-xl object-cover other-img "
                src={"/shared/ballroom/aboutus-2.webp"}
                width={600}
                height={400}
                priority
                alt={"ballroom orlando"}
              />
            </div>

            <div className="w-full flex-col justify-center lg:items-start items-center gap-10 inline-flex">
              <div className="w-full flex-col justify-center items-start gap-8 flex">
                <div className="w-full flex-col justify-start lg:items-start items-center gap-3 flex">
                  <h2 className="text-gray-900 dark:text-white text-2xl lg:text-3xl font-bold font-manrope leading-normal lg:text-start text-center">
                    Tabla Ballroom Wedding & Event Venues in Orlando, FL
                  </h2>
                  <p className="text-gray-500 dark:text-gray-300 text-base font-normal leading-relaxed lg:text-start text-center">
                    Tabla Ballroom Orlando is a few trips from Universal
                    Studios, and stands among the top -ranked ball halls in FL.
                    Whether you are planning a wedding, business meeting,
                    birthday celebrations or social gathering, our new renovated
                    location offers ideal surroundings. Designed with a mixture
                    of modern elegance and functional layouts, Tabla is perfect
                    for everything from intimate parties to large banquet halls
                    in Orlando.
                  </p>
                  <p className="text-gray-500 dark:text-gray-300 text-base font-normal leading-relaxed lg:text-start text-center">
                    As one of the most reliable wedding places in the center of
                    Florida, Tabla Ballroom offers a complete event experience -
                    from website setup to Catering. Our internal catering
                    services have a diverse menu, including Indian, Indo-Chinese
                    and Thai. This makes us a top option for multicultural
                    weddings and events at Ballroom Orlando.
                  </p>

                  <h2 className="text-gray-500 dark:text-gray-300 text-base font-normal leading-relaxed lg:text-start text-center">
                    Modern Alternative to Traditional Banquet Halls in Orlando
                  </h2>
                  {expanded && (
                    <p className="text-gray-500  dark:text-gray-300 text-base font-normal leading-relaxed lg:text-start text-center">
                      Unlike traditional places, Tabla combines ballroom beauty
                      attraction with full service functions. As one of the most
                      reliable wedding places in the center of Florida, our
                      location is fully adaptable for every occasion. From
                      seating and lighting to stage layouts and catering, all
                      details are designed to meet the needs of your event.
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => setExpanded((s) => !s)}
                    className="font-medium cursor-pointer text-red-800 hover:text-red-900"
                  >
                    {expanded ? "Show less" : "Read more..."}
                  </button>
                  <button
                    onClick={handleOpenForm}
                    className="cursor-pointer text-white btn-bg-dark-pink  font-medium rounded-lg text-lg px-5 py-3   inline-flex items-center flex"
                  >
                    <AiOutlineFileSearch className="me-2" /> Explore Packages
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-dark-pink why-choose">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col lg:flex-row items-start gap-10 text-white">
          <div className="lg:w-1/2">
            <h2 className="text-2xl lg:text-3xl font-bold mb-3 leading-tight">
              Why Choose <span className="text-white">Tabla Ballroom? </span>
            </h2>
            <div className="w-16 h-1 bg-white me-auto mb-6"></div>
            <div className="flex items-start gap-4 mb-4 border-b border-dashed border-gray-400 pb-4">
              <div className="w-10 min-w-10 h-10 bg-white text-red-800 rounded-full flex items-center justify-center font-bold text-lg">
                1
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  Inclusive Packages
                </h3>
                <p className="">
                  We simplify your planning by offering complete event
                  solutions, from venue setup to{" "}
                  <span className="font-bold">
                    convention catering services.
                  </span>
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 mb-4 border-b border-dashed border-gray-400 pb-4">
              <div className="w-10 min-w-10 h-10 bg-white text-red-800 rounded-full flex items-center justify-center font-bold text-lg">
                2
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  Grand Ballroom Capacity
                </h3>
                <p className="">
                  Comfortably hosts up to 200 guests, with ample room for
                  dining, a buffet, and a dance floor—perfect for large-
                  <span className="font-bold">
                    scale events or conventions.
                  </span>
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 mb-4 border-b border-dashed border-gray-400 pb-4">
              <div className="w-10 min-w-10 h-10 bg-white text-red-800 rounded-full flex items-center justify-center font-bold text-lg">
                3
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">Flexible Space</h3>
                <p className="">
                  The banquet area can be sectioned off for smaller events or
                  breakout sessions—ideal for{" "}
                  <span className="font-bold">
                    corporate events and convention center gatherings.
                  </span>
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 mb-4 border-b border-dashed border-gray-400 pb-4">
              <div className="w-10 min-w-10 h-10 bg-white text-red-800 rounded-full flex items-center justify-center font-bold text-lg">
                4
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  Convenient Location
                </h3>
                <p className="">
                  Easily accessible from major highways and situated close to
                  Universal Studios, ideal for both locals and out-of-town
                  guests.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 min-w-10 h-10 bg-white text-red-800 rounded-full flex items-center justify-center font-bold text-lg">
                5
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  Complimentary Parking
                </h3>
                <p className="">
                  Abundant <span className="font-bold">on-site parking</span>{" "}
                  ensures a stress-free arrival for your attendees.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 why-choose-img">
            <Image
              className="rounded-xl object-cover"
              src={"/shared/ballroom/why-chooses.webp"}
              width={700}
              height={450}
              priority
              alt={"wedding ballroom"}
            />
          </div>
        </div>
      </section>

      <section className="ballroom-sec max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-12">
        <div className="ballroom-list">
          <div className="img-part">
            <Image
              className="rounded-xl object-cover"
              src={"/shared/ballroom/perfects-ocassions.webp"}
              width={700}
              height={400}
              priority
              alt={"Banquet Halls in Orlando"}
            />
          </div>
          <div className="flex flex-col justify-center desc-part">
            <h3 className="text-xl font-semibold my-4 dark:text-white">
              Perfect for Any Occasion
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Tabla Ballroom is your go-to venue for:
            </p>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                Weddings & Receptions
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                Anniversary Parties{" "}
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                Corporate Meetings & Networking Events
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                Convention center events
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                Graduations & Fundraisers
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                Birthday Celebrations
              </li>
            </ul>
            <p className="text-gray-700 mt-4 dark:text-gray-300">
              Our team also specializes in convention catering services and
              large event catering services, ensuring every event—no matter the
              size—is executed flawlessly.{" "}
            </p>
          </div>
        </div>
        <div className="ballroom-list">
          <div className="flex flex-col justify-center order-2 md:order-1 desc-part">
            <h3 className="text-xl font-semibold mb-4 dark:text-white">
              What&apos;s Included with the Ballroom Rental?
            </h3>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                Full Grand Ballroom Rental
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                Up to 20 72” Round Tables
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                Seating for up to 200 Guests
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                Elegant Chair Covers and Sashes
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                Floor-length Tablecloths and Napkins (In-house Linen)
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                China, Silverware, and Glassware
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                4-Hour Event Duration (+ Setup & Breakdown Time)
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                Bridal Suite (Subject to Availability & Party Size)
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                Water Station with Disposable Glasses
              </li>
              <li className="flex items-start text-[15px]">
                <span className="text-red-800 mr-2 dark:text-gray-300">
                  <FaCheck />
                </span>
                Optional LED Votive Candles and Centerpieces
              </li>
            </ul>
          </div>
          <div className="order-1 md:order-2 img-part">
            <Image
              className="rounded-xl w-100 object-cover my-4"
              src={"/shared/ballroom/ballroom-rentals.webp"}
              width={700}
              height={300}
              priority
              alt={"ballroom rental orlando"}
            />
          </div>
        </div>
        <div className="ballroom-list">
          <div className="img-part">
            <Image
              className="rounded-xl object-cover"
              src={"/shared/ballroom/ballroom-packages.webp"}
              width={700}
              height={300}
              priority
              alt={"ballroom for birthday party"}
            />
          </div>
          <div className="flex flex-col justify-center desc-part">
            <h3 className="text-xl font-semibold my-4 dark:text-white">
              Ballroom Packages to Suit Every Need:
            </h3>

            <ul className="space-y-2 text-sm text-gray-700 dark:text-white">
              <li className="flex items-start text-[15px] dark:text-gray-300">
                <span className="text-red-800 mr-2 dark:text-white">
                  <FaCheck />
                </span>
                Silver
              </li>
              <li className="flex items-start text-[15px] dark:text-gray-300">
                <span className="text-red-800 mr-2 dark:text-white">
                  <FaCheck />
                </span>
                Gold
              </li>
              <li className="flex items-start text-[15px] dark:text-gray-300">
                <span className="text-red-800 mr-2 dark:text-white">
                  <FaCheck />
                </span>
                Platinum
              </li>
            </ul>
            <p className="text-gray-700 mt-4 dark:text-gray-300">
              Each package is thoughtfully curated to match your event size,
              theme, and budget—whether you&apos;re hosting a{" "}
              <span className="font-semibold">
                corporate lunch, networking dinner, or convention celebration.
              </span>{" "}
            </p>
          </div>
        </div>
      </section>

      <section className="contact-sec bg-gray-100 dark:bg-zinc-900">
        <div className="py-8 px-4 lg:py-10 lg:px-6 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-5 items-center justify-center lg:justify-between">
            <div className="w-4/5 contact-left">
              <h2 className="mb-3 text-2xl lg:text-3xl text-center lg:text-left tracking-tight font-extrabold text-gray-900 dark:text-white">
                Let&apos;s Make Your Event Unforgettable
              </h2>
              <p className="font-light text-gray-500 sm:text-xl text-center lg:text-left dark:text-gray-300">
                Ready to book our Ballroom for your next celebration? Contact us
                today to reserve your date and request a quote!
              </p>
            </div>
            <div className="w-1/5 text-end contact-right">
              <Link
                href="/contactus"
                className="text-white btn-bg-dark-pink  font-medium rounded-lg text-lg px-5 py-3   inline-flex items-center flex"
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
                    disabled={!values.fullName || !values.email || !values.phone}
                  >
                    Submit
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

export default Ballroom;
