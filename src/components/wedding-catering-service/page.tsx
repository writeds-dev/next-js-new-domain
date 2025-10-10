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
import Sangeet from "../sangeet";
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


const ServicesPage = () => {
  const slides = [
    "/shared/wedding/lets-make-slide1.webp",
    "/shared/wedding/lets-make-slide2.webp",
    "/shared/wedding/lets-make-slide3.webp",
  ];

  const accordionData = [
    {
      question:
        "Do you provide full-service Indian wedding catering for all events?",
      answer:
        "Absolutely! We specialize in Indian wedding catering for all types of wedding celebrations—from the Haldi and Sangeet to the main wedding ceremony and the wedding reception catering. Whether you need buffet-style service or plated dinners, our team ensures a smooth and flavorful experience.",
    },
    {
      question:
        " Can you help us connect with other wedding vendors and Indian wedding planners?",
      answer:
        "Yes, we work closely with a network of trusted wedding vendors and Indian wedding planners to ensure your event is perfectly coordinated. We can help you connect with decorators, photographers, DJs, and more to match your theme and culture.",
    },
    {
      question: "Do you offer catering at Indian wedding venues?",
      answer:
        "Definitely. We are familiar with many popular Indian wedding venues in the area and can easily coordinate with them to provide seamless service. Whether your celebration is in a banquet hall or an outdoor setting, our team adapts to the venue layout for a perfect catering setup.",
    },
    {
      question: "Do you offer private event catering for smaller gatherings?",
      answer:
        "Yes, we provide private event catering for engagement parties, mehndi nights, anniversaries, and more. Whether it’s an intimate family gathering or a lively pre-wedding bash, we’ll tailor the menu and service to fit your occasion.",
    },
    {
      question: "Are your wedding catering packages affordable?",
      answer:
        "We offer affordable wedding catering options without compromising on quality. As affordable caterers for weddings, we design custom packages to fit different budgets, guest sizes, and menu preferences—always with premium ingredients and exceptional service.",
    },
    {
      question:
        "Can we customize our wedding menu based on regional Indian cuisine?",
      answer:
        "Of course! We offer custom wedding menus that include a wide range of regional flavors—North Indian, South Indian, Gujarati, and more. You can also add halal wedding catering, vegan, or gluten-free options depending on your needs.",
    },
    {
      question: "What types of food do you serve for wedding receptions?",
      answer:
        "For your wedding reception, we can create everything from traditional marriage food to modern fusion dishes. Think flavorful curries, Indo-Chinese starters, tandoori platters, desserts like Gulab Jamun—and even live cooking stations for added flair.",
    },
    {
      question: "Do you collaborate with other catering vendors?",
      answer:
        "Yes, if you're working with multiple catering vendors or need specific dietary services, we’re happy to coordinate. Our goal is to ensure your guests enjoy a unified and seamless food experience, no matter the size or scale of your event.",
    },
    {
      question:
        "What makes Tabla Catering different from other wedding caterers?",
      answer:
        "We combine over 15 years of experience, passion for Indian cuisine, and attention to detail to deliver unmatched wedding food catering. Our personalized service, cultural understanding, and dedication to excellence make us a preferred choice among wedding caterers in the area.",
    },
    {
      question:
        "Do you offer wedding catering services in multiple areas of Florida?",
      answer:
        "A: Yes! Tabla Catering proudly provides wedding catering services across many areas of Florida, including Miami, Jacksonville, Gainesville, Daytona Beach, Kissimmee, Winter Park, Lake Nona, Oviedo, Clearwater Beach, and Fort Lauderdale.",
    },
    {
      question: "How do we get started with planning our catering services?",
      answer:
        "It's easy! Just contact us with your event details. We’ll schedule a consultation to discuss your vision, budget, and food preferences. From there, we’ll craft a tailored plan to make your Indian wedding catering stress-free and delicious.",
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
    const fullname = values.fullName?.trim() || "";
    const email = values.email?.trim() || ""; 

    if (!email || !fullname) {
        console.warn("Missing email or name", { email, name: fullname }); 
        setSubmitting(false);
        return;
    }
    const isBrowser = typeof window !== "undefined";
    const search = isBrowser ? window.location.search : "";
    const fullUrl = isBrowser ? (window.location.href || 'URL_NOT_AVAILABLE') : 'URL_NOT_AVAILABLE_SSR';
    const websiteHost = isBrowser ? (window.location.host || 'unknown-host.com') : 'unknown-host.com'; 

    const urlParams = new URLSearchParams(search);
    const utmSource = urlParams.get("utm_source") || "";
    const utmMedium = urlParams.get("utm_medium") || "";
    const utmCampaign = urlParams.get("utm_campaign") || "";
    const utmContent = urlParams.get('utm_content') || ''; 
    const utmTerm = urlParams.get('utm_term') || ''; 
    const utmId = urlParams.get('utm_id') || ''; 
    const device = urlParams.get('device') || ''; 
    const createdAt = new Date().toISOString();

    try {
        const emailTemplate = await Promise.resolve(
            downloadWeddingPrivateMenu(fullname, PDF_URL)
        );
        
        let utmString = `source:${utmSource}|medium:${utmMedium}|campaign:${utmCampaign}`;
        if (utmContent) utmString += `|content:${utmContent}`;
        if (utmTerm) utmString += `|term:${utmTerm}`;
        if (utmId) utmString += `|id:${utmId}`;
        if (device) utmString += `|device:${device}`;

        const formData = {
            fullname,
            email,
            phone: values.phone?.trim() || "",
            pdfLink: encodeURI(PDF_URL),
            object: {
                subject: "Your Tabla Wedding & Event Venues in Orlando, FL",
                html: emailTemplate,
            },
            utm: utmString, 
            created_at: createdAt,
            fullUrl: fullUrl,
            websiteHost: websiteHost,
        };

        const response = await axios.post(
            "https://api.gourmetchefsglobal.com/api/forms",
            formData,
            { headers: { "Content-Type": "application/json" } }
        );

        console.log(response.data);
        setFormModalOpen?.(false);
        if (isBrowser) {
            window.location.href = "/thankyou";
        }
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
          src="/shared/wedding/banner-768-by-400.webp" // 768 × 400
          fill
          priority
          alt="Mobile Sub Banner for Catering service for wedding"
        />
        <Image
          className="w-full h-full object-cover hidden md:block lg:hidden"
          src="/shared/wedding/banner-1280-by-500.webp" // 1280 × 500
          fill
          priority
          alt="Tablet Sub Banner for Catering service for wedding"
        />
        <Image
          className="w-full h-full object-cover hidden lg:block"
          src="/shared/wedding/banner-1920-by-800.webp" // 1920 × 800
          fill
          priority
          alt="Desktop Sub Banner for Catering service for wedding"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent flex items-end lg:pb-20 pb-10 px-4 md:px-20">
          <div className="max-w-6xl mx-auto text-white text-center">
            <h1 className="text-2xl md:text-4xl font-bold mb-2">
              Wedding Catering
            </h1>
            <p className="text-gray-300 text-sm md:text-base">
              <span className="text-white">Home</span> / Wedding Catering
              Service
            </p>
          </div>
        </div>
      </div>

      <section className="about-area max-w-6xl mx-auto px-6 pt-8 pb-0 md:pt-16 md:pb-8">
        <div className="flex flex-col md:flex-row items-start justify-between about-top-header md:gap-6 gap-6">
          <div className="w-full md:w-1/2 relative">
            <h2 className="text-2xl md:text-3xl font-bold mt-2">
              Indian Wedding Catering for Your Special Day
            </h2>

            <p className="text-gray-700 mt-3 dark:text-gray-300">
              At Tabla Catering, we bring over 15 years of hands-on experience
              to every wedding we serve, offering a premium wedding catering
              service that blends culinary excellence with personalized
              attention.
            </p>
          </div>

          <div className="w-full md:w-1/2 mb-4">
            <p className="text-gray-700 dark:text-gray-300">
              Our deep roots in Indian and multicultural cuisine ensure that
              every dish we prepare carries authenticity, flavor, and meaning.
            </p>
            <p className="text-gray-700 mt-3 dark:text-gray-300">
              From intimate pre-wedding events to lavish, multi-day wedding
              celebrations, our expert team of chefs, planners, and service
              professionals proudly caters weddings across Florida—including
              Miami, Jacksonville, Gainesville, Daytona Beach, Kissimmee, Winter
              Park, Lake Nona, Oviedo, Clearwater Beach, and Fort Lauderdale—and
              we are honored to offer wedding catering services across the USA.
            </p>
            <button
              onClick={(e) => handleOpenForm(e)}
              className="cursor-pointer text-white btn-bg-dark-pink mt-4  font-medium rounded-lg text-lg px-5 py-3   inline-flex items-center flex"
            >
              <AiOutlineFileSearch className="me-2" /> Explore Packages
            </button>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row items-center justify-center">
          <div className="about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center lg:justify-start justify-center md:gap-6 gap-6">
            <Image
              className="w-50 h-100 object-cover rounded sm:rounded-[100px] about-long"
              src={"/shared/wedding/what-we-do-large.webp"}
              width={200}
              height={600}
              priority
              alt={"wedding caterers"}
            />
            <div className="flex flex-row sm:flex-col gap-4 short-img">
              <Image
                className="w-50 h-50 object-cover short-one"
                src={"/shared/wedding/what-we-do-1.webp"}
                width={200}
                height={200}
                priority
                alt={"wedding catering"}
              />
              <Image
                className="w-50 h-50 object-cover short-two"
                src={"/shared/wedding/what-we-do-2.webp"}
                width={200}
                height={200}
                priority
                alt={"wedding catering services"}
              />
            </div>
          </div>

          <div className="about-right w-full lg:w-1/2">
            <p className="text-gray-700 mt-4 dark:text-gray-300">
              We understand that your wedding day is one of the most important
              milestones in your life. That’s why we prioritize trust,
              communication, and excellence at every step. Our process begins
              with understanding your unique cultural traditions, dietary
              preferences, and event vision—and ends with a dining experience
              your guests will remember long after the last course.
            </p>
            <p className="text-gray-700 mt-4 dark:text-gray-300">
              Whether you’re looking for traditional Indian wedding catering, a
              contemporary fusion menu, or elegant Western cuisine with a South
              Asian twist, Tabla Catering offers fully customizable options.
              From beautifully plated dinners to vibrant buffets and interactive
              live stations, our private wedding catering service is designed to
              delight your guests with every bite.
            </p>
            <p className="text-gray-700 mt-4 dark:text-gray-300">
              Planning a large wedding reception catering event or a private
              gathering for close friends and family? We bring the same care,
              quality, and consistency to every celebration—backed by a track
              record of trust from hundreds of couples across the country.
            </p>
          </div>
        </div>
      </section>

      <Sangeet></Sangeet>

      <section className="about-area max-w-6xl mx-auto px-6 py-16 flex flex-col lg:flex-row items-center justify-center md:gap-6 gap-6">
        <div className="about-right w-full lg:w-1/2">
          <div className="text-sm text-red-800 font-semibold uppercase">
            Why Tabla?
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mt-2">
            Why Tabla Is Your Trusted Choice for Wedding Catering Across the USA
          </h2>
          <p className="text-gray-700 mt-4 dark:text-gray-300">
            What sets Tabla Catering apart is our proven expertise in delivering
            high-quality, culturally rooted cuisine with impeccable service. Our
            chefs are seasoned professionals with deep knowledge of Indian,
            Indo-Chinese, and global cuisines—ensuring that your wedding menu is
            not only delicious but also meaningful.
          </p>
          <p className="text-gray-700 mt-4 dark:text-gray-300">
            We work closely with couples, wedding planners, and venues to
            maintain clear communication, on-time delivery, and elegant
            presentation. Our commitment to excellence and transparency has
            earned us the trust of clients nationwide.
          </p>
          <p className="text-gray-700 mt-4 dark:text-gray-300">
            Whether you’re planning a beachfront ceremony, a garden wedding, or
            a luxury ballroom event, Tabla Catering is your partner in creating
            a celebration filled with flavor, joy, and lasting memories—anywhere
            in the USA.
          </p>
        </div>
        <div className="about-left flex flex-col sm:flex-row w-full  lg:w-1/2  items-center  justify-center">
          <Image
            className="object-cover rounded-lg"
            src={"/shared/wedding/Why-Tabla-Trusted-USA-area.webp"}
            width={500}
            height={500}
            priority
            alt={"marriage food catering"}
          />
        </div>
      </section>

      <section className="wedding-area pb-16">
        <div className="flex flex-col md:flex-row w-full wedding-inner">
          <div className="relative w-full md:w-1/2 wedding-list">
            <Image
              className="w-full h-auto object-cover small-height"
              src={"/shared/wedding/lets-make1.webp"}
              width={400}
              height={250}
              priority
              alt={"lets-make-for-wedding"}
            />
            <div className="overlay-img text-white">
              <Image
                className="w-full h-auto object-cover small-height"
                src={"/shared/wedding/lets-make2.webp"}
                width={400}
                height={250}
                priority
                alt={"catering services for wedding"}
              />
              <div className="overlay-text">
                <h2 className="text-xl md:text-2xl font-bold mb-2">
                  Let’s Make Your Wedding Unforgettable
                </h2>
                <div className="border-t border-yellow-300 w-10 my-2"></div>
                <p className="text-sm md:text-base mb-4">
                  Whether it’s a large gathering or an intimate event...
                </p>
                <p className="text-sm md:text-base">
                  From the first bite to the final toast, we promise a catering
                  experience your guests will rave about.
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
              <h2 className="text-2xl md:text-4xl font-bold dark:text-white mt-2">
                Wedding Catering for Every Ceremony & Celebration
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
              src={"/shared/wedding/haldi-ceremony.webp"}
              width={400}
              height={200}
              priority
              alt={"Haldi Ceremony Catering"}
            />
          </div>
          <div className="bg-dark-pink p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h3 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Haldi Ceremony
            </h3>
            <p className="text-white mt-3">
              Celebrate your Haldi with color, music—and of course, delicious
              food! Our team curates dishes that match the festive vibe, from
              chaats and fresh fruit platters to traditional Indian snacks and
              beverages. Let us take care of the catering while you enjoy the
              moment.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="green-bg p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h3 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Sangeet Night
            </h3>
            <p className="text-white mt-3">
              Make your Sangeet night a joyful feast! Whether you prefer
              authentic Indian cuisine or want to mix it up with Indo-Chinese
              and fusion favorites, our culinary team will tailor a spread that
              gets everyone dancing—and dining.
            </p>
          </div>
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/wedding/sangeet-night.webp"}
              width={400}
              height={200}
              priority
              alt={"catering for Sangeet Night"}
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/wedding/wedding.webp"}
              width={400}
              height={200}
              priority
              alt={"catering for Wedding Ceremony"}
            />
          </div>
          <div className="bg-dark-pink p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h3 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Wedding Ceremony
            </h3>
            <p className="text-white mt-3">
              Your big day deserves a menu as special as the occasion. From
              North Indian curries to South Indian specialties, we create
              wedding food catering that matches your style. Choose from a wide
              range of entrées, breads, sides, drinks, and desserts—all
              customizable for your taste and guests.
            </p>
            <p className="text-white mt-3">
              We also offer{" "}
              <span className="font-bold">live cooking stations</span> to
              elevate your event with interactive culinary flair.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center service-items">
          <div className="green-bg p-8 w-full md:w-1/2 service-desc flex items-start justify-center">
            <h3 className="text-white uppercase text-[22px] md:text-[28px] font-bold mb-2">
              Wedding Reception
            </h3>
            <p className="text-white mt-3">
              Conclude your celebrations with an elegant reception catering
              experience. Whether you prefer buffet-style spreads, family-style
              servings, or plated dinners, we’ll make it seamless. Delight
              guests with sweets like Kheer and Gulab Jamun as the perfect
              finale.
            </p>
          </div>
          <div className="w-full md:w-1/2 h-64 md:h-full service-img">
            <Image
              className="w-full object-cover"
              src={"/shared/wedding/reception-area.webp"}
              width={400}
              height={200}
              priority
              alt={"catering for Wedding Reception"}
            />
          </div>
        </div>
      </section>

      <section className="contact-sec bg-gray-100 dark:bg-zinc-900">
        <div className="py-8 px-4 lg:py-10 lg:px-6 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-5 items-center justify-center lg:justify-between">
            <div className="w-4/5 contact-left">
              <h2 className="mb-3 text-2xl md:text-3xl lg:text-4xl text-center lg:text-left tracking-tight font-extrabold text-gray-900 dark:text-white">
                Ready to plan your dream wedding menu?
              </h2>
              <p className="font-light text-gray-500 sm:text-xl text-center lg:text-left dark:text-gray-300">
                Contact us today to request a quote or schedule a consultation.
              </p>
            </div>
            <div className="w-1/5 text-end contact-right">
              <Link
                href="/contactus"
                className=" text-white btn-bg-dark-pink font-medium rounded-lg text-lg px-5 py-3 inline-flex items-center flex"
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

export default ServicesPage;
